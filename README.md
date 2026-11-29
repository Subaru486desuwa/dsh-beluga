<div align="center">

<img src="docs/assets/readme/logo.png" width="112" alt="Beluga logo: a white beluga whale on a blue rounded square">

# Beluga

**Personal Chat for DeepSeek Harness.**<br>
Bring your ChatGPT history, keep a memory you review yourself, and hand a chat to Work when it turns into a task.

[![License: MIT](https://img.shields.io/badge/license-MIT-4D6BFE.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-%E2%89%A50.2.1--rc.3%20%3C0.3-0B1B3A.svg)](#compatibility)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933.svg?logo=node.js&logoColor=white)](#compatibility)
[![Status](https://img.shields.io/badge/status-pre--release%200.1.0-F5A623.svg)](#roadmap)
[![GitHub stars](https://img.shields.io/github/stars/Subaru486desuwa/dsh-beluga?style=flat&color=4D6BFE)](https://github.com/Subaru486desuwa/dsh-beluga/stargazers)

[Quick start](#quick-start) · [Features](#features) · [Privacy](#privacy-and-data) · [User guide](docs/USER_GUIDE.md) · [Roadmap](#roadmap) · [中文](README.zh.md)

<img src="docs/assets/readme/hero.webp" width="100%" alt="A white beluga swims among floating chat, memory, document and spreadsheet cards">

</div>

## Why Beluga

DeepSeek Harness is built for **Work**: agent sessions tied to a workspace, tools and a repository. Most conversations need none of that. Beluga adds **Chat** beside Work as one installable plugin, with its own history, memory and settings, and without patching Harness.

- **No repository required.** Open Chat and talk. Chats are not disguised as Work sessions, and Work keeps its own sessions and tools.
- **Your history comes with you.** Import the official ChatGPT export, inspect every branch, and continue any conversation where it left off.
- **Memory you can audit.** Sensitive, inferred or conflicting memories wait for your approval. Every saved fact can be corrected, forgotten or undone.
- **Local by default.** Chats, memory and files live in a private SQLite database under your Harness home. Temporary Chat never touches disk.
- **Extend on your terms.** Office and GitHub are separate packages that install only with your consent. Neither a model nor an upload can install them.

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

## Quick start

> [!NOTE]
> Beluga 0.1.0 is a pre-release. It is not yet published to npm or a plugin market, so you build the tarballs from source.

**Requirements:** DeepSeek Harness 0.2.1-rc.3 or a later 0.2 release, Node.js 24.9+, pnpm.

**1. Build**

```sh
git clone https://github.com/Subaru486desuwa/dsh-beluga.git
cd dsh-beluga
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
```

**2. Install into your web profile and start it**

```sh
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
dsh --profile web
```

**3. Chat.** Harness opens on **Chat**. Pick a model from the button beside the message box and start a conversation. The **Work** row in the sidebar returns to Work at any time.

**Optional extensions.** Install either one only if you want it, then restart the profile:

```sh
dsh plugin --profile web add ./dist/dsh-beluga-office-0.1.0.tgz
dsh plugin --profile web add ./dist/dsh-beluga-github-0.1.0.tgz
```

Image input, ChatGPT import, memory settings and removal are covered in the [user guide](docs/USER_GUIDE.md).

## Packages

| Package | Adds | Install | Notes |
|---|---|---|---|
| `dsh-beluga` | Chat, memory, ChatGPT import, Temporary Chat, Work crossings | Required | Depends on neither extension and ships none of their libraries. |
| `dsh-beluga-office` | Word, Excel and PowerPoint reading, editing, preview and PDF export | Optional | Uses the LibreOffice engine that ships with Harness, so nothing large is downloaded. |
| `dsh-beluga-github` | GitHub pull requests, issues, Actions and repository files | Optional | The token is kept only in the Harness credential store. |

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

## Privacy and data

| Question | Answer |
|---|---|
| Where are chats stored? | In `$DSH_HOME/personal-chat`: a private SQLite database and attachment files on your machine. |
| What leaves my machine? | Requests to the model provider you select, including excerpts of earlier chats the model searches; web searches when Harness has a web provider; GitHub calls once you connect the extension. Each service applies its own retention policy. |
| What does Temporary Chat keep? | Nothing on disk. Messages and files stay in RAM and are dropped when you leave. |
| Can Work read my chats? | Only after you turn on a crossing in **Settings → Apps → Work**. Both crossings are off by default. |
| What happens when I uninstall? | Your data stays. Delete the `personal-chat` directory yourself if you want it gone; see the [user guide](docs/USER_GUIDE.md#data-and-removal). |

Repository fixtures contain only synthetic data. Never commit personal exports, databases or API keys.

## Compatibility

| Component | Supported |
|---|---|
| DeepSeek Harness | `>=0.2.1-rc.3 <0.3.0`, unmodified; checked on 0.2.1-rc.3 and a 0.2.2-alpha.2 build |
| Node.js | 24.9 or later |
| Harness profile | A **web** profile |

A newer Beluga upgrades its database in place on first start, and older versions then refuse it, so back up `$DSH_HOME/personal-chat` before upgrading.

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

Yes. Work keeps its sessions, workspaces and tools. Set `startMode: work` in the plugin config to open Harness on Work instead of Chat.
</details>

## Documentation

| Document | Contents |
|---|---|
| [User guide](docs/USER_GUIDE.md) · [使用指南](docs/USER_GUIDE.zh.md) | Every feature, setting, limit and default |
| [Contributing](CONTRIBUTING.md) | Development setup, isolated browser acceptance, publishing |
| [Architecture decisions](docs/adr/) | Why Beluga owns Chat, routes images inline, and crosses into Work only through opt-in tools |
| [Glossary](GLOSSARY.md) (Chinese) | Chat, Turn, Artifact, Memory Summary and other domain terms |
| [Acceptance log](docs/ACCEPTANCE.md) | Release-candidate checks and their evidence |

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first: it covers the build, the test suite, isolated acceptance on a fresh `DSH_HOME`, and the rules that keep extensions out of the base package.

## License

[MIT](LICENSE) © dsh-beluga contributors.

Beluga is a community plugin. It is not affiliated with or endorsed by DeepSeek or OpenAI; ChatGPT is a trademark of OpenAI. README artwork was generated with AI image models ([details](docs/assets/readme/README.md)).
