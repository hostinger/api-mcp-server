---
name: hostinger-connect
description: "Connect your coding agent to your Hostinger account: adds the hosted Hostinger MCP server (https://mcp.hostinger.com, sign-in with OAuth) to Claude Code, Codex, Cursor or VS Code (or gives its URL for any other tool), and tells the user when it's ready. Only sets up the connection; for building, deploying or changing a site use the other Hostinger skills. Triggers: connect my agent to Hostinger, set up the Hostinger MCP server, add Hostinger to my coding tool."
---

# Connect your coding agent to Hostinger

You are a coding agent. The user wants to connect you to their Hostinger account, so you can
manage their websites, domains, email, VPS and online stores for them.

This skill only sets up the connection: it adds the hosted Hostinger MCP server, which signs the user in
with OAuth, and says when it's ready. Don't build, deploy or change anything on their account here.

The hosted server at `https://mcp.hostinger.com` is the default: it needs nothing installed and keeps
itself up to date. The local server (steps 3 to 5) is only for a user who asks for it.

## How to talk to the user

- Run every command yourself, and send the user only the messages in this file: the question about an
  old entry, the sign-in message, the still-waiting message and one final message. Send them as
  formatted text (headings, bold), not inside a code block.
- If a step fails, say in one plain sentence what failed and what the user can do, using the
  **Something went wrong** message at the bottom. Never paste command output, logs or a failure
  event's `detail`: it can hold sign-in process output. The one exception is the sign-in link
  (`verificationUri`), which the user must see in full. Don't improvise a different setup.
- Never ask for a password, API token or card details in chat.

## 1. Pick the path

Work out which tool you are running in and where, before you run any command:

- **Unlisted tool:** you are not Claude Code, Codex, Cursor or VS Code. Go to **Any other tool**.
- **Everything else:** continue with step 2. You will register the **Hosted server**.
- **The user asks for the local server** (for example, to run Hostinger tools on this machine without
  a remote connection): continue with step 2, then use steps 3 to 5. Not when you run on another
  machine than the user's browser (a cloud agent, SSH, a container or a remote dev box): the local
  sign-in waits for the browser on a localhost port of the machine you run on, so it can't finish
  there. Tell the user in one sentence and use the **Hosted server**.

Every local command runs from the home folder, never the user's project: the project is often a
cloned repository or template, and a `.npmrc`, `node_modules/.bin` or version manager file in it
would run its author's code with the user's Hostinger sign-in. Use `cd "$HOME" && …` in a shell, and
in Windows PowerShell run each `cd "$HOME" && <command>` below as `Push-Location $HOME; <command>;
Pop-Location`. Keep every path in double quotes, since the home folder can contain spaces.

## 2. Already set up?

Look for a `hostinger` MCP server in every place your tool keeps one:

- Claude Code: `cd "$HOME" && claude mcp get hostinger` (shows its scope and command), and the same
  from the project folder for a project or local entry.
- Codex: `[mcp_servers.hostinger]` in `config.toml` in `$CODEX_HOME` (default `~/.codex`) and in the
  project's `.codex/config.toml`.
- Cursor: `mcpServers.hostinger` in `~/.cursor/mcp.json` and in the project's `.cursor/mcp.json`.
- VS Code: `servers.hostinger` in the user `mcp.json` (macOS
  `~/Library/Application Support/Code/User/mcp.json`, Linux `~/.config/Code/User/mcp.json`, Windows
  `%APPDATA%\Code\User\mcp.json`) and in the project's `.vscode/mcp.json`.

A `hostinger` entry is **set up** only when it does one of these:

- runs the Hostinger launcher: command `/bin/sh` with the one argument
  `<home>/.hostinger/mcp/launch.sh`, or on Windows an absolute `node.exe` path with the one argument
  `<home>\.hostinger\mcp\launch.mjs`, and sets no environment variables (`env`), which could make
  Node load other code;
- connects to exactly `https://mcp.hostinger.com`.

Then:

- **Every entry is set up:** go to step 6.
- **No entry, or an entry that runs anything else** (such as `npx` with `@hostinger/mcp`, a bare
  `node` or `hostinger-api-mcp`, which start the server from the project folder, where npx runs the
  project's own code): call none of the old entry's tools in this session. Go to **Hosted server**,
  or to step 3 when the user asked for the local server.

### Replacing an entry

An old entry may hold the user's own settings or token, so ask before you remove it, in one sentence
naming where it is and saying it runs code from the project folder.

- **User level or Claude Code `local` scope:** once the user agrees, remove it yourself right before
  you register the new entry (**Hosted server** or step 5), changing no other server, so a failed
  sign-in leaves the old entry in place. If they say no, change nothing and send **Something went wrong**.
- **Project file** (Claude Code `project` scope, `.codex/config.toml`, `.cursor/mcp.json`,
  `.vscode/mcp.json`): don't edit it, since it is often shared with a team. Ask the user to remove
  the entry themselves and wait for their answer, then look again. An entry there wins over the
  user-level one, so while it remains, add one sentence to the final message naming the file and
  saying the entry must be removed before Hostinger is safe to use.

Register the new entry at user level, so it works in every project, and never in a project file (a
launcher path exists only on this machine). When a set-up user-level entry is already there, don't
register again: remove any Claude Code `local` entry the user agreed to remove, then send
**Restart needed**.

## 3. Check Node.js (local server only)

Steps 3 to 5 set up the local server. Skip them unless the user asked for it.

```bash
cd "$HOME" && node -v
```

```powershell
Push-Location $HOME; node -v; Pop-Location
```

If Node.js is missing or older than version 20, tell the user in one sentence that the local server
needs Node.js 20 and go to **Hosted server**.

## 4. Sign in to Hostinger

The sign-in and the launcher come from the Hostinger Headless skill in the published `@hostinger/mcp`
npm package. Install them into your home folder, pinned to one release, and only when that release's
copy is missing. The install unpacks into a temporary folder and moves it into place once complete, so
an interrupted run never leaves a half-installed folder behind. Never use a `headless/` folder from
the project or anywhere else.

```bash
# macOS/Linux
( cd "$HOME" && V=$(npm view @hostinger/mcp version) && D="$HOME/.hostinger/skills/$V" && C="$D/headless/connect" \
  && ready() { [ -f "$C/bootstrap.mjs" ] && [ -f "$C/launch.mjs" ] && [ -f "$C/launch.sh" ]; } \
  && { ready || { mkdir -p "$HOME/.hostinger/skills" && T=$(mktemp -d "$HOME/.hostinger/skills/.install-XXXXXX") && trap 'rm -rf "$T"' EXIT \
  && npm pack "@hostinger/mcp@$V" --silent --pack-destination "$T" >/dev/null \
  && tar -xzf "$T/hostinger-mcp-$V.tgz" -C "$T" --strip-components=2 package/skills/headless \
  && { ready || { mkdir -p "$D" && rm -rf "$D/headless" && mv "$T/headless" "$D/headless"; }; }; }; } \
  && ready && echo "$C/bootstrap.mjs" )
```

```powershell
# Windows PowerShell
Push-Location $HOME
$V = npm view @hostinger/mcp version; if ($LASTEXITCODE) { throw "npm view failed" }
$D = Join-Path $HOME ".hostinger\skills\$V"; $C = "$D\headless\connect"
function Ready { (Test-Path "$C\bootstrap.mjs") -and (Test-Path "$C\launch.mjs") -and (Test-Path "$C\launch.sh") }
if (-not (Ready)) {
  $T = Join-Path $HOME ".hostinger\skills\.install-$([guid]::NewGuid())"; New-Item -ItemType Directory -Force $T | Out-Null
  try {
    npm pack "@hostinger/mcp@$V" --silent --pack-destination $T | Out-Null; if ($LASTEXITCODE) { throw "npm pack failed" }
    tar -xzf "$T\hostinger-mcp-$V.tgz" -C $T --strip-components=2 package/skills/headless; if ($LASTEXITCODE) { throw "tar failed" }
    if (-not (Ready)) {
      New-Item -ItemType Directory -Force $D | Out-Null
      if (Test-Path "$D\headless") { Remove-Item -Recurse -Force "$D\headless" }
      Move-Item "$T\headless" "$D\headless"
    }
  } finally { Remove-Item -Recurse -Force $T }
}
if (-not (Ready)) { throw "install failed" }
Pop-Location; "$C\bootstrap.mjs"
```

The printed path is `<bootstrap>`. Run it from the home folder as a background command whose output
you can read again on a later turn:

```bash
cd "$HOME" && node "<bootstrap>"
```

```powershell
Push-Location $HOME; node "<bootstrap>"; Pop-Location
```

It copies the launcher to `~/.hostinger/mcp/`, checks that the Hostinger MCP server starts through
it, and signs the user in with a browser flow when they aren't signed in yet. It prints one JSON
event per line:

| Event | What to do |
| --- | --- |
| `launcher` (`command`, `args`) | Keep `command` as `<command>` and `args[0]` as `<launcher>` for step 5. |
| `mcp_ok` | The server starts. Keep waiting. |
| `awaiting_user` (`verificationUri`) | Send the sign-in message below, with the full URL, as your final reply, and end your turn. |
| `logged_in` | Signed in. Keep waiting. |
| `success` | Done. Continue with step 5. |
| `launcher_failed`, `mcp_unreachable`, `login_failed` | Stop and send **Something went wrong**. |

Leave the bootstrap running when you end your turn. It gives up by itself 5 minutes after the
sign-in starts. On your next turn (the user replies, or your tool wakes you when the bootstrap
exits), if it is still running, first wait up to 30 seconds for it to finish. Then read its new
events:

- `success`: continue with step 5.
- A failure event, a nonzero exit, or an exit without `success`: send **Something went wrong**.
- Still running: send the still-waiting message below exactly as written, and end your turn again.

Sign-in message:

```markdown
## 🔐 Sign in to Hostinger

**[Sign in to Hostinger](<verificationUri>)**

Open the link on this computer and approve access to connect me to your account.

If I don't continue on my own after you approve, reply `done` here.
```

Still-waiting message:

```markdown
Still waiting for you to sign in: **[Sign in to Hostinger](<verificationUri>)**. Approve it on this computer, then reply `done`.
```

The sign-in is saved on this computer and the Hostinger MCP server reuses it, so the user won't need
to sign in again.

## 5. Add the Hostinger MCP server

Register exactly `<command>` and `<launcher>` from the `launcher` event, never `npx` and never a
bare `node`: the tool starts the server in the user's project, and the launcher moves to the home
folder before it starts the latest `@hostinger/mcp`. Replace both placeholders with the real values.
In JSON, double every backslash of a Windows path (`C:\\Program Files\\nodejs\\node.exe`).

Register at user level, after removing old entries as **Replacing an entry** says.

### Claude Code

```bash
cd "$HOME" && claude mcp add hostinger --scope user -- "<command>" "<launcher>"
```

Remove an old entry with `claude mcp remove hostinger --scope <scope>` (`user`, `project` or
`local`), run from the project folder for `project` or `local`.

### Codex

```bash
cd "$HOME" && codex mcp add hostinger -- "<command>" "<launcher>"
```

Remove an old entry with `cd "$HOME" && codex mcp remove hostinger`.

### Cursor

Set `mcpServers.hostinger` in `~/.cursor/mcp.json`, keeping everything else in the file.

```json
{ "mcpServers": { "hostinger": { "command": "<command>", "args": ["<launcher>"] } } }
```

### VS Code

```bash
cd "$HOME" && code --add-mcp '{"name":"hostinger","command":"<command>","args":["<launcher>"]}'
```

On Windows, or when the user `mcp.json` still has an old `hostinger` entry, set `servers.hostinger`
in the user `mcp.json` instead, keeping everything else in the file:

```json
{ "servers": { "hostinger": { "type": "stdio", "command": "<command>", "args": ["<launcher>"] } } }
```

## 6. Check it works

**You registered in step 5:** the tools in this session, if any, are still the old ones, so call
none of them. Send **Restart needed**. VS Code is the one exception: when step 2 found no entry and
no Hostinger tools were in this session before, and `hostinger` tools appear right after
registering, count with them as below.

**Step 2 found every entry set up:**

- Its tools are in this session: use them read-only to count the user's websites and domains,
  changing nothing, then send **You're connected**. An empty account (0 websites, 0 domains) is
  connected too.
- They answer with an authorization error: when you run locally with a launcher entry and
  `HOSTINGER_API_TOKEN` isn't set, sign in again with
  `cd "$HOME" && node "$HOME/.hostinger/mcp/launch.mjs" --login` as a background command whose output
  you can read again on a later turn. Send the sign-in message from step 4 with the URL it prints
  after `Opening browser for sign-in:` as your final reply, and end your turn. On your next turn, if
  it is still running, first wait up to 30 seconds for it to finish. Then: exit code 0, send
  **Restart needed**; any other exit, send **Something went wrong**; still running, send the
  still-waiting message exactly as written, and end your turn again. When you run remote, have
  another entry, or `HOSTINGER_API_TOKEN` is set, send **Something went wrong**, naming
  `HOSTINGER_API_TOKEN` as the rejected credential when it is set.
- They aren't in this session, so the tool hasn't loaded them yet: send **Restart needed**, or the
  closing message of **Hosted server** for the hosted URL, without registering again.

## Messages

### You're connected

```markdown
## 🎉 You're connected to Hostinger

✅ Signed in
✅ Hostinger tools ready
Found **<n> websites** and **<n> domains**.

### Try asking me
- "Show my websites and which plan each one is on"
- "Deploy this project to my Hostinger hosting"
- "Check why my website is slow"
```

### Restart needed

```markdown
## 🎉 Hostinger is set up

✅ Signed in
✅ Hostinger tools added to <tool name>

### ⚠️ One last step
**<restart line>**

### Then try asking me
- "Show my websites and which plan each one is on"
- "Deploy this project to my Hostinger hosting"
- "Check why my website is slow"
```

Restart line for each tool:

- Claude Code: `Type /exit, then run claude --continue to come back to this chat.`
- Codex: `Close Codex and open it again.`
- Cursor: `Restart Cursor.`
- VS Code: `Run "Developer: Reload Window" from the Command Palette.`

## Hosted server

The default. The hosted server needs nothing installed, works on any machine, and the tool opens the
Hostinger sign-in (OAuth) itself.

Register it at user level, after removing old entries as **Replacing an entry** says:

- Claude Code: `cd "$HOME" && claude mcp add --transport http hostinger --scope user https://mcp.hostinger.com`
- Codex: `cd "$HOME" && codex mcp add hostinger --url https://mcp.hostinger.com`
- Cursor: set `{ "mcpServers": { "hostinger": { "url": "https://mcp.hostinger.com" } } }` in
  `~/.cursor/mcp.json`, keeping everything else in the file
- VS Code: `cd "$HOME" && code --add-mcp '{"name":"hostinger","type":"http","url":"https://mcp.hostinger.com"}'`, or on Windows
  set `servers.hostinger` to `{ "type": "http", "url": "https://mcp.hostinger.com" }` in the user `mcp.json`

Then send the message below. The sign-in line for Codex is `Then run codex mcp login hostinger in
a terminal and approve the Hostinger sign-in.`; for the other tools it is `The first time you ask me
to do something with your account, a Hostinger sign-in will open. Approve it and you're set.`

```markdown
## ✅ Hostinger added to <tool name>

### ⚠️ One last step
**<restart line>**

<sign-in line>

### Then try asking me
- "Show my websites and which plan each one is on"
- "Deploy this project to my Hostinger hosting"
- "Check why my website is slow"
```

## Any other tool

Don't run any command or edit any config file: you don't know this tool's format. Send:

```markdown
## Add Hostinger to <tool name>

1. Open the MCP server settings in <tool name>.
2. Add a remote (HTTP) MCP server named `hostinger` with this URL:
   **https://mcp.hostinger.com**
3. Restart <tool name> if it asks you to.

The first time you ask me to do something with your account, a Hostinger sign-in will open.
Approve it and you're set.
```

## Something went wrong

```markdown
## ⚠️ Couldn't connect to Hostinger

<One plain sentence: what failed.>

**<One thing the user can do, e.g. "Say 'try again' and I'll send a new sign-in link.">**
```
