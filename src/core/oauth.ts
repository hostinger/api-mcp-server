import { createHash, randomBytes } from 'crypto';
import { createServer, Server } from 'http';
import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync, readFileSync } from 'fs';
import { execFile } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import axios from 'axios';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SUCCESS_HTML: string = readFileSync(path.join(__dirname, 'oauth-success.html'), 'utf8');
const ERROR_HTML_TEMPLATE: string = readFileSync(path.join(__dirname, 'oauth-error.html'), 'utf8');

const DEFAULT_ISSUER = 'https://auth.hostinger.com';
const REGISTER_PATH = '/api/external/v1/oauth-server/register';
const AUTHORIZE_PATH = '/api/external/v1/oauth-server/authorize';
const TOKEN_PATH = '/api/external/v1/oauth-server/token';
const REVOKE_PATH = '/api/external/v1/oauth-server/token/revoke';
const CLIENT_NAME = 'hostinger-mcp';
const CALLBACK_PATH = '/oauth/callback';
// RFC 6749 §4.1.2.1 — anything else in ?error= is reported as unknown_error
const OAUTH_ERROR_CODES = new Set([
  'invalid_request',
  'unauthorized_client',
  'access_denied',
  'unsupported_response_type',
  'invalid_scope',
  'server_error',
  'temporarily_unavailable',
]);
const CREDENTIALS_DIR_NAME = 'hostinger-mcp';
const CREDENTIALS_FILE_NAME = 'credentials.json';
const EXPIRY_BUFFER_SECONDS = 60;
const SIGN_IN_TIMEOUT_MS = 5 * 60 * 1000;
const SIGN_IN_TIMEOUT_MESSAGE = 'Sign-in did not finish within 5 minutes. Run the sign-in again to get a new link.';

export interface OAuthCredentials {
  client_id?: string;
  access_token?: string;
  refresh_token?: string;
  expires_at?: number;
}

interface OAuthTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
  scope?: string;
}

export class OAuthRefreshError extends Error {
  public readonly code = 'OAUTH_INVALID_GRANT';
  constructor(message: string) {
    super(message);
    this.name = 'OAuthRefreshError';
  }
}

/**
 * Resolve the bearer token from the environment. HOSTINGER_API_TOKEN is the
 * preferred name; API_TOKEN and APITOKEN are kept as backwards-compatible
 * aliases (API_TOKEN is deprecated and will be removed in a future version).
 * Empty values fall through, matching the previous `||` behavior.
 */
export function getEnvToken(): string | undefined {
  return process.env['HOSTINGER_API_TOKEN']
    || process.env['API_TOKEN']
    || process.env['APITOKEN'];
}

/**
 * The issuer must be a bare origin: https, or http only on loopback. It ends up
 * in token requests and in the browser launch, so a path, query or userinfo is
 * refused instead of carried along.
 */
function parseIssuer(raw: string): string {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    throw new Error(`Invalid OAUTH_ISSUER: ${raw}`);
  }
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
  const schemeOk = u.protocol === 'https:' || (u.protocol === 'http:' && loopback);
  if (!schemeOk || u.username || u.password || u.pathname !== '/' || u.search || u.hash) {
    throw new Error(`Invalid OAUTH_ISSUER: ${raw} (expected an https origin such as ${DEFAULT_ISSUER})`);
  }
  return u.origin;
}

// Keeps the absolute PATH entries outside any node_modules folder. npx run in a project puts its
// node_modules/.bin (and each parent's) first on PATH, and a relative entry resolves against the project,
// so either would let the project supply xdg-open.
export function safePath(value: string, delimiter: string = path.delimiter): string {
  return value
    .split(delimiter)
    .filter((p) => path.isAbsolute(p) && !p.split(/[\\/]/).includes('node_modules'))
    .join(delimiter);
}

// No shell: the URL is a single argv entry, never parsed by sh or cmd.
// rundll32 and macOS open are launched by absolute path, so neither a PATH entry nor (on Windows,
// which looks a bare name up in the working directory first) a planted copy can stand in for them.
export function browserCommand(platform: string, url: string, systemRoot = process.env.SystemRoot): [string, string[]] {
  if (platform === 'darwin') return ['/usr/bin/open', [url]];
  if (platform === 'win32') {
    return [
      path.win32.join(systemRoot || 'C:\\Windows', 'System32', 'rundll32.exe'),
      ['url.dll,FileProtocolHandler', url],
    ];
  }
  return ['xdg-open', [url]];
}

export class OAuthProvider {
  private readonly issuer: string;
  private _loginInProgress: Promise<string> | null = null;

  constructor(issuerBaseUrl?: string) {
    this.issuer = parseIssuer(issuerBaseUrl || process.env['OAUTH_ISSUER'] || DEFAULT_ISSUER);
  }

  async getAccessToken(): Promise<string> {
    const envToken = getEnvToken();
    if (envToken) {
      return envToken;
    }

    if (!this._loginInProgress) {
      this._loginInProgress = this._resolveToken().finally(() => { this._loginInProgress = null; });
    }
    return await this._loginInProgress;
  }

  private async _resolveToken(): Promise<string> {
    const creds = await this._load();

    if (creds && creds.access_token && creds.expires_at && Date.now() < creds.expires_at) {
      return creds.access_token;
    }

    if (creds && creds.refresh_token && creds.client_id) {
      try {
        return await this._refresh(creds);
      } catch (err) {
        if ((err as { code?: string }).code !== 'OAUTH_INVALID_GRANT') {
          throw err;
        }
      }
    }

    return await this._login();
  }

  async login(): Promise<string> {
    if (this._loginInProgress) {
      return await this._loginInProgress;
    }
    this._loginInProgress = this._login().finally(() => { this._loginInProgress = null; });
    return await this._loginInProgress;
  }

  /**
   * Force a fresh token, bypassing the cached-token fast path. Called by the
   * runtime when the API rejects an apparently-valid token with 401. Tries the
   * refresh grant first; if the refresh token is also dead (4xx), falls through
   * to the full browser login flow.
   */
  async reauthenticate(): Promise<string> {
    if (!this._loginInProgress) {
      this._loginInProgress = this._reauthenticate().finally(() => { this._loginInProgress = null; });
    }
    return await this._loginInProgress;
  }

  private async _reauthenticate(): Promise<string> {
    const creds = await this._load();
    if (creds && creds.refresh_token && creds.client_id) {
      try {
        return await this._refresh(creds);
      } catch (err) {
        if ((err as { code?: string }).code !== 'OAUTH_INVALID_GRANT') {
          throw err;
        }
      }
    }
    return await this._login();
  }

  async logout(): Promise<void> {
    const creds = await this._load();
    if (!creds) {
      return;
    }
    if (creds.access_token && creds.client_id) {
      try {
        const params = new URLSearchParams();
        params.set('token', creds.access_token);
        params.set('client_id', creds.client_id);
        await axios.post(`${this.issuer}${REVOKE_PATH}`, params.toString(), {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          validateStatus: () => true
        });
      } catch (_) {
        // best-effort
      }
    }
    await this._save({ client_id: creds.client_id });
  }

  private async _login(): Promise<string> {
    const deadline = new AbortController();
    const timer = setTimeout(() => deadline.abort(new Error(SIGN_IN_TIMEOUT_MESSAGE)), SIGN_IN_TIMEOUT_MS);
    try {
      return await this._signIn(deadline.signal);
    } catch (error) {
      throw deadline.signal.aborted ? deadline.signal.reason : error;
    } finally {
      clearTimeout(timer);
      deadline.abort();
    }
  }

  private async _signIn(signal: AbortSignal): Promise<string> {
    const creds: OAuthCredentials = (await this._load()) || {};

    const port = await this._getFreePort();
    const redirectUri = `http://127.0.0.1:${port}${CALLBACK_PATH}`;

    if (!creds.client_id) {
      creds.client_id = await this._register(redirectUri, signal);
    }

    const { verifier, challenge } = this._generatePKCE();
    const state = this._generateState();

    const callbackPromise = this._listenForCallback(state, port, signal);
    callbackPromise.catch(() => undefined);

    const authorizeUrl = new URL(`${this.issuer}${AUTHORIZE_PATH}`);
    authorizeUrl.searchParams.set('client_id', creds.client_id);
    authorizeUrl.searchParams.set('redirect_uri', redirectUri);
    authorizeUrl.searchParams.set('state', state);
    authorizeUrl.searchParams.set('code_challenge', challenge);
    authorizeUrl.searchParams.set('code_challenge_method', 'S256');
    authorizeUrl.searchParams.set('response_type', 'code');

    this._openBrowser(authorizeUrl.toString());

    const { code } = await callbackPromise;

    const params = new URLSearchParams();
    params.set('grant_type', 'authorization_code');
    params.set('code', code);
    params.set('code_verifier', verifier);
    params.set('redirect_uri', redirectUri);
    params.set('client_id', creds.client_id);

    const resp = await axios.post<OAuthTokenResponse>(`${this.issuer}${TOKEN_PATH}`, params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      validateStatus: () => true,
      signal
    });

    if (resp.status >= 400) {
      throw new Error(`Token exchange failed (${resp.status}): ${JSON.stringify(resp.data)}`);
    }

    const tokens = resp.data;
    const newCreds: OAuthCredentials = {
      client_id: creds.client_id,
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token,
      expires_at: Date.now() + (tokens.expires_in - EXPIRY_BUFFER_SECONDS) * 1000
    };
    await this._save(newCreds);
    return tokens.access_token;
  }

  private async _refresh(creds: OAuthCredentials): Promise<string> {
    const params = new URLSearchParams();
    params.set('grant_type', 'refresh_token');
    params.set('refresh_token', creds.refresh_token as string);
    params.set('client_id', creds.client_id as string);

    const resp = await axios.post<OAuthTokenResponse>(`${this.issuer}${TOKEN_PATH}`, params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      validateStatus: () => true
    });

    if (resp.status >= 400 && resp.status < 500) {
      throw new OAuthRefreshError(`Refresh token rejected (${resp.status}): ${JSON.stringify(resp.data)}`);
    }

    if (resp.status >= 500) {
      throw new Error(`Token refresh failed (${resp.status}): ${JSON.stringify(resp.data)}`);
    }

    const tokens = resp.data;
    const newCreds: OAuthCredentials = {
      client_id: creds.client_id,
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token || creds.refresh_token,
      expires_at: Date.now() + (tokens.expires_in - EXPIRY_BUFFER_SECONDS) * 1000
    };
    await this._save(newCreds);
    return tokens.access_token;
  }

  private async _register(redirectUri: string, signal: AbortSignal): Promise<string> {
    const resp = await axios.post<{ client_id?: string }>(`${this.issuer}${REGISTER_PATH}`, {
      client_name: CLIENT_NAME,
      redirect_uris: [redirectUri]
    }, {
      headers: { 'Content-Type': 'application/json' },
      validateStatus: () => true,
      signal
    });

    if (resp.status >= 400 || !resp.data || !resp.data.client_id) {
      throw new Error(`Client registration failed (${resp.status}): ${JSON.stringify(resp.data)}`);
    }
    return resp.data.client_id;
  }

  private _generatePKCE(): { verifier: string; challenge: string } {
    const verifier = randomBytes(32).toString('base64url');
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    return { verifier, challenge };
  }

  private _generateState(): string {
    return randomBytes(16).toString('hex');
  }

  private _listenForCallback(expectedState: string, port: number, signal: AbortSignal): Promise<{ code: string; port: number }> {
    signal.throwIfAborted();
    return new Promise((resolve, reject) => {
      const stopListening = () => {
        server.close();
        reject(signal.reason);
      };
      signal.addEventListener('abort', stopListening, { once: true });
      const server: Server = createServer((req, res) => {
        // Any local process or web page can reach this port: a request target that does not parse (GET //)
        // gets a 404 instead of an exception, which would crash the server.
        let url: URL | null;
        try {
          url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
        } catch {
          url = null;
        }
        if (!url || url.pathname !== CALLBACK_PATH) {
          res.writeHead(404);
          res.end();
          return;
        }

        const code = url.searchParams.get('code');
        const state = url.searchParams.get('state');
        const error = url.searchParams.get('error');

        if (state !== expectedState) {
          res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(ERROR_HTML_TEMPLATE.replace('{{error}}', 'invalid_state'));
          return;
        }

        const oauthError = error && (OAUTH_ERROR_CODES.has(error) ? error : 'unknown_error');
        const body = oauthError
          ? ERROR_HTML_TEMPLATE.replace('{{error}}', oauthError)
          : SUCCESS_HTML;
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(body);

        signal.removeEventListener('abort', stopListening);
        setImmediate(() => server.close());

        if (oauthError) {
          return reject(new Error(`OAuth error from authorization server: ${oauthError}`));
        }
        if (!code) {
          return reject(new Error('No authorization code received'));
        }
        resolve({ code, port });
      });
      server.on('error', (error) => {
        signal.removeEventListener('abort', stopListening);
        reject(error);
      });
      server.listen(port, '127.0.0.1');
    });
  }

  private _getFreePort(): Promise<number> {
    return new Promise((resolve, reject) => {
      const srv = createServer();
      srv.unref();
      srv.on('error', reject);
      srv.listen(0, '127.0.0.1', () => {
        const addr = srv.address();
        const port = typeof addr === 'object' && addr ? addr.port : 0;
        srv.close(() => resolve(port));
      });
    });
  }

  private _credentialsPath(): string {
    if (process.platform === 'win32') {
      const base = process.env['APPDATA'] || os.homedir();
      return path.join(base, CREDENTIALS_DIR_NAME, CREDENTIALS_FILE_NAME);
    }
    return path.join(os.homedir(), '.config', CREDENTIALS_DIR_NAME, CREDENTIALS_FILE_NAME);
  }

  private async _load(): Promise<OAuthCredentials | null> {
    const p = this._credentialsPath();
    if (!existsSync(p)) {
      return null;
    }
    try {
      const raw = await readFile(p, 'utf8');
      return JSON.parse(raw) as OAuthCredentials;
    } catch (_) {
      return null;
    }
  }

  private async _save(creds: OAuthCredentials): Promise<void> {
    const p = this._credentialsPath();
    await mkdir(path.dirname(p), { recursive: true });
    const writeOpts = process.platform === 'win32'
      ? { encoding: 'utf8' as const }
      : { encoding: 'utf8' as const, mode: 0o600 };
    await writeFile(p, JSON.stringify(creds, null, 2), writeOpts);
  }

  private _openBrowser(url: string): void {
    process.stderr.write(`\n[OAuth] Opening browser for sign-in:\n  ${url}\n`);
    process.stderr.write('[OAuth] If the browser does not open, copy the URL above into one manually.\n\n');
    const [cmd, args] = browserCommand(process.platform, url);
    execFile(cmd, args, { cwd: os.homedir(), env: { ...process.env, PATH: safePath(process.env.PATH ?? '') } }, (err) => {
      if (err) {
        process.stderr.write(`[OAuth] Could not auto-launch browser: ${err.message}\n`);
      }
    });
  }
}
