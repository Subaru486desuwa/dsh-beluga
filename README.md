<div align="center">

<img src="docs/assets/readme/logo.png" width="112" alt="Beluga logo: a white beluga whale on a blue rounded square">

# Beluga

**Personal Chat for DeepSeek Harness.**<br>
Bring your ChatGPT history, keep a memory you review yourself, and hand a chat to Work when it turns into a task.

[![License: MIT](https://img.shields.io/badge/license-MIT-4D6BFE.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-%E2%89%A50.2.1--rc.3%20%3C0.3-0B1B3A.svg)](#install-and-uninstall)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933.svg?logo=node.js&logoColor=white)](#install-and-uninstall)
[![Status](https://img.shields.io/badge/status-pre--release%200.1.0-F5A623.svg)](#roadmap)
[![GitHub stars](https://img.shields.io/github/stars/Subaru486desuwa/dsh-beluga?style=flat&color=4D6BFE)](https://github.com/Subaru486desuwa/dsh-beluga/stargazers)

**English** · [简体中文](README.zh.md)

[Features](#features) | [Install and uninstall](#install-and-uninstall) | [Configuration](#configuration) | [Privacy](#privacy-and-data) | [FAQ](#faq) | [User guide](docs/USER_GUIDE.md)

<img src="docs/assets/readme/hero.webp" width="100%" alt="A white beluga swims among floating chat, memory, document and spreadsheet cards">

</div>

## Why Beluga

DeepSeek Harness is built for **Work**: agent sessions tied to a workspace, tools and a repository. Most conversations need none of that. Beluga adds **Chat** beside Work as one installable plugin, with its own history, memory and settings, and without patching Harness.

- **No repository required.** Open Chat and talk. Chats are not disguised as Work sessions, and Work keeps its own sessions and tools.
- **Your history comes with you.** Import the official ChatGPT export, inspect every branch, and continue any conversation where it left off.
- **Memory you can audit.** Sensitive, inferred or conflicting memories wait for your approval. Every saved fact can be corrected, forgotten or undone.
- **Local by default.** Chats, memory and files live in a private SQLite database under your Harness home. Temporary Chat never touches disk.
- **Extend on your terms.** Office and GitHub are separate packages that install only with your consent. Neither a model nor an upload can install them.

---

## Features

<table>
<tr>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-conversations.webp" alt="A beluga facing a tree of chat bubbles that splits into branches">

### Conversations that branch

- Streamed replies with Stop, copy, edit and regenerate; earlier branches stay selectable.
- Long chats keep their full history in view; older turns are condensed in the background so later replies still know them.
- Replies list their sources: web pages, saved memories, earlier chats and Work sessions they read.
- Upload text documents, PDFs with extractable text and, through an inline route, images.
</td>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-import.webp" alt="A beluga pulls conversation threads out of a zip archive into a checked stack">

### Bring your ChatGPT history

- Import an official export ZIP or conversation JSON; the browser uploads only the conversation JSON, and media stays on your device.
- The original JSON, roles, timestamps and full branch graph are kept, and any branch can be inspected.
- Re-imports skip duplicates, changed conversations become revisions, and each batch can be undone.
- Continue below any imported branch; the model receives a bounded, explicitly untrusted snapshot of it.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-memory.webp" alt="A beluga beside a review panel with approve and dismiss buttons and a padlock">

### Memory you control

- Custom instructions, saved memories and a memory summary, all in **Settings → Personalization**.
- Only narrow, low-risk preferences save automatically; everything else waits for review under the reply that proposed it.
- The memory summary records only what you said or confirmed, never drafts, pasted text or role-play. Edit it by hand or restore the previous version.
- Forgetting a memory also stops it from being relearned from its old evidence.
</td>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-extensions.webp" alt="A beluga beside four add-on tiles for documents, spreadsheets, slides and code, two switched on">

### Office and GitHub, on your terms

- **Office:** read DOCX, XLSX and PPTX, including legacy DOC, XLS and PPT; create and revise Word documents with optional tracked changes; edit workbooks with native charts and recalculated formulas; build 16:9 decks from eight layouts; preview and export PDF locally.
- **GitHub:** triage pull requests and issues, read Actions logs, comment, branch, open pull requests and merge through GitHub's official MCP server. Changes wait for your **Allow** by default.
- Every Office change creates a new version and keeps the original.
</td>
</tr>
</table>

### Also included

| Feature | What it does |
|---|---|
| **Temporary Chat** | Keeps messages and files in memory only. No history entry, no memory reads or writes; it closes when you leave. |
| **Work crossings** | Opt-in switches let Work look up your saved memories, or let Chat read Work sessions in the workspaces you choose. Both are off by default. |
| **Hand off to Work** | Turns a chat into a task brief and pre-fills a new Work session for you to review and send. Chat never sends it itself. |
| **Web search** | Searches the web when a question needs it, if Harness has a web provider. It can be limited to messages you mark. |
| **Organize** | Pin, search (including archived chats), rename, archive, delete, export as Markdown, and sort the list by date or by what needs you. |
| **Automatic titles** | Names each chat once from its first exchange; a name you choose is kept. |
| **Read aloud** | Uses only voices installed on your device and never sends text to a speech service. |

---

## Install and uninstall

> **Requirements:** unmodified DeepSeek Harness `>=0.2.1-rc.3 <0.4.0` (checked on 0.2.1-rc.3, a 0.2.2-alpha.2 build, 0.2.2-rc.5 and 0.3.0-rc.2), a **web** profile, Node.js 24.9+ (24.22.3+ for Harness 0.3) and pnpm.

> [!NOTE]
> Beluga 0.1.0 is a pre-release. It is not yet published to npm or a plugin market, so you build the tarballs from source.

Beluga ships as three packages; the extensions are optional:

| Package | Adds | Install | Notes |
|---|---|---|---|
| `dsh-beluga` | Chat, memory, ChatGPT import, Temporary Chat, Work crossings | Required | Depends on neither extension and ships none of their libraries. |
| `dsh-beluga-office` | Word, Excel and PowerPoint reading, editing, preview and PDF export | Optional | Uses the LibreOffice engine that ships with Harness, so nothing large is downloaded. |
| `dsh-beluga-github` | GitHub pull requests, issues, Actions and repository files | Optional | The token is kept only in the Harness credential store. |

### Option 1: Let an agent install it (recommended)

Send the whole block below to a coding agent that can run commands on your machine, such as Claude Code or Codex. Edit the Extensions line first if you want any.

```text
Install or update Beluga, the personal Chat plugin for DeepSeek Harness:
https://github.com/Subaru486desuwa/dsh-beluga

Profile: web
Extensions: none (or: Office, GitHub, or both)

1. Check the environment: dsh --version is within >=0.2.1-rc.3 <0.4.0, node --version
   is 24.9 or later (24.22.3 or later for Harness 0.3), and pnpm is available. If not, stop and tell me; do not upgrade
   or globally install anything yourself.
2. Clone the repository into ~/dsh-beluga, or run git pull there if it exists. Then run
   pnpm install --frozen-lockfile, pnpm run build and pnpm run pack.
3. If ${DSH_HOME:-$HOME/.dsh}/personal-chat exists, this is an update: ask me to stop
   Harness, and after I confirm, copy that directory to a sibling personal-chat.bak-<date>.
   If you are running inside that Harness yourself, stop and tell me to update by hand.
4. Run dsh plugin --profile <Profile> add for dist/dsh-beluga-<version>.tgz and for each
   extension on the Extensions line; install no other extension. On an update, also
   reinstall any Beluga extension already in the profile from this build's tarball.
5. Confirm the result with dsh plugin --profile <Profile> list.

Do not edit cordis.yml, cordis.patch.yml or Harness files, do not use sudo, and do not
restart Harness. If any step fails, stop and show me the command and its full output.
Finish by listing the installed packages, versions and any backup path, and remind me to
restart the profile, and to connect GitHub in Settings → Apps if it was installed.
```

The agent only builds and installs: it leaves your config alone and does not restart Harness. Restart the profile when it tells you to.

### Option 2: Install by hand

#### Step 1: Build

```sh
git clone https://github.com/Subaru486desuwa/dsh-beluga.git
cd dsh-beluga
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
```

The three tarballs land in `dist/`.

#### Step 2: Install and start

```sh
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
dsh --profile web
```

Harness opens on **Chat**. Pick a model from the button beside the message box and start a conversation. The **Work** row in the sidebar returns to Work at any time.

#### Step 3 (optional): Install extensions

Install either one only if you want it, then restart the profile:

```sh
dsh plugin --profile web add ./dist/dsh-beluga-office-0.1.0.tgz
dsh plugin --profile web add ./dist/dsh-beluga-github-0.1.0.tgz
```

After installing GitHub, connect your account in **Settings → Apps**.

### Update

> [!IMPORTANT]
> A newer Beluga upgrades its database in place on first start, and older versions then refuse it. Stop the profile and back up `$DSH_HOME/personal-chat` before upgrading.

Send the Option 1 prompt to the agent again; it asks you to stop Harness and backs up your data first. To update by hand:

```sh
git pull
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
cp -a "${DSH_HOME:-$HOME/.dsh}/personal-chat" "${DSH_HOME:-$HOME/.dsh}/personal-chat.bak-$(date +%Y%m%d)"
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
```

Reinstall any extensions you use from the same build, then restart the profile. To roll back, restore the backup first, then install the older tarballs.

### Uninstall

```sh
dsh plugin --profile web remove dsh-beluga-github
dsh plugin --profile web remove dsh-beluga-office
dsh plugin --profile web remove dsh-beluga
```

- Disconnect GitHub in **Settings → Apps** before removing its extension so the token is deleted too.
- Removal keeps your chats and memory. Delete the `$DSH_HOME/personal-chat` directory yourself if you want them gone.

---

## Configuration

Everyday options live in **Settings** at the bottom of the Chat sidebar and save immediately. Deployment options such as the start mode, limits and the image route go in the profile's patch file and take effect after a profile restart.

### Settings dialog

| Page | Contents |
|---|---|
| General | Chat list order: by date, or by what needs you |
| Personalization | Custom instructions, memory switches, the memory summary, saved memories and pending ones |
| Apps | Automatic web search; the two Work crossing switches; with the GitHub extension, account connection and change approval |
| Data controls | ChatGPT import; open, unarchive or delete archived chats |

### Plugin config

Set `config` for `personal-chat` in `$DSH_HOME/profiles/<profile>/cordis.patch.yml`, for example:

```yaml
- id: personal-chat
  config:
    dataDir: !!js dshHomePath('personal-chat')
    startMode: work
    autoTitles: false
```

> [!IMPORTANT]
> A `config` in the patch replaces the default config as a whole. Always keep the `dataDir` line, or the plugin fails to load without its required field.

<details>
<summary><strong>Show every option and file location</strong></summary>

#### General

| Option | Default | Description |
|---|---|---|
| `dataDir` | `dshHomePath('personal-chat')` | Directory for the database and attachments; required. Profiles running at the same time each need their own |
| `startMode` | `chat` | Whether Harness opens on `chat` or `work` |
| `autoTitles` | `true` | Titles a chat from its first exchange after the first reply; a name you chose is kept |

#### Replies and context

| Option | Default | Description |
|---|---|---|
| `maxContextBytes` | 512 KiB | Bytes one model request may carry; less for a model with a smaller context window. Beyond it, the oldest turns are condensed |
| `maxToolSteps` | `48` | Model steps with tool calls in one reply; after the last one the model answers without more tools |
| `maxOutputTokens` | `8192` | Output tokens, thinking included, for one background task: titles, condensed history, the memory summary and hand-off briefs. A reply itself is held to the route's own output limit |
| `maxSnapshotBytes` | `24000` | Bytes of the snapshot the model receives when you continue an imported branch, or of saved memories |

#### Attachments

| Option | Default | Description |
|---|---|---|
| `maxAttachmentBytes` | 16 MiB | Size of one attachment |
| `maxAttachmentTextBytes` | `24000` | Text bytes one file read or one tool result passes to the model |
| `maxPdfPages` | `500` | PDF pages; split a longer document |

#### Memory

| Option | Default | Description |
|---|---|---|
| `maxProfileBytes` | `24000` | Combined bytes of custom instructions (about you and response preferences) |
| `maxMemoryEntries` | `1000` | Saved memories, and separately pending ones |
| `maxSummaryBytes` | `16000` | Bytes of the memory summary |

#### ChatGPT import

| Option | Default | Description |
|---|---|---|
| `maxUploadBytes` | 64 MiB | Upload size (a ZIP counts without its media) |
| `maxArchiveBytes` | 256 MiB | Size of the unpacked conversation JSON |
| `maxStoredArchiveBytes` | 512 MiB | Total size of stored original archives |
| `maxConversations` | `10000` | Conversations in one import |
| `maxNodes` | `500000` | Message nodes in one import |
| `maxZipEntries` | `100000` | File entries in a ZIP |
| `previewTtlMs` | 15 minutes | How long an import preview stays valid |

#### Temporary Chat and Work crossings

| Option | Default | Description |
|---|---|---|
| `temporaryIdleMs` | 60 seconds | How long a disconnected Temporary Chat nobody is viewing is kept |
| `maxWorkBytes` | `24000` | Bytes one Memory Lookup or Work Records result may carry |
| `maxWorkSessions` | `50` | Most recent Work sessions one Work Records search reads |

#### Images

| Option | Default | Description |
|---|---|---|
| `inlineProvider` | Not set | An OpenAI-compatible route that accepts inline images; see the [user guide](docs/USER_GUIDE.md#optional-inline-image-route) |

#### GitHub extension (`personal-chat-github`)

| Option | Default | Description |
|---|---|---|
| `url` | `https://api.githubcopilot.com/mcp/` | GitHub MCP server, over Streamable HTTP |
| `toolsets` | `default`, `actions` | Toolsets the server offers: the default ones, and Actions for CI |
| `timeoutMs` | 60 seconds | Timeout per request to GitHub |

#### File locations

| Path | Description |
|---|---|
| `$DSH_HOME` | Harness home, `~/.dsh` by default |
| `$DSH_HOME/personal-chat/` | Private SQLite database and attachments |
| `$DSH_HOME/profiles/<profile>/cordis.patch.yml` | The profile's user patch, where plugin config goes |

</details>

---

## Privacy and data

| Question | Answer |
|---|---|
| Where are chats stored? | In `$DSH_HOME/personal-chat`: a private SQLite database and attachment files on your machine. |
| What leaves my machine? | Requests to the model provider you select, including excerpts of earlier chats the model searches; web searches when Harness has a web provider; GitHub calls once you connect the extension. Each service applies its own retention policy. |
| What does Temporary Chat keep? | Nothing on disk. Messages and files stay in RAM and are dropped when you leave. |
| Can Work read my chats? | Only after you turn on a crossing in **Settings → Apps → Work**. Both crossings are off by default. |

Repository fixtures contain only synthetic data. Never commit personal exports, databases or API keys.

---

## How it works

```mermaid
flowchart LR
  subgraph Browser["Harness Web client"]
    UI["Beluga Chat view<br/>sidebar, settings"]
  end
  subgraph Host["Harness host"]
    Turns["Beluga turn loop"]
    Mem["Memory and importer"]
    DB[("Private SQLite store<br/>$DSH_HOME/personal-chat")]
    Route["Harness model routing"]
    Office["dsh-beluga-office<br/>(optional)"]
    GH["dsh-beluga-github<br/>(optional)"]
    Work["Work sessions"]
  end
  Provider["Your model provider"]
  UI <-->|"plugin transport"| Turns
  Turns --> Mem --> DB
  Turns --> Route --> Provider
  Turns -.-> Office
  Turns -.-> GH
  Turns -.->|"opt-in crossings"| Work
```

Beluga owns the Chat lifecycle (history, branches, attachments, memory and temporary chats) and reuses Harness's public model routing, plugin transport and application shell ([ADR 0001](docs/adr/0001-plugin-owned-chat.md)). It adds its own loader row and does not replace official plugins or change Harness files.

---

## Roadmap

- [x] Chat with branches, sources, long-chat condensing and automatic titles
- [x] ChatGPT history import with revisions and undo
- [x] Reviewed memory, memory summary and Temporary Chat
- [x] Opt-in Work crossings and Hand off to Work
- [x] Office and GitHub extensions
- [ ] npm packages and a plugin market listing
- [ ] Projects: grouped chats with their own files, instructions and memory scope
- [ ] Response style and tone personalization
- [ ] Editing existing PowerPoint decks
- [ ] Canvas, a file library, deep research and scheduled tasks

The full comparison and ordering are in [docs/CHATGPT_PARITY.zh.md](docs/CHATGPT_PARITY.zh.md) (Chinese).

---

## FAQ

<details>
<summary><b>Do I need a ChatGPT subscription?</b></summary>

No. The importer reads the official export file you download from ChatGPT. Replies come from the models configured in your Harness, and image input uses a provider API through the inline route.
</details>

<details>
<summary><b>Can a model install Office or GitHub on its own?</b></summary>

No. Extensions are separate packages that you add with `dsh plugin add`. Neither a model nor an uploaded file can install them.
</details>

<details>
<summary><b>How do I make Beluga forget something?</b></summary>

Forget the memory in **Settings → Personalization**, and delete the chat it came from if you also want the model to stop finding it there. Archiving only hides a chat from the list.
</details>

<details>
<summary><b>Can I keep using Work as before?</b></summary>

Yes. Work keeps its sessions, workspaces and tools. Set `startMode` to `work` in the [plugin config](#plugin-config) to open Harness on Work instead of Chat.
</details>

---

## Documentation

| Document | Contents |
|---|---|
| [User guide](docs/USER_GUIDE.md) · [使用指南](docs/USER_GUIDE.zh.md) | Every feature, setting, limit and default |
| [Contributing](CONTRIBUTING.md) | Development setup, isolated browser acceptance, publishing |
| [Architecture decisions](docs/adr/) | Why Beluga owns Chat, routes images inline, and crosses into Work only through opt-in tools |
| [Glossary](GLOSSARY.md) (Chinese) | Chat, Turn, Artifact, Memory Summary and other domain terms |
| [Acceptance log](docs/ACCEPTANCE.md) | Release-candidate checks and their evidence |

---

## License and links

- **License:** [MIT](LICENSE) © dsh-beluga contributors.
- **Bug reports:** [GitHub Issues](https://github.com/Subaru486desuwa/dsh-beluga/issues). Include your Harness version, Beluga version and operating system; never attach personal exports, databases or API keys.
- **Contributing:** pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first: it covers the build, the test suite, isolated acceptance on a fresh `DSH_HOME`, and the rules that keep extensions out of the base package.
- **Disclaimer:** Beluga is a community plugin. It is not affiliated with or endorsed by DeepSeek or OpenAI; ChatGPT is a trademark of OpenAI. README artwork was generated with AI image models ([details](docs/assets/readme/README.md)).
