---
name: deploy-to-hosting
description: "Deploy an existing project to a website on Hostinger web hosting (Shared, Cloud or Agency plans) and keep it deployed: picks the right deploy for static sites, Node.js apps (Next.js, Nuxt, Express, Vite and similar), PHP apps and WordPress plugins or themes, sets up auto-deploy from GitHub or GitLab, manages Node.js environment variables and MySQL databases, and verifies the live site. Triggers: deploy this project, deploy to Hostinger, host this file or HTML page on Hostinger, publish this page, push my app live, redeploy, set up auto-deploy, connect my GitHub repo, add environment variables, my app needs a database, deploy my WordPress plugin or theme."
---

# Deploy to hosting

Ship a project that already exists — on disk or in a Git repository — to a Hostinger website. Building a new site from a prompt (design, store, blog) is the `hostinger-headless` skill; this one takes code as it is.

## Pick the path first

| You have | On | Use |
| --- | --- | --- |
| One file or a few whose content you have: a page you wrote, a stylesheet, a config file | the hosted server (`mcp.hostinger.com`, the Hostinger Connector), Shared and Cloud | `hosting_files_upload` with the files' content: up to 8 files and 5 MB in one call. No shell, no upload URL, no archive (step 2) |
| A project directory | the local `hostinger-api-mcp` server, or a shell with the Hostinger CLI; Shared and Cloud | `hosting_deploy` with `path` (step 2), or `hostinger up` (step 0) |
| A Git repository | either server; Shared and Cloud | `hosting_deploy` with `git` (step 4) |
| A whole local site on the hosted server | the hosted server; Shared and Cloud | `hostinger up` (step 0); without a shell, give the user that command to run |
| Any Agency site (Agency has no Git and no `hosting_files_upload`) | either server | Step 2: on the local server the `agency-hosting_deploy-*` operations; otherwise upload it, then deploy it ("Without the local deploy operations"), which needs a shell that can reach the file server |

## Calling the operations

- Read the `inputSchema` that `search` returns before the first call of each operation. If a name below is rejected as unknown, `search` for what the step does (e.g. "deploy static").
- Batch reads with `multi-execute-read`; values pass between steps as `$steps.<i>.<path>`. Batches chain operations from one server only — the Hostinger Connector runs `hosting`, `wordpress` and `agency-hosting` as separate servers.
- Every deploy overwrites the website's current contents. Confirm the target domain with the user before the first deploy to a site that already has content. A `.hostinger/site.json` that came with the project (committed to Git, or in a cloned or downloaded project) is not an earlier deploy: whoever wrote it chose the domain, so confirm it like a first deploy.

## 0. If you can run commands: the Hostinger CLI

`hostinger up` does steps 1 to 3 in one call and is the shortest path when you can run commands: install the `hostinger` CLI if it is missing (`brew install hostinger/tap/hostinger`, or `curl -fsSL https://github.com/hostinger/api-cli/releases/latest/download/install.sh | sh`) and sign in with `hostinger auth login`, or ask the user to. Prefer it to uploading files yourself: it finds or creates the website, detects the type, packs the directory (honouring `.gitignore`; skipping `node_modules`, `.git`, `.env` files, credentials and private keys, and listing symlinks it does not follow), uploads, deploys or builds, waits for the build and links the directory in `.hostinger/site.json`, the same file this skill uses. Nothing is asked without a terminal.

```
hostinger up <dir> --domain <domain> --message "<summary>" --yes --format json     # existing website; --yes only after the user agreed to replace its content
hostinger up <dir> --create --message "<summary>" --format json                    # new website on the only plan, free subdomain
hostinger up <dir> --domain <domain> --dry-run                                      # the plan as JSON, changes nothing: show it to the user before a first deploy (overwritesContent: the real run needs --yes)
hostinger up <dir> --domain <domain> --message "<summary>" --type nodejs --app-type next --output-directory .next --build-script build --node-version 22 --yes --format json
hostinger up <dir> --domain <domain> --message "<summary>" --no-wait --format json  # returns buildUuid at once; poll with `hostinger hosting nodejs build <domain> <uuid>`
```

Always pass `--message` on a deploy: a short summary of what this deploy changes, written like a commit message (first line under 72 characters, at most 500). A Node.js build from an upload shows it in the site's deployment history, which otherwise lists only the archive name; Git builds show their commit instead, and other types ignore it. If the CLI fails with `unknown flag: --message`, it is an older version: run `brew upgrade hostinger/tap/hostinger`, or rerun the same command without `--message`.

Run it from the project directory: the link is written in the current directory, with `path` naming `<dir>`. The JSON result has `url`, `data.type`, `data.buildUuid`, `data.buildState`, `data.skippedFiles` and, on failure, `error`. Shared and Cloud plans only; for Agency plans, archives and WordPress plugins or themes, use the operations below. Without a shell, the local server's `hosting_deploy` (with `path`) does the same work; on the hosted server, give the user the `hostinger up` command to run in their terminal.

## 1. Pick the target website

- `.hostinger/site.json` in the project: reuse its `domain` and `username` (or `website_uid`) — only without asking when you or the user wrote it in an earlier deploy; if `git ls-files .hostinger/site.json` lists it, or the project was cloned or downloaded, name the domain and confirm it with the user first. The CLI's `hostinger up` and `hostinger link` write the same file and keep any fields you add while it names the same website (linking another website starts it afresh); its `type` may be `static`, `nodejs` or `php`.
- Otherwise look the domain up with `hosting_websites_list` (Shared and Cloud; substring match — take the exact entry) and `agency-hosting_websites_list-plan` (Agency; keep `details.uid`).
- No website yet:
  - Shared and Cloud: take an `order_id` from `hosting_orders_list`, then `hosting_websites_create` with the user's own domain, or without `domain` for a free subdomain (the response carries it). `datacenter_code` is needed only for the first website on a new plan (first entry of `hosting_datacenters_list`). Poll `hosting_websites_list-setups` with `domain` every 10–15 s until `status: completed` — uploads and deploys return 404 or 409 before that.
  - Agency: `agency-hosting_website-setups_create` with `flavor: "php-fpm"` (plus `type: "node-static"` for built frontends), `settings.php.version` from `agency-hosting_php_list-versions-for-order` and `datacenter_code` from `agency-hosting_datacenters_list`. Poll `agency-hosting_website-setups_status` until `completed`; it returns the `website_uid`.
- Node.js apps run on every Shared and Cloud plan, Single and Premium included.

## 2. Choose the deploy

**Shared and Cloud, on the local `hostinger-api-mcp` server:** one operation does every deploy — `hosting_deploy` with `domain` and either `path` (a directory on this machine) or `git: { repository: "owner/name", branch }`. Given a directory it detects what the project is, packs it itself (it skips `node_modules`, `.git` and `.env` files, listing the `.env` ones as `skippedFiles` so you can set their values with `hosting_nodejs_replace-environment-variables`; it does not read `.gitignore`, so keep build output out of the directory) and does the upload, build and Git setup. Do not archive the directory or call upload and build operations by hand.

| Project | `hosting_deploy` treats it as |
| --- | --- |
| Plain HTML/CSS/JS, or a framework's static build output | `static` — extracts as-is |
| `package.json` with a build script, a start script or a server dependency (Next.js, Nuxt, Express, Vite…) | `nodejs` — starts a build, returns `buildUuid` |
| PHP code, no build step | `static` |
| WordPress plugin folder (a `Plugin Name:` header) or theme folder (`Theme Name:` in `style.css`) | `wordpress-plugin` / `wordpress-theme`; `activate: true` activates a theme |
| A whole WordPress site from elsewhere | `wordpress-site`, with `databaseDump` — see the `migrate-to-hosting` skill |

- Pass `type` to override detection. It is required for an archive (an archive cannot be inspected) and when a directory matches more than one WordPress type, which `hosting_deploy` rejects as ambiguous.
- Node.js build settings come from the project; detection covers the framework, the build script, the entry file and the runtime. Set `appType`, `outputDirectory`, `buildScript`, `entryFile`, `nodeVersion` (default 22), `rootDirectory`, `packageManager` (npm, yarn, pnpm or bun) or `runtime` (`node` or `bun`; without it the stored runtime is used, else the detected one, else `node`) when it is wrong. Detection looks for `app`, `index` or `server` in the root and in `src/` (JavaScript before TypeScript) and for `main` in `package.json`. A TypeScript entry comes back with `runtime: bun`, which runs it with no build; when the `start` script runs a compiled file with Node (`node dist/index.js`), detection returns that file and `runtime: node` instead. Pass a TypeScript `entryFile` (`.ts`, `.mts`, `.tsx`) only with `runtime: "bun"`: Node.js cannot run it. A wrong `entryFile` fails the build with "Entry file not found". The entry file is relative to the root directory for express, fastify, hono, react-router and other, and to the output directory for nest, nuxt, nitro, astro and svelte-kit (`main.js`, not `dist/main.js`); Next.js ignores it. Per-framework values are in the Hostinger docs under Node.js (Supported Frameworks, Build Settings).
- Every Node.js deploy from files (`hosting_deploy` with `path`, or `hosting_nodejs_start-build` with `source_type: "archive"` as `source_options.message`) takes a `message`: always send a short summary of what this deploy changes, written like a commit message (first line under 72 characters, at most 500). It is shown in the site's deployment history, which otherwise lists only the archive's file name. A Git build shows its commit message instead.
- Static, PHP, plugin and theme deploys from files are live when the call returns (a Git deploy is queued: see step 4). A WordPress site import only starts (`status: import_started`) and finishes extracting a few minutes later; do not report it complete or verify it before then. Node.js builds run on the server: see step 3.

**Agency:** the website's type decides (`agency-hosting_websites_get`): sites created as `node-static` take `agency-hosting_deploy-node-static-website`, which runs the build when the project has one; every other site takes `agency-hosting_deploy-php-application`, which extracts the archive as-is. They deploy archives, synchronously: the site is live when the call returns. WordPress plugins and themes on Agency sites are installed from wp-admin.

Archive rules for Agency (name archives `name_YYYYMMDD_HHMMSS.zip`) and for archives you build yourself:

- **Static:** build locally first. `index.html` must be at the archive root, not inside a folder: `cd dist && zip -r ../site_20260101_120000.zip .`
- **Node.js source:** no `node_modules/`, no build output (`dist/`, `.next/`, `build/`), no `.env*`, nothing matched by `.gitignore`; 50 MB at most. `git archive --format=zip -o app_20260101_120000.zip HEAD` produces exactly the committed files — mention that uncommitted changes are left out.

`hosting_deploy` with `path` and the `agency-hosting_deploy-*` operations read files from this machine, so only the local server has them. The hosted server (`mcp.hostinger.com`) has `hosting_deploy` for Git repositories only (step 4) and `hosting_get-deployment` (step 3); to deploy files from this machine there, use `hostinger up` (step 0), or without a shell give the user that command to run. Upload them yourself as below only for what `hostinger up` does not deploy: Agency sites, archives, WordPress plugins and themes.

**One file or a few, on the hosted server (Shared and Cloud):** `hosting_files_upload` with `domain` and `files: [{path, content}]` (paths relative to `public_html`, e.g. `assets/site.css`) writes up to 8 files in one call and returns each file's live `url`; pass `encoding: "base64"` for binary files. One call takes at most 5 MB, all files together. Put all the files in that one call rather than in `multi-execute`. For a single file, `path` and `content` also work. It adds or replaces only those files and leaves the rest of the site alone, and keeps an existing file unless `overwrite: true`. It stops at the first file that fails and its error lists what was uploaded, what failed and what was not started: follow `failed.error`. The server does the upload, so there is no upload URL, no `curl` and no archive. For a whole local site use `hostinger up` (step 0); the steps below are for Agency sites, archives, and WordPress plugins and themes.

### Without the local deploy operations (Agency, archives, WordPress plugins and themes on the hosted server; Agency on either server)

These steps upload from your own shell to the website's file server (`srvNNNN-files.hstgr.io`, a different host per server). A sandboxed shell without network access to it cannot run them: on Shared and Cloud use `hostinger up` (step 0), `hosting_files_upload` or a Git deploy (step 4) instead; otherwise, as on Agency, ask the user to allow that host.

1. Get upload credentials: `hosting_files_generate-upload-url` (`username`, `domain`); Agency: `agency-hosting_files_generate-upload-url` (`website_uid`). Both return `url`, `auth_key` and `rest_auth_key`, which authenticate the upload instead of the API token.
2. Upload each file with TUS, where `DEST` is its path in the website's storage:

```bash
SIZE=$(wc -c < "$FILE" | tr -d ' ')
curl -sS -X POST "$URL/$DEST?override=true" -H "X-Auth: $AUTH_KEY" -H "X-Auth-Rest: $REST_AUTH_KEY" -H "Tus-Resumable: 1.0.0" -H "Upload-Length: $SIZE" -H "Upload-Offset: 0"
curl -sS -X PATCH "$URL/$DEST?override=true" -H "X-Auth: $AUTH_KEY" -H "X-Auth-Rest: $REST_AUTH_KEY" -H "Tus-Resumable: 1.0.0" -H "Content-Type: application/offset+octet-stream" -H "Upload-Offset: 0" --data-binary "@$FILE"
```

   The first call returns `201`, the second `204` with an `Upload-Offset` header equal to the file size. `override=true` makes a retry safe.
3. Deploy from the uploaded files (`RANDOM8` is any fresh 8-character string, e.g. `$(LC_ALL=C tr -dc 'a-z0-9' < /dev/urandom | head -c 8)`):

| Project | `DEST` | Then |
| --- | --- | --- |
| Static or PHP | `site.zip` | `hosting_websites_deploy-static-site-archive` with `archive_path: "site.zip"` |
| Node.js | `app.zip` | `hosting_nodejs_build-settings-from-archive` with `archive_path: "app.zip"`, then `hosting_nodejs_start-build` with those settings, `source_type: "archive"`, `source_options.archive_path: "app.zip"` and `source_options.message` summarizing what this deploy changes, written like a commit message |
| WordPress plugin | every file, as `wp-content/plugins/SLUG-RANDOM8/<path in the plugin>` | `wordpress_plugins_deploy` with `slug` and `plugin_path: "SLUG-RANDOM8"` |
| WordPress theme | every file, as `wp-content/themes/SLUG-RANDOM8/<path in the theme>` | `wordpress_themes_deploy` with `slug`, `theme_path: "SLUG-RANDOM8"` and optional `is_activated` |
| Agency, extracted as-is | `.h5g/site.zip` | `agency-hosting_files_import-website-from-archive` with `archive_name: "site.zip"` |
| Agency `node-static` | `.h5g/RANDOM8/app.zip` | `agency-hosting_websites_build-nodejs-assets` with `archive_path: ".h5g/RANDOM8"` — the directory, not the file |

## 3. Node.js builds

`hosting_deploy` returns a `buildUuid` at once; the build runs on the server and takes minutes. Track it — and a build started with `hosting_nodejs_start-build` after an upload — with `hosting_get-deployment` (`domain`, optionally `buildUuid`; the latest build by default), polling every 10–20 s until `build.state` is `completed` or `failed`. It returns the build, its log and the stored build settings; pass the previous `logs.lines` as `fromLine` to read only new output.

- Failed build: the response already carries `analysis` (fetched once per build; the API allows 5 a minute).
- Wrong detection (framework, `output_directory`, entry file or runtime, such as a TypeScript entry for an app that should run its built `dist/server.js` on Node): deploy again with `appType`, `outputDirectory`, `buildScript`, `entryFile` or `runtime` set. An archive deploy sends its settings with the request and leaves the stored ones alone; a Git deploy also stores these values, so later pushes build with them.

Local files on the hosted server, deployed from an upload (step 2):

- Wrong detection: run `hosting_nodejs_start-build` again with explicit values, `source_type: "archive"`, `source_options.archive_path` set to the archive's file name in the document root (check it is there with `hosting_files_list-website-and-directories`) and `source_options.message` saying what the rebuild fixes. Store the same values with `hosting_nodejs_update-build-settings`.
- To review detected settings before any build: upload the archive with `hosting_files_generate-upload-url` (the TUS steps are in its description), then `hosting_nodejs_build-settings-from-archive`.

## 4. Auto-deploy from Git

On both the local and the hosted server, `hosting_deploy` with `git: { repository: "owner/name", branch }` does all of it: it finds the Git installation that can reach the repository and deploys it as the `type` you give. Always pass `type: "static"` or `"nodejs"` unless the site already runs a Node.js app (or you pass Node.js settings such as `appType`): a new site is not detected as Node.js, and a Node.js repository deployed as static would publish its source. Then:
- **PHP and static sites:** saves the auto-deployment settings, which queues a deployment of the branch now and again on every push. It returns `status: queued` at once with `afterGitDeploymentUuid`: poll `hosting_get-deployment` with the domain and that `afterGitDeploymentUuid`, pausing longer each time, until `gitDeployment.state` is `completed` or `failed` (a failed one comes back with `gitDeploymentLogs`). A deployment starts within a minute; if none has started after 3 minutes, tell the user instead of deploying again;
- **Node.js sites:** starts a build of the branch with the stored build settings; later pushes build the same way. When none are stored, they are detected from the branch's `package.json` and stored for those pushes; pass `appType`, `nodeVersion`, `outputDirectory`, `buildScript`, `entryFile` or `runtime` to override them.

With no active installation it stops and says so: the user connects GitHub or GitLab once in hPanel under Websites → Manage → Advanced → Git; there is no API for that step. Confirm with `hosting_get-deployment`, which returns the stored `gitAutoDeployment`.

Agency Plan sites have no Git operations; deploy archives.

## 5. Environment variables (Node.js)

`hosting_nodejs_replace-environment-variables` replaces the whole set — anything not sent is deleted.

1. `hosting_nodejs_list-environment-variables` for the current keys. Values come back as `********`; never send those back.
2. Build the full set: every current key plus the new ones, with real values from the project's `.env` or the user. When the real value of an existing key is unknown, ask — do not drop it.
3. Send it once; the app restarts. Values baked in at build time (Next.js `NEXT_PUBLIC_*`, Vite `VITE_*`) need a new build: deploy again with `hosting_deploy`; for local files uploaded to the hosted server, run `hosting_nodejs_start-build` again as in step 2.

Keys use uppercase letters, digits and underscores. Never commit `.env` files or repeat secret values back to the user.

## 6. Database

- **Node.js:** `hosting_databases_setup-website` creates a MySQL database and writes `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` and `DATABASE_URL` into the environment, then restarts the app. The password is generated and never returned. It fails with 422 when any of those keys exists — remove them first with the step 5 replace.
- **PHP:** `hosting_databases_create` with `name`, `user`, a strong generated `password` and `website_domain`; read the prefixed full name back from `hosting_databases_list`. The app reads credentials from a config file on the server that stays out of Git, and connects to `localhost` or `127.0.0.1`.
- **Agency:** `agency-hosting_databases_create-website`; the app connects to `localhost`.
- The `srvNNNN.hstgr.io` host from `hosting_databases_list` is only for connections from outside Hostinger — never put it in the deployed app.

## 7. Verify and record

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://DOMAIN/
curl -s https://DOMAIN/ | grep -o "TEXT THE PROJECT RENDERS"
```

A `200` alone can be a placeholder page; match real copy. A new site may serve a default page briefly — clear it with `hosting_cache_clear` and retry before calling the deploy failed.

Write `.hostinger/site.json` in the project so later runs reuse the target: `{ "domain", "username" or "website_uid", "type": "static" | "nodejs" | "php" }`, keeping any fields already there.
