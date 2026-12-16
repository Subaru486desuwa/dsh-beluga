<div align="center">

<img src="docs/assets/readme/logo.png" width="112" alt="Beluga 标志：蓝色圆角方块上的白鲸">

# 白鲸 Beluga

**DeepSeek Harness 的个人 Chat 插件。**<br>
带上你的 ChatGPT 历史，记忆由你亲自审核；聊天变成任务时，一键交给 Work。

[![License: MIT](https://img.shields.io/badge/license-MIT-4D6BFE.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-%E2%89%A50.2.1--rc.3%20%3C0.3-0B1B3A.svg)](#安装与卸载)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933.svg?logo=node.js&logoColor=white)](#安装与卸载)
[![Status](https://img.shields.io/badge/status-pre--release%200.1.0-F5A623.svg)](#路线图)
[![GitHub stars](https://img.shields.io/github/stars/Subaru486desuwa/dsh-beluga?style=flat&color=4D6BFE)](https://github.com/Subaru486desuwa/dsh-beluga/stargazers)

**简体中文** · [English](README.md)

[主要功能](#主要功能) | [安装与卸载](#安装与卸载) | [配置说明](#配置说明) | [隐私与数据](#隐私与数据) | [常见问题](#常见问题) | [使用指南](docs/USER_GUIDE.zh.md)

<img src="docs/assets/readme/hero.webp" width="100%" alt="白鲸在漂浮的聊天、记忆、文档和表格卡片之间游动">

</div>

## 为什么选择 Beluga

DeepSeek Harness 为 **Work** 而生：Agent 会话绑定 workspace、工具和仓库。但多数对话用不到这些。Beluga 以一个可安装插件的形式在 Work 旁增加 **Chat**，自带历史、记忆和设置，不修改 Harness。

- **不需要仓库。** 打开 Chat 直接聊。聊天不会伪装成 Work 会话，Work 也保留自己的会话和工具。
- **历史随你迁移。** 导入 ChatGPT 官方导出，查看每一个分支，在任意对话的原处继续聊。
- **记忆可审计。** 敏感、推断或冲突的记忆等你确认才保存。每条已保存的事实都能纠正、忘记或撤销。
- **默认本地存储。** 聊天、记忆和文件保存在 Harness 目录下的私有 SQLite 数据库里。临时聊天完全不落盘。
- **扩展由你决定。** 办公和 GitHub 是独立的包，只在你同意后安装。模型和上传文件都不能安装它们。

---

## 主要功能

<table>
<tr>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-conversations.webp" alt="白鲸面前是一棵分叉的聊天气泡树">

### 可分支的对话

- 流式回复，支持停止、复制、编辑和重新生成；旧分支随时可选。
- 长对话的完整历史始终可见；较早的轮次在后台压缩，之后的回复仍然记得。
- 回复下方列出来源：网页、用到的已保存记忆、过去的聊天和读过的 Work 会话。
- 可上传文本、可提取文字的 PDF，以及经内联路由处理的图片。
</td>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-import.webp" alt="白鲸把对话从压缩包里拉出来，整理成打勾的一摞">

### 带上你的 ChatGPT 历史

- 导入官方 ZIP 或对话 JSON；浏览器只上传其中的对话 JSON，媒体留在本机。
- 保留原始 JSON、角色、时间和完整分支图，任意分支都能查看。
- 重复导入自动跳过，变化的对话保存为新修订，每个批次都能撤销。
- 可在任意导入分支下继续聊；模型拿到的是有大小上限、明确标为不可信的快照。
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-memory.webp" alt="白鲸旁边是带批准和拒绝按钮的审核面板与一把锁">

### 由你掌控的记忆

- 自定义指令、已保存的记忆和记忆摘要，都在 **设置 → 个性化**。
- 只有范围很窄的低风险偏好会自动保存，其余都在提出它的回复下方等你审核。
- 记忆摘要只记录你说出或确认的内容，不把代写的稿件、粘贴的文字或角色扮演当作你的观点。可手动编辑，也可恢复上一版。
- 忘记一条记忆后，Beluga 不会再从旧证据把它学回来。
</td>
<td width="50%" valign="top">
<img src="docs/assets/readme/feature-extensions.webp" alt="白鲸旁边是文档、表格、幻灯片和代码四个扩展方块，其中两个已开启">

### 办公与 GitHub，按需启用

- **办公扩展：** 读取 DOCX、XLSX、PPTX 及旧版 DOC、XLS、PPT；生成和修改 Word，可选修订痕迹；编辑带原生图表、公式自动重算的工作簿；用 8 种版式生成 16:9 演示文稿；在本机预览并导出 PDF。
- **GitHub 扩展：** 通过 GitHub 官方 MCP 服务分拣拉取请求和议题、查看 Actions 日志、评论、建分支、开拉取请求和合并。改动默认等你点 **允许**。
- 办公文件每次修改都生成新版本并保留原件。
</td>
</tr>
</table>

### 更多能力

| 功能 | 说明 |
|---|---|
| **临时聊天** | 消息和文件只在内存里，不进历史，不读写任何记忆，离开即关闭。 |
| **与 Work 互通** | 可选开关：让 Work 查询你的已保存记忆，或让 Chat 读取你勾选的 workspace 中的 Work 会话。两者默认关闭。 |
| **交给 Work** | 把聊天写成任务简述，预填到新 Work 会话的输入框，由你检查后发送。Chat 从不自己发送。 |
| **联网搜索** | Harness 配置了网页服务时，问题需要就自动搜索；也可改为只在你标记的消息中搜索。 |
| **整理** | 置顶、搜索（含已归档）、重命名、归档、删除、导出 Markdown，列表可按日期或按待处理状态排序。 |
| **自动标题** | 根据第一轮对话命名一次；你改过的名字会保留。 |
| **朗读** | 只使用设备上的语音，不把文本发给语音服务。 |

---

## 安装与卸载

> **环境要求：** 未修改的 DeepSeek Harness `>=0.2.1-rc.3 <0.4.0`（已在 0.2.1-rc.3、0.2.2-alpha.2 构建、0.2.2-rc.5 和 0.3.0-rc.2 上验证）、一个 **web** profile、Node.js 24.9+（Harness 0.3 需要 24.22.3+）和 pnpm。

> [!NOTE]
> Beluga 0.1.0 是预发布版，尚未发布到 npm 或插件市场，需要从源码构建 tarball。

Beluga 由三个包组成，扩展按需安装：

| 包 | 提供 | 安装 | 说明 |
|---|---|---|---|
| `dsh-beluga` | Chat、记忆、ChatGPT 导入、临时聊天、与 Work 互通 | 必装 | 不依赖任何扩展，也不包含它们的库。 |
| `dsh-beluga-office` | Word、Excel、PowerPoint 的读取、编辑、预览和 PDF 导出 | 可选 | 使用 Harness 自带的 LibreOffice 引擎，不额外下载大文件。 |
| `dsh-beluga-github` | GitHub 拉取请求、议题、Actions 和仓库文件 | 可选 | 令牌只保存在 Harness 凭据库。 |

### 方式一：交给 Agent 安装（推荐）

把下面整段发给能在本机执行命令的编码 Agent（如 Claude Code 或 Codex）。需要扩展时，先改“扩展”一行。

```text
请帮我安装或更新 Beluga，DeepSeek Harness 的个人 Chat 插件：
https://github.com/Subaru486desuwa/dsh-beluga

Profile：web
扩展：不安装（可改为：办公、GitHub，或两者）

1. 检查环境：dsh --version 在 >=0.2.1-rc.3 <0.4.0 范围内，
   node --version 不低于 24.9（Harness 0.3 需要 24.22.3），pnpm 可用。不满足就停下来告诉我，
   不要自行升级或全局安装任何东西。
2. 把仓库克隆到 ~/dsh-beluga；目录已存在时在其中 git pull。
   然后依次运行 pnpm install --frozen-lockfile、pnpm run build、pnpm run pack。
3. 如果 ${DSH_HOME:-$HOME/.dsh}/personal-chat 已存在，这是一次更新：
   先请我停止 Harness，等我确认后把该目录复制为同级的 personal-chat.bak-<日期>。
   如果你自己就运行在这个 Harness 里，停下来，让我改用手动更新。
4. 用 dsh plugin --profile <Profile> add 安装 dist/ 中的 dsh-beluga-<版本>.tgz
   和“扩展”一行列出的扩展；没列出的扩展不要安装。更新时，profile 中
   已有的 Beluga 扩展也用这次构建的 tarball 重新安装。
5. 用 dsh plugin --profile <Profile> list 确认安装结果。

不要修改 cordis.yml、cordis.patch.yml 或 Harness 的文件，不要用 sudo，
不要重启 Harness。任何一步失败都停下来，把命令和完整输出告诉我。
最后列出安装的包、版本和备份位置，并提醒我重启该 profile；
装了 GitHub 扩展时，再提醒我在 设置 → 应用 中连接账号。
```

Agent 只构建和安装，不改你的配置，也不重启 Harness；装完后按它的提醒重启 profile 即可。

### 方式二：手动安装

#### 第一步：构建

```sh
git clone https://github.com/Subaru486desuwa/dsh-beluga.git
cd dsh-beluga
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
```

三个 tarball 生成在 `dist/`。

#### 第二步：安装并启动

```sh
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
dsh --profile web
```

Harness 启动后打开 **Chat**。点输入框旁的按钮选择模型即可开始；侧栏的 **Work** 行随时回到 Work。

#### 第三步（可选）：安装扩展

需要时再安装，装完重启该 profile：

```sh
dsh plugin --profile web add ./dist/dsh-beluga-office-0.1.0.tgz
dsh plugin --profile web add ./dist/dsh-beluga-github-0.1.0.tgz
```

GitHub 扩展装好后，在 **设置 → 应用** 连接账号。

### 更新

> [!IMPORTANT]
> 新版本首次启动时会就地升级数据库，升级后旧版本无法读取。升级前请先停止该 profile，再备份 `$DSH_HOME/personal-chat`。

把方式一的 prompt 再发给 Agent 即可，它会先请你停止 Harness 并备份数据。手动更新：

```sh
git pull
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
cp -a "${DSH_HOME:-$HOME/.dsh}/personal-chat" "${DSH_HOME:-$HOME/.dsh}/personal-chat.bak-$(date +%Y%m%d)"
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
```

已安装的扩展请用同一次构建的 tarball 一起重新安装，然后重启 profile。回退到旧版本时，先恢复升级前的备份，再安装旧版本的 tarball。

### 卸载

```sh
dsh plugin --profile web remove dsh-beluga-github
dsh plugin --profile web remove dsh-beluga-office
dsh plugin --profile web remove dsh-beluga
```

- 先在 **设置 → 应用** 断开 GitHub 再卸载扩展，令牌才会一并删除。
- 卸载不会删除聊天和记忆。如需彻底清除，请自行删除 `$DSH_HOME/personal-chat` 目录。

---

## 配置说明

日常选项都在 Chat 侧栏底部的 **设置** 里，改动立即保存；启动模式、各项上限和图片路由等部署选项写在 profile 的 patch 文件中，重启该 profile 后生效。

### 设置对话框

| 页面 | 内容 |
|---|---|
| 通用 | 聊天列表排序：按日期，或按待处理状态 |
| 个性化 | 自定义指令、记忆开关、记忆摘要、已保存的记忆和待确认项 |
| 应用 | 网页搜索的自动使用；与 Work 互通的两个开关；安装 GitHub 扩展后的账号连接与改动审批方式 |
| 数据管理 | 导入 ChatGPT 历史；打开、取消归档或删除已归档的聊天 |

### 插件配置

在 `$DSH_HOME/profiles/<profile>/cordis.patch.yml` 中为 `personal-chat` 写 `config`，例如：

```yaml
- id: personal-chat
  config:
    dataDir: !!js dshHomePath('personal-chat')
    startMode: work
    autoTitles: false
```

> [!IMPORTANT]
> patch 里的 `config` 会整体替换默认配置。请始终保留 `dataDir` 这一行，否则插件会因缺少必填项而无法加载。

<details>
<summary><strong>展开查看全部配置项与文件位置</strong></summary>

#### 常规

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `dataDir` | `dshHomePath('personal-chat')` | 数据库和附件所在目录，必填。多个 profile 同时运行时各用一个目录 |
| `startMode` | `chat` | Harness 启动时打开 `chat` 还是 `work` |
| `autoTitles` | `true` | 首次回复后根据第一轮对话自动起标题；你改过的名字不受影响 |

#### 回复与上下文

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `maxContextBytes` | 512 KiB | 一次模型请求可携带的字节数；上下文窗口更小的模型会更少，超出时压缩最早的轮次 |
| `maxToolSteps` | `48` | 一次回复中带工具调用的模型步数；用完后模型不再调用工具，直接回答 |
| `maxOutputTokens` | `8192` | 标题、历史压缩、记忆摘要和交给 Work 的简述等后台任务单次可用的输出 token（含思考）；回复本身受路由自身的输出上限约束 |
| `maxSnapshotBytes` | `24000` | 在导入分支下续聊、或把已保存记忆交给模型时的快照字节数 |

#### 附件

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `maxAttachmentBytes` | 16 MiB | 单个附件的大小 |
| `maxAttachmentTextBytes` | `24000` | 一次读取文件或一个工具结果交给模型的文本字节数 |
| `maxPdfPages` | `500` | PDF 页数；超出时需拆分文档 |

#### 记忆

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `maxProfileBytes` | `24000` | 自定义指令（关于你、回复偏好）合计字节数 |
| `maxMemoryEntries` | `1000` | 已保存记忆、待确认项各自的条数 |
| `maxSummaryBytes` | `16000` | 记忆摘要的字节数 |

#### ChatGPT 导入

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `maxUploadBytes` | 64 MiB | 上传大小（ZIP 按去掉媒体后计算） |
| `maxArchiveBytes` | 256 MiB | 解压后的对话 JSON 大小 |
| `maxStoredArchiveBytes` | 512 MiB | 已存原始档案的总大小 |
| `maxConversations` | `10000` | 一次导入的对话数 |
| `maxNodes` | `500000` | 一次导入的消息节点总数 |
| `maxZipEntries` | `100000` | ZIP 内的文件条目数 |
| `previewTtlMs` | 15 分钟 | 导入预览的有效期 |

#### 临时聊天与 Work 互通

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `temporaryIdleMs` | 60 秒 | 断线后无人查看的临时聊天保留多久 |
| `maxWorkBytes` | `24000` | 一次查询个人记忆或 Work 记录的结果字节数 |
| `maxWorkSessions` | `50` | 一次 Work 记录搜索读取的最近会话数 |

#### 图片

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `inlineProvider` | 未设置 | 接受内联图片的 OpenAI-compatible 路由，写法见[使用指南](docs/USER_GUIDE.zh.md#可选内联图片模型) |

#### GitHub 扩展（`personal-chat-github`）

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `url` | `https://api.githubcopilot.com/mcp/` | GitHub MCP 服务地址（Streamable HTTP） |
| `toolsets` | `default`、`actions` | 启用的工具集：默认工具集和 Actions |
| `timeoutMs` | 60 秒 | 单次 GitHub 请求的超时 |

#### 文件位置

| 路径 | 说明 |
|---|---|
| `$DSH_HOME` | Harness 主目录，默认 `~/.dsh` |
| `$DSH_HOME/personal-chat/` | 私有 SQLite 数据库和附件 |
| `$DSH_HOME/profiles/<profile>/cordis.patch.yml` | 该 profile 的用户 patch，插件配置写在这里 |

</details>

---

## 隐私与数据

| 问题 | 回答 |
|---|---|
| 聊天存在哪里？ | `$DSH_HOME/personal-chat`：本机上的私有 SQLite 数据库和附件。 |
| 哪些数据会离开本机？ | 发给你所选模型服务的请求，包括模型搜到的过去聊天片段；Harness 配置网页服务时的联网搜索；连接 GitHub 扩展后的 GitHub 调用。各服务适用自己的数据保留政策。 |
| 临时聊天保留什么？ | 不落盘。消息和文件只在内存里，离开即丢弃。 |
| Work 能读我的聊天吗？ | 只有你在 **设置 → 应用 → Work** 打开互通开关后才能。两个开关默认关闭。 |

仓库中的测试数据全部为合成数据。请勿提交个人导出、数据库或 API key。

---

## 工作原理

```mermaid
flowchart LR
  subgraph Browser["Harness Web 客户端"]
    UI["Beluga Chat 界面<br/>侧栏、设置"]
  end
  subgraph Host["Harness 宿主"]
    Turns["Beluga 回合循环"]
    Mem["记忆与导入"]
    DB[("私有 SQLite 存储<br/>$DSH_HOME/personal-chat")]
    Route["Harness 模型路由"]
    Office["dsh-beluga-office<br/>（可选）"]
    GH["dsh-beluga-github<br/>（可选）"]
    Work["Work 会话"]
  end
  Provider["你的模型服务"]
  UI <-->|"插件传输"| Turns
  Turns --> Mem --> DB
  Turns --> Route --> Provider
  Turns -.-> Office
  Turns -.-> GH
  Turns -.->|"可选互通"| Work
```

Beluga 自己管理 Chat 的生命周期（历史、分支、附件、记忆和临时聊天），复用 Harness 公开的模型路由、插件传输和应用外壳（[ADR 0001](docs/adr/0001-plugin-owned-chat.md)）。它只增加自己的配置项，不替换官方插件，也不修改 Harness 的文件。

---

## 路线图

- [x] 支持分支、来源、长对话压缩和自动标题的聊天
- [x] 支持修订与撤销的 ChatGPT 历史导入
- [x] 需审核的记忆、记忆摘要和临时聊天
- [x] 可选的 Work 互通与交给 Work
- [x] 办公与 GitHub 扩展
- [ ] 发布 npm 包并上架插件市场
- [ ] Projects：聊天归组，带独立的文件、指令和记忆范围
- [ ] 回复风格与语气个性化
- [ ] 修改已有 PowerPoint 演示文稿
- [ ] Canvas、文件库、深度研究和定时任务

完整的对照与排期见 [docs/CHATGPT_PARITY.zh.md](docs/CHATGPT_PARITY.zh.md)。

---

## 常见问题

<details>
<summary><b>需要 ChatGPT 订阅吗？</b></summary>

不需要。导入读取的是你从 ChatGPT 下载的官方导出文件。回复来自 Harness 中配置的模型，图片输入经内联路由使用提供商 API。
</details>

<details>
<summary><b>模型能自己安装办公或 GitHub 扩展吗？</b></summary>

不能。扩展是独立的包，只能由你用 `dsh plugin add` 安装，模型和上传文件都无法触发。
</details>

<details>
<summary><b>怎样让 Beluga 忘掉某件事？</b></summary>

在 **设置 → 个性化** 里忘记这条记忆；如果也不想让模型再从原聊天里搜到它，请删除那段聊天。归档只是把聊天从列表里隐藏。
</details>

<details>
<summary><b>还能像以前一样用 Work 吗？</b></summary>

可以。Work 的会话、workspace 和工具都不变。把[插件配置](#插件配置)中的 `startMode` 设为 `work`，Harness 启动时就打开 Work 而不是 Chat。
</details>

---

## 文档

| 文档 | 内容 |
|---|---|
| [使用指南](docs/USER_GUIDE.zh.md) · [User guide](docs/USER_GUIDE.md) | 全部功能、设置、上限与默认值 |
| [贡献指南](CONTRIBUTING.md)（英文） | 开发环境、隔离浏览器验收、发布 |
| [架构决策](docs/adr/)（英文） | 为什么 Beluga 自管 Chat、图片走内联路由、只通过可选工具与 Work 互通 |
| [术语表](GLOSSARY.md) | 聊天、回合、产物、记忆摘要等领域术语 |
| [验收记录](docs/ACCEPTANCE.md)（英文） | 发布候选版的检查项与证据 |

---

## 协议与链接

- **开源协议：** [MIT](LICENSE) © dsh-beluga contributors。
- **问题反馈：** [GitHub Issues](https://github.com/Subaru486desuwa/dsh-beluga/issues)。请注明 Harness 版本、Beluga 版本和操作系统；不要附上个人导出、数据库或 API key。
- **参与贡献：** 欢迎提交 Pull Request。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，其中说明了构建、测试、在全新 `DSH_HOME` 中的隔离验收，以及让扩展不进入基础包的规则。
- **声明：** Beluga 是社区插件，与 DeepSeek、OpenAI 无隶属或背书关系；ChatGPT 是 OpenAI 的商标。README 配图由 AI 图像模型生成（[说明](docs/assets/readme/README.md)）。
