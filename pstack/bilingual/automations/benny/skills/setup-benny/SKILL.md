---
name: setup-benny
description: Configure Benny and prepare its triage and repro automations. Use when installing Benny or changing its Slack, tracker, repository, routing, control, model, or budget settings.
# description（中文）：配置 Benny，并准备它的分诊与复现自动化。在安装 Benny 或更改其 Slack、问题跟踪器、仓库、路由、控制、模型或预算设置时使用。
disable-model-invocation: true
---

# 设置 Benny
# Set up Benny

Benny 作为休眠自动化包随 pstack 一起发布。插件清单只暴露 pstack 的常规技能根目录；本文件和两个操作文件都不是斜杠技能。

Benny ships as a dormant automation pack inside pstack. The plugin manifest exposes only pstack's normal skill root; this file and the two operational files are not slash skills.

人类通过让 Cursor 指向包内的 `FOR_AGENTS.md` 进入设置流程。引导流程会把整个包复制到目标仓库，然后直接读取 `.cursor/automations/benny/skills/setup-benny/SKILL.md` 处的本文件。

The human enters setup by pointing Cursor at the pack's `FOR_AGENTS.md`. The bootstrap flow copies the whole pack into the target repository, then reads this file directly at `.cursor/automations/benny/skills/setup-benny/SKILL.md`.

Benny 需要外部配置和两个线上 Cursor 自动化。

Benny needs external configuration and two live Cursor automations.

在用户明确要求之前，不要创建或更新自动化。绝不把密钥值放进插件文件、提示词或已提交的配置中。

Do not create or update an automation until the user explicitly asks. Never put a secret value in plugin files, prompts, or committed configuration.

## 1. 复制包并启用共享的 pstack 技能
## 1. Copy the pack and enable shared pstack skills

在询问 Benny 配置之前、调用内置 `/automate` 技能之前，先完成这一步。

Do this before asking for Benny configuration and before invoking the built-in `/automate` skill.

询问将由哪个仓库运行这些自动化。源包是包含 `FOR_AGENTS.md` 的目录。目标目录是 `<target-repository>/.cursor/automations/benny/`。

Ask which repository will run the automations. The source pack is the directory containing `FOR_AGENTS.md`. The destination is `<target-repository>/.cursor/automations/benny/`.

把整个源包合并到目标目录：

Merge the entire source pack into the destination:

1. 目标目录不存在时，创建它。
   Create the destination when it is absent.
2. 把每个源文件复制到相同的相对路径。
   Copy every source file to the same relative path.
3. 保留目标目录独有的文件。安装或刷新期间绝不删除无关文件。
   Preserve destination-only files. Never delete unrelated files during install or refresh.
4. 把用户自有的配置、功能地图和路由映射表放在目标目录之外。绝不覆盖它们。
   Keep user-owned configuration, feature maps, and routing maps outside the destination. Never overwrite them.
5. 当源包管理的文件已存在且内容不同时，检查 diff 并在不丢弃本地修改的前提下合并。如果归属不明确，停下来并先询问再替换。
   When an existing source-managed file differs, inspect the diff and merge without discarding local edits. If ownership is ambiguous, stop and ask before replacing it.
6. 核实目标目录包含 `FOR_AGENTS.md`、本设置文件、两个操作文件、它们的参考文档以及模板。
   Verify that the destination contains `FOR_AGENTS.md`, this setup file, both operational files, their references, and the templates.

如果本文件已经在从目标目录读取，就把复制视为已完成，并在继续之前运行同样的核实。

If this file is already being read from the target destination, treat the copy as complete and run the same verification before continuing.

把 pstack 添加到目标仓库的 `.cursor/settings.json`。如果该文件或 `.cursor` 目录不存在，就创建它。

Add pstack to the target repository's `.cursor/settings.json`. If the file or `.cursor` directory does not exist, create it.

把下面这项合并进现有的 JSON 或 JSONC：

Merge this entry into the existing JSON or JSONC:

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留每个无关的顶层设置和每一条其他插件条目。如果 `plugins.pstack` 已存在，只修改它的 `enabled` 值。文件使用 JSONC 时，保留注释和有效的 JSONC 语法。编辑后校验该文件。

Preserve every unrelated top-level setting and every other plugin entry. If `plugins.pstack` already exists, change only its `enabled` value. Preserve comments and valid JSONC syntax when the file uses JSONC. Validate the file after editing it.

重新加载目标项目，或以该项目为根目录启动一个全新 agent。核实以下共享 pstack 技能能在项目作用域内解析：

Reload the target project or start a fresh agent rooted there. Verify that these shared pstack skills resolve from project scope:

- 技能 `why`
  `why`
- 技能 `tdd`
  `tdd`
- 技能 `unslop`
  `unslop`
- 技能 `principle-separate-before-serializing-shared-state`
  `principle-separate-before-serializing-shared-state`
- 技能 `principle-minimize-reader-load`
  `principle-minimize-reader-load`
- 技能 `principle-guard-the-context-window`
  `principle-guard-the-context-window`
- 技能 `principle-sequence-verifiable-units`
  `principle-sequence-verifiable-units`
- 技能 `principle-fix-root-causes`
  `principle-fix-root-causes`
- 技能 `principle-prove-it-works`
  `principle-prove-it-works`

不要把当前会话或用户作用域的插件加载的技能算进来。检查必须表明：目标仓库中的全新 agent 是通过项目设置获得 pstack 的。

Do not count a skill loaded from the current session or a user-scoped plugin. The check must show that a fresh agent in the target repository receives pstack through project settings.

如果项目作用域的插件安装不可用，或任何共享依赖无法解析，停下来并解释失败原因。

If project-scoped plugin installation is unavailable or any shared dependency does not resolve, stop and explain the failure.

Benny 的文件直接从 `.cursor/automations/benny/` 读取。不要把这个目录加入插件清单，也不要指望它的 `SKILL.md` 文件出现在斜杠技能列表里。

The Benny files are read directly from `.cursor/automations/benny/`. Do not add that directory to a plugin manifest or expect its `SKILL.md` files to appear in the slash-skill list.

告诉用户：`.cursor/settings.json`、`.cursor/automations/benny/` 以及任何被引用的不含密钥的配置，都必须在任一自动化启用之前提交。除非用户要求，否则不要提交它们。

Tell the user that `.cursor/settings.json`, `.cursor/automations/benny/`, and any referenced secret-free configuration must be committed before either automation is enabled. Do not commit them unless the user asks.

这项检查通过后，线上自动化提示词可以按稳定的仓库相对路径读取已提交的操作文件。它们不得内嵌插件缓存路径，也不得复制文件内容。

Once this check passes, live automation prompts may read the committed operational files by their stable repository-relative paths. They must not embed a plugin cache path or copy the file contents.

## 2. 调整配置
## 2. Adapt the configuration

打开这些复制过来的示例：

Open these copied examples:

- 示例 `../../templates/configuration.example.yaml`
  `../../templates/configuration.example.yaml`
- 示例 `../reproduce-and-fix-issues/references/feature-map.example.md`
  `../reproduce-and-fix-issues/references/feature-map.example.md`

在 `.cursor/automations/benny/` 之外创建用户自有的副本。这些是配置文件，不是包文件。示例位置：

Create user-owned copies outside `.cursor/automations/benny/`. These are configuration files, not pack files. Example locations:

- 项目配置，例如 `.cursor/benny/configuration.yaml`
  Project config, such as `.cursor/benny/configuration.yaml`
- 项目功能地图，例如 `.cursor/benny/feature-map.md`
  Project feature map, such as `.cursor/benny/feature-map.md`
- 项目路由映射表，例如 `.cursor/benny/routing.md`
  Project routing map, such as `.cursor/benny/routing.md`
- 用户配置，例如 `~/.config/benny/configuration.yaml`
  User config, such as `~/.config/benny/configuration.yaml`
- 用户功能地图，例如 `~/.config/benny/feature-map.md`
  User feature map, such as `~/.config/benny/feature-map.md`

为自动化可能复现的每个面向用户的功能填写一个功能地图小节。保持从用户视角出发。不要在功能地图中固化实现细节或当前代码路径。

Fill one feature-map section for every user-facing feature the automation may reproduce. Keep it at the user point of view. Do not freeze implementation details or current code paths in the map.

不要编辑复制过来的示例。刷新包时可以在冲突审阅后更新源包管理的文件，但绝不能碰用户自有的副本。

Do not edit the copied examples. Pack refreshes may update source-managed files after conflict review, but they must never touch the user-owned copies.

当全新的自动化 checkout（工作副本）必须读取这些文件时，优先使用目标仓库中已提交且不含密钥的文件。否则把所需的取值转述进线上提示词。只有在内置 `/automate` 技能确认该文件已提交到自动化运行的仓库后，才引用仓库文件。

Prefer committed, secret-free files in the target repository when a fresh automation checkout must read them. Otherwise paraphrase the required values into the live prompt. Reference a repository file only after the built-in `/automate` skill confirms that the file is committed in the repository where the automation runs.

对已提交的包文件和配置文件使用稳定的仓库相对路径。绝不在线上自动化中引用插件源目录或插件缓存路径。

Use stable repository-relative paths for committed pack and configuration files. Never reference the plugin source directory or a plugin cache path from a live automation.

## 3. 填写必选项
## 3. Fill the required choices

询问或确认：

Ask for or confirm:

- 源 Slack 频道 ID
  Source Slack channel ID
- 可选的操作或状态频道 ID
  Optional operations or status channel ID
- 仓库 URL 与默认分支
  Repository URL and default branch
- 分诊身份或 Slack 用户 ID
  Triage identity or Slack user ID
- 问题跟踪器类型、团队、项目、标签和受理状态
  Issue tracker type, team, project, labels, and intake status
- 问题跟踪器适配器技能或 MCP 操作
  Tracker adapter skill or MCP actions
- 可选的路由映射表路径
  Optional routing map path
- 必需的控制技能名称
  Required control skill name
- 必需的面向用户的功能地图路径
  Required user-facing feature-map path
- 状态 emoji 字符串
  Status emoji strings
- PR URL 格式
  Pull request URL format
- 轮询与投入预算
  Polling and effort budgets
- 用于分诊、复现、代码工作和媒体审查的模型 slug
  Model slug for triage, repro, code work, and media review

只使用用户 Cursor 模型选择器或受支持的模型列表中显示为可用的模型 slug。不要猜测 slug，也不要沿用私有默认值。

Use only model slugs shown as available in the user's Cursor model picker or supported model list. Do not guess a slug and do not carry over a private default.

源频道、分诊身份、仓库、问题跟踪器适配器、控制技能和功能地图必须明确。如果任何必需的值仍然含糊，就让设置失败。

The source channel, triage identity, repository, tracker adapter, control skill, and feature map must be explicit. Fail setup if any required value stays ambiguous.

保存最终自动化名称、描述和提示词垫片（prompt shims）之前，对它们使用 pstack 的 `unslop` 技能。

Use pstack's `unslop` skill on the final automation names, descriptions, and prompt shims before saving them.

## 4. 检查集成能力
## 4. Check integration capabilities

分诊自动化需要：

The triage automation needs:

- 对配置的源 Slack 频道及其线程的读取权限
  Read access to the configured source Slack channel and its threads
- 在该频道内回复线程的权限
  Thread-reply access in that channel
- 报告包含媒体时的附件元数据和文件下载权限
  Attachment metadata and file download access when reports include media
- 通过配置的问题跟踪器适配器进行搜索、读取、创建和更新的权限
  Search, read, create, and update access through the configured issue-tracker adapter

复现自动化需要：

The repro automation needs:

- 对源线程的读取权限
  Read access to the source thread
- 在源频道内回复线程的权限
  Thread-reply access in the source channel
- 在配置的操作频道中可选的发帖和编辑权限
  Optional post and edit access in the configured operations channel
- 仓库读取与历史访问权限
  Repository read and history access
- 能够发起草稿 PR 的 PR 操作
  A pull request action that can open a draft pull request
- 配置好的控制适配器技能
  The configured control-adapter skill

读取和发帖优先使用配置好的 Cursor Slack 操作。可选的 `BENNY_SLACK_BOT_TOKEN` 可以填补窄小缺口，例如编辑一条操作状态消息或下载附件。把该值保存在密钥管理器或环境变量中，不要写进 YAML。

Prefer configured Cursor Slack actions for reads and posts. The optional `BENNY_SLACK_BOT_TOKEN` may fill a narrow gap such as editing one operations status message or downloading an attachment. Store the value in a secret manager or environment, not in YAML.

不要使用未文档化的集成端点。

Do not use undocumented integration endpoints.

## 5. 准备路由映射表
## 5. Prepare the routing map

如果用户需要改路由或提醒负责人：

If the user wants reroutes or owner pings:

1. 把 `../triage-issue-reports/references/routing.example.md` 复制到 `.cursor/automations/benny/` 之外。
   Copy `../triage-issue-reports/references/routing.example.md` outside `.cursor/automations/benny/`.
2. 把每个占位符替换为公开或组织内部的值。
   Replace every placeholder with public or organization-local values.
3. 默认关闭负责人提醒。
   Keep owner pings off by default.
4. 只允许提醒配置的功能负责人或已确认的可能回归作者。
   Allow a ping only for a configured feature owner or a confirmed likely regression author.

如果没有配置路由映射表，分诊可以分类报告，但不得猜测去向或负责人。

If no routing map is configured, triage may classify a report but must not guess a destination or owner.

## 6. 验证控制适配器
## 6. Verify the control adapter

阅读 `../reproduce-and-fix-issues/references/control-adapter.md` 和用户填写完成的功能地图。

Read `../reproduce-and-fix-issues/references/control-adapter.md` and the user's completed feature map.

确认所指定的技能能够：

Confirm that the named skill can:

- 启动目标应用
  Bring up the target app
- 通过真实 UI 走遍每个已映射的功能
  Navigate every mapped feature through the real UI
- 通过声明的适配器操作触发已映射的状态
  Exercise mapped states through declared adapter actions
- 检查状态而不强行制造结果
  Inspect state without forcing the result
- 截取截图
  Capture screenshots
- 开始和停止录制
  Start and stop a recording
- 清理其进程和临时数据
  Clean up its processes and temporary data

如果缺少任何一项能力，就让复现自动化保持禁用。它必须失败关闭，而不是声称完成了一次自己并未执行的复现。

If any capability is missing, leave the repro automation disabled. It must fail closed rather than claim a reproduction it did not perform.

## 7. 准备线上自动化
## 7. Prepare the live automations

询问这是首次创建，还是配置已有的自动化。

Ask whether this is first-time creation or configuration of existing automations.

无论走哪条路径，都从复制后的包中读取 `../../FOR_AGENTS.md`，作为用户意图的主要来源。用它理解两个触发器、工具、指令、结果和共享规则。

Read `../../FOR_AGENTS.md` from the copied pack as the primary user-intent source for either path. Use it to understand the two triggers, tools, instructions, outcomes, and shared rules.

### 首次创建
### First-time creation

一次只创建一个自动化。

Create one automation at a time.

对每个自动化：

For each automation:

1. 阅读对应的复制过来的提示词模板，作为次要的内部源材料。
   Read the matching copied prompt template as secondary internal source material.
2. 把 `FOR_AGENTS.md`、完成的 Benny 配置和模板意图整合成一份完整的自然语言请求。
   Turn `FOR_AGENTS.md`, the finished Benny configuration, and the template intent into a complete natural-language request.
3. 让线上提示词读取并遵循其位于 `.cursor/automations/benny/` 下的确切已提交操作文件。
   Tell the live prompt to read and follow its exact committed operational file under `.cursor/automations/benny/`.
4. 使用稳定的仓库相对路径，而不是插件源路径或缓存路径。不要把操作文件的内容复制进线上提示词。
   Use the stable repository-relative path, not a plugin source or cache path. Do not copy the operational file contents into the live prompt.
5. 读取并遵循内置的 `automate` 技能。
   Read and follow the built-in `automate` skill.
6. 让 `automate` 发现 Slack 频道、仓库和已连接的集成。
   Let `automate` discover Slack channels, the repository, and connected integrations.
7. 让 `automate` 确认复制后的包和任何被引用的配置文件都已提交到自动化将运行的同一个仓库。
   Let `automate` confirm that the copied pack and any referenced configuration files are committed in the same repository where the automation will run.
8. 让 `automate` 展示其草稿表、取得批准、询问就绪情况，并打开 Automations 编辑器。
   Let `automate` show its draft table, obtain approval, ask readiness, and open the Automations editor.
9. 在开始下一个自动化之前，先完成这个自动化的编辑器交接。
   Finish the editor handoff for this automation before starting the next one.

把以下完整的、由配置填入的分诊意图交给 `automate`：

Give `automate` this complete triage intent, filled from configuration:

- 名称为 `benny-triage`。
  Name `benny-triage`.
- 每次运行都读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。
  Read and follow `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md` for every run.
- 对配置的源 Slack 频道中每条新的顶层报告触发。
  Trigger on each new top-level report in the configured source Slack channel.
- 读取触发线程，并且只在其内部回复。
  Read the triggering thread and reply only inside it.
- 使用配置的问题跟踪器集成。
  Use the configured issue-tracker integration.
- 分类、检查证据、追踪原因、去重，并且只为明确的新缺陷创建条目。
  Classify, inspect evidence, trace cause, dedupe, and create only clear new bugs.
- 以一条仅发在线程内的判定结论收尾，带上配置的 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]` 标记以及可选的问题跟踪器 URL。
  End one thread-only verdict with the configured `[benny:bug]`, `[benny:performance]`, or `[benny:other]` marker and optional tracker URL.
- 绝不在源频道发布根消息。
  Never post a source-channel root message.

分诊的编辑器交接完成后，把以下完整的复现与修复意图交给 `automate`：

After the triage editor handoff is complete, give `automate` this complete repro and fix intent:

- 名称为 `benny-reproduce`。
  Name `benny-reproduce`.
- 每次运行都读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。
  Read and follow `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` for every run.
- 对配置的源 Slack 频道中同样这些新的顶层报告触发。
  Trigger on the same new top-level reports in the configured source Slack channel.
- 使用配置的仓库和默认分支。
  Use the configured repository and default branch.
- 读取源线程，并且只在其内部回复。
  Read the source thread and reply only inside it.
- 包含创建 PR 的能力，以及配置好的问题跟踪器、控制适配器和功能地图要求。除非 `automate` 确认同一仓库中存在符合条件的已提交文件，否则转述已映射的用户路径和状态。
  Include pull request creation and the configured tracker, control-adapter, and feature-map requirements. Paraphrase mapped user paths and states unless `automate` confirms an eligible committed file in the same repository.
- 行动之前等待可信的分诊标记。
  Wait for a trusted triage marker before acting.
- 通过已映射的真实 UI 将确切症状复现两次，并采集证据。
  Reproduce the exact symptom twice through the mapped real UI and capture evidence.
- 验证已有的修复，但不在其上另行编写改动。
  Verify an existing fix without authoring over it.
- 只在复现得到确认后尝试可选的有边界修复；当证明和检查都通过时，再发起草稿 PR。
  Attempt an optional bounded fix only after confirmed repro, then open a draft pull request when proof and checks pass.
- 绝不在源频道发布根消息。
  Never post a source-channel root message.

不要重复 `automate` 在 Slack、仓库、集成、完整性、身份验证、草稿审阅、批准、就绪情况或编辑器交接方面的工作。

Do not duplicate `automate`'s Slack, repository, integration, completeness, authentication, draft-review, approval, readiness, or editor-handoff work.

### 已有的自动化
### Existing automations

内置的 `automate` 技能仅用于创建。不要用它搜索、检查或更新已有的自动化。

The built-in `automate` skill is creation-only. Do not use it to search for, inspect, or update existing automations.

先完成配置、路由、控制适配器和功能地图的校验。然后交给用户这份简洁的编辑器检查清单。

Finish configuration, routing, control-adapter, and feature-map validation. Then give the user this concise editor checklist.

对于已有的分诊自动化，更新：

For the existing triage automation, update:

- 名称和描述
  Name and description
- 要求直接读取 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md` 的指令
  Direct instruction to read `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`
- 新的顶层 Slack 报告触发器与源频道
  New top-level Slack report trigger and source channel
- Slack 线程读取与回复能力
  Slack thread read and reply capabilities
- 问题跟踪器集成
  Issue-tracker integration
- 转述后的分诊指令、仅在线程内回复的规则，以及 Benny 判定结论标记
  Paraphrased triage instructions, thread-only rule, and Benny verdict markers

对于已有的复现自动化，更新：

For the existing repro automation, update:

- 名称和描述
  Name and description
- 要求直接读取 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` 的指令
  Direct instruction to read `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`
- 匹配的 Slack 触发器与源频道
  Matching Slack trigger and source channel
- 仓库与默认分支
  Repository and default branch
- Slack 线程读取与回复能力
  Slack thread read and reply capabilities
- PR 操作
  Pull request action
- 问题跟踪器、控制适配器和功能地图要求
  Tracker, control-adapter, and feature-map requirements
- 转述后的标记等待、证据、验证和有边界修复指令
  Paraphrased marker wait, evidence, verification, and bounded-fix instructions

请用户直接在各自的 Automations 编辑器中更新每个已有自动化。不要创建替代项或重复项。

Ask the user to update each existing automation directly in its Automations editor. Do not create replacements or duplicates.

### 创建边界
### Creation boundary

绝不调用直连的自动化后端服务或后端自动化工具。绝不使用携带草稿字段的浏览器 URL。绝不构造或打开 Cursor 协议深链接。对于新自动化，唯一的完成路径是内置 `automate` 技能经过审阅的 Automations 编辑器交接。

Never call a direct automation backend service or backend automation tool. Never use a browser URL that carries draft fields. Never build or open a Cursor protocol deep link. For new automations, the only finish path is the built-in `automate` skill's reviewed Automations editor handoff.

在编辑器保存后线程安全测试通过之前，不要启用任一自动化。

Do not enable either automation until the thread-safety test passes after the editor save.

## 8. 测试线程安全
## 8. Test thread safety

使用测试频道或一条无害的测试报告。

Use a test channel or a harmless test report.

测试之前，确认目标仓库的 `.cursor/settings.json`、`.cursor/automations/benny/` 以及每个被引用的不含密钥的配置文件，都已提交到自动化 checkout 所使用的分支上。确认两条线上提示词都指向各自确切的已提交操作文件。如果任何检查失败，就停下来。告诉用户该自动化暂时还不能启用。

Before testing, confirm that the target repository's `.cursor/settings.json`, `.cursor/automations/benny/`, and every referenced secret-free configuration file are committed on the branch used by the automation checkout. Confirm that both live prompts point at their exact committed operational files. If any check fails, stop. Tell the user that the automation cannot be enabled yet.

核实：

Verify:

1. 分诊保存根 `thread_ts`，并只发布一条判定结论作为回复。
   Triage stores the root `thread_ts` and posts exactly one verdict as a reply.
2. 判定结论包含一个配置的标记。
   The verdict contains one configured marker.
3. 复现只接受来自配置的分诊身份的标记。
   Repro accepts the marker only from the configured triage identity.
4. 复现保持同样不可变的源坐标。
   Repro keeps the same immutable source coordinates.
5. 不出现源频道根消息。
   No source-channel root message appears.
6. 被委派的 worker 无法使用任何 Slack 写入操作。
   A delegated worker cannot use any Slack write action.
7. 坐标缺失、父消息被删除或预检失败时，不产生帖子，也不产生问题跟踪器条目。
   Missing coordinates, a deleted parent, or a failed preflight produces no post and no tracker issue.

只有七项检查全部通过后，才启用正常流量。

Enable normal traffic only after all seven checks pass.
