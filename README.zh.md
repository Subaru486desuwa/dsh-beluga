<div align="center">

<img src="docs/assets/readme/logo.png" width="112" alt="Beluga 标志：蓝色圆角方块上的白鲸">

# 白鲸 Beluga

**DeepSeek Harness 的个人 Chat 插件。**<br>
带上你的 ChatGPT 历史，记忆由你亲自审核；聊天变成任务时，一键交给 Work。

[![License: MIT](https://img.shields.io/badge/license-MIT-4D6BFE.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-%E2%89%A50.2.1--rc.3%20%3C0.3-0B1B3A.svg)](#兼容性)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933.svg?logo=node.js&logoColor=white)](#兼容性)
[![Status](https://img.shields.io/badge/status-pre--release%200.1.0-F5A623.svg)](#路线图)
[![GitHub stars](https://img.shields.io/github/stars/Subaru486desuwa/dsh-beluga?style=flat&color=4D6BFE)](https://github.com/Subaru486desuwa/dsh-beluga/stargazers)

[快速开始](#快速开始) · [功能](#功能) · [隐私](#隐私与数据) · [使用指南](docs/USER_GUIDE.zh.md) · [路线图](#路线图) · [English](README.md)

<img src="docs/assets/readme/hero.webp" width="100%" alt="白鲸在漂浮的聊天、记忆、文档和表格卡片之间游动">

</div>

## 为什么选择 Beluga

DeepSeek Harness 为 **Work** 而生：Agent 会话绑定 workspace、工具和仓库。但多数对话用不到这些。Beluga 以一个可安装插件的形式在 Work 旁增加 **Chat**，自带历史、记忆和设置，不修改 Harness。

- **不需要仓库。** 打开 Chat 直接聊。聊天不会伪装成 Work 会话，Work 也保留自己的会话和工具。
- **历史随你迁移。** 导入 ChatGPT 官方导出，查看每一个分支，在任意对话的原处继续聊。
- **记忆可审计。** 敏感、推断或冲突的记忆等你确认才保存。每条已保存的事实都能纠正、忘记或撤销。
- **默认本地存储。** 聊天、记忆和文件保存在 Harness 目录下的私有 SQLite 数据库里。临时聊天完全不落盘。
- **扩展由你决定。** 办公和 GitHub 是独立的包，只在你同意后安装。模型和上传文件都不能安装它们。

## 功能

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

## 快速开始

> [!NOTE]
> Beluga 0.1.0 是预发布版，尚未发布到 npm 或插件市场，需要从源码构建 tarball。

**环境要求：** DeepSeek Harness 0.2.1-rc.3 或之后的 0.2 版本、Node.js 24.9+、pnpm。

**1. 构建**

```sh
git clone https://github.com/Subaru486desuwa/dsh-beluga.git
cd dsh-beluga
pnpm install --frozen-lockfile
pnpm run build
pnpm run pack
```

**2. 安装到 web profile 并启动**

```sh
dsh plugin --profile web add ./dist/dsh-beluga-0.1.0.tgz
dsh --profile web
```

**3. 开始聊天。** Harness 启动后打开 **Chat**。点输入框旁的按钮选择模型即可开始；侧栏的 **Work** 行随时回到 Work。

**可选扩展。** 需要时再安装，装完重启该 profile：

```sh
dsh plugin --profile web add ./dist/dsh-beluga-office-0.1.0.tgz
dsh plugin --profile web add ./dist/dsh-beluga-github-0.1.0.tgz
```

图片输入、ChatGPT 导入、记忆设置和卸载见[使用指南](docs/USER_GUIDE.zh.md)。

## 包

| 包 | 提供 | 安装 | 说明 |
|---|---|---|---|
| `dsh-beluga` | Chat、记忆、ChatGPT 导入、临时聊天、与 Work 互通 | 必装 | 不依赖任何扩展，也不包含它们的库。 |
| `dsh-beluga-office` | Word、Excel、PowerPoint 的读取、编辑、预览和 PDF 导出 | 可选 | 使用 Harness 自带的 LibreOffice 引擎，不额外下载大文件。 |
| `dsh-beluga-github` | GitHub 拉取请求、议题、Actions 和仓库文件 | 可选 | 令牌只保存在 Harness 凭据库。 |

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

## 隐私与数据

| 问题 | 回答 |
|---|---|
| 聊天存在哪里？ | `$DSH_HOME/personal-chat`：本机上的私有 SQLite 数据库和附件。 |
| 哪些数据会离开本机？ | 发给你所选模型服务的请求，包括模型搜到的过去聊天片段；Harness 配置网页服务时的联网搜索；连接 GitHub 扩展后的 GitHub 调用。各服务适用自己的数据保留政策。 |
| 临时聊天保留什么？ | 不落盘。消息和文件只在内存里，离开即丢弃。 |
| Work 能读我的聊天吗？ | 只有你在 **设置 → 应用 → Work** 打开互通开关后才能。两个开关默认关闭。 |
| 卸载后数据怎么办？ | 数据保留。如需删除，请自行删除 `personal-chat` 目录，详见[使用指南](docs/USER_GUIDE.zh.md#数据与卸载)。 |

仓库中的测试数据全部为合成数据。请勿提交个人导出、数据库或 API key。

## 兼容性

| 组件 | 支持范围 |
|---|---|
| DeepSeek Harness | `>=0.2.1-rc.3 <0.3.0`，未修改版本；已在 0.2.1-rc.3 和 0.2.2-alpha.2 构建上验证 |
| Node.js | 24.9 或更高 |
| Harness profile | **web** profile |

新版本首次启动时会就地升级数据库，升级后旧版本无法读取，升级前请备份 `$DSH_HOME/personal-chat`。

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

可以。Work 的会话、workspace 和工具都不变。在插件配置中设置 `startMode: work`，Harness 启动时就打开 Work 而不是 Chat。
</details>

## 文档

| 文档 | 内容 |
|---|---|
| [使用指南](docs/USER_GUIDE.zh.md) · [User guide](docs/USER_GUIDE.md) | 全部功能、设置、上限与默认值 |
| [贡献指南](CONTRIBUTING.md)（英文） | 开发环境、隔离浏览器验收、发布 |
| [架构决策](docs/adr/)（英文） | 为什么 Beluga 自管 Chat、图片走内联路由、只通过可选工具与 Work 互通 |
| [术语表](GLOSSARY.md) | 聊天、回合、产物、记忆摘要等领域术语 |
| [验收记录](docs/ACCEPTANCE.md)（英文） | 发布候选版的检查项与证据 |

## 参与贡献

欢迎提交 Issue 和 Pull Request。提交前请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)：其中说明了构建、测试、在全新 `DSH_HOME` 中的隔离验收，以及让扩展不进入基础包的规则。

## 许可证

[MIT](LICENSE) © dsh-beluga contributors.

Beluga 是社区插件，与 DeepSeek、OpenAI 无隶属或背书关系；ChatGPT 是 OpenAI 的商标。README 配图由 AI 图像模型生成（[说明](docs/assets/readme/README.md)）。
