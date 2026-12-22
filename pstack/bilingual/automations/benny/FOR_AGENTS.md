# benny 自动化意图
# benny automation intent

## 我想自动化的内容
## what i want to automate

我想要两个 Cursor 自动化，在同一个 Slack 问题频道里协同工作。

i want two cursor automations that work together in one slack issue channel.

### 自动化 1：分诊问题报告
### automation 1: triage issue reports

- 触发：当有人在我配置的源 Slack 频道中发布新的顶层报告时，我希望这个自动化从该报告启动，并保留其原始线程坐标。
  trigger: when someone posts a new top-level report in my configured source slack channel, i want this automation to start on that report and keep its original thread coordinates.
- 行为：我希望它读取线程和附件，把报告分类为缺陷或性能问题、功能请求、疑问或反馈，或改路由，并在路由之前追踪可能所属的层级。
  behavior: i want it to read the thread and attachments, classify the report as a bug or performance issue, feature request, question or feedback, or reroute, and trace the likely owning layer before routing.
- 问题跟踪器：我希望它在我配置的问题跟踪器中搜索重复项，更新确信是重复项的条目，并且只为明确是真正全新的缺陷创建工单。
  tracker: i want it to search my configured tracker for duplicates, update a confident duplicate, and create a ticket only for a clear net-new bug.
- 工具：我希望拥有 Slack 线程的读取与回复权限、我配置的问题跟踪器集成，以及可选的路由映射表。
  tools: i want slack thread read and reply access, my configured tracker integration, and my optional routing map.
- 结果：我希望在源线程中恰好回复一条消息，给出简短的判定结论以及 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]`。缺陷或性能标记可以附带问题跟踪器 URL。
  outcome: i want exactly one reply in the source thread with a short verdict and `[benny:bug]`, `[benny:performance]`, or `[benny:other]`. a bug or performance marker may include the tracker url.
- 边界：我绝不希望这个自动化在源频道发布根消息。
  boundary: i never want this automation to post a root message in the source channel.

### 自动化 2：复现并修复已确认的缺陷
### automation 2: reproduce and fix confirmed bugs

- 触发：我希望这个自动化从同一个新的顶层报告启动，或从设置期间选定的另一种受支持的触发器启动，然后在原线程中等待可信的分诊标记。
  trigger: i want this automation to start from the same new top-level report, or another supported trigger chosen during setup, then wait for the trusted triage marker in the original thread.
- 闸门：当已经有人明确负责修复时，我希望它停下来。如果已有的 PR 或已合并的提交可能修复该报告，我希望进行验证，而不是提交一个竞争性的改动。
  gates: i want it to stop when someone clearly owns the fix. if an existing pull request or merged commit may fix the report, i want verification instead of a competing change.
- 行为：我希望它使用我配置的控制适配器和功能地图，通过真实 UI 将确切症状复现两次，并采集截图、视频以及只读的状态交叉核对。
  behavior: i want it to use my configured control adapter and feature map, reproduce the exact symptom twice through the real ui, and capture screenshots, video, and a read-only state cross-check.
- 修复：我希望它验证已有的 PR，而不在它们之上另行编写改动。在复现得到确认后，它可以尝试一次有边界的根因修复；当测试成本低时使用 tdd；对影响范围做冒烟验证；并且只在修复前后的证明都通过时才发起草稿 PR。
  fix: i want it to verify existing pull requests without authoring over them. after a confirmed repro, it may attempt one bounded root-cause fix, use tdd when the test is cheap, smoke the blast radius, and open a draft pull request only when before-and-after proof passes.
- 工具：我希望拥有 Slack 线程的读取与回复权限、仓库与历史访问权限、创建草稿 PR 的能力、我配置的问题跟踪器，以及我的控制适配器。
  tools: i want slack thread read and reply access, repository and history access, draft pull request creation, my configured tracker, and my control adapter.
- 结果：我希望在源线程或可选的操作线程中给出证据和经过验证的结果，外加可选的草稿 PR。更新应当简洁。
  outcome: i want evidence and a verified result in the source or optional operations threads, plus an optional draft pull request. updates should be concise.
- 边界：我绝不希望这个自动化在源频道发布根消息。
  boundary: i never want this automation to post a root message in the source channel.

### 共享规则
### shared rules

- 我希望源频道和根线程坐标在整个运行期间保持不变。
  i want the source channel and root thread coordinates to stay immutable for the whole run.
- 我把工具机器人和调试机器人视为证据来源，而不是委派对象或修复所有者。
  i treat utility and debug bots as evidence, not delegation or fix ownership.
- 我允许子代理协助，但它们不能向 Slack 发帖，也不能接收 Slack 凭据。
  i allow subagents to help, but they cannot post to slack or receive slack credentials.
- 我希望整个包提交到目标仓库的 `.cursor/automations/benny/`。其中的 `SKILL.md` 文件是直接的自动化指令，不是已注册的插件技能。
  i want this entire pack committed at `.cursor/automations/benny/` in the target repository. its `SKILL.md` files are direct automation instructions, not registered plugin skills.
- 我希望仅通过目标仓库中已提交的 `.cursor/settings.json` 启用 pstack，用于 `why`、`tdd`、`unslop` 和所需的原则技能等共享依赖。
  i want pstack enabled through the target repository's committed `.cursor/settings.json` only for shared dependencies such as `why`, `tdd`, `unslop`, and the required principle skills.
- 我希望每个线上自动化提示词直接读取其已提交的操作文件。我不想要插件缓存路径、复制出来的片段，或斜杠技能发现。
  i want each live automation prompt to read its committed operational file directly. i do not want plugin cache paths, copied excerpts, or slash-skill discovery.
- 我把用户自有的配置、功能地图、路由映射表和密钥放在 `.cursor/automations/benny/` 之外，这样刷新包时不会覆盖它们。
  i keep user-owned configuration, feature maps, routing maps, and secrets outside `.cursor/automations/benny/` so pack refreshes cannot overwrite them.
- 当频道坐标、问题跟踪器访问、控制适配器或功能地图缺失或不确定时，我希望两个自动化都按失败关闭（fail closed）处理。
  i want both automations to fail closed when channel coordinates, tracker access, the control adapter, or the feature map are missing or uncertain.
- 我只想要草稿 PR。不要合并或部署。
  i want draft pull requests only. do not merge or deploy.

### 我的配置
### my configuration

- 源 Slack 频道：`<channel>`
  source slack channel: `<channel>`
- 可选的操作频道：`<channel or none>`
  optional operations channel: `<channel or none>`
- 仓库与默认分支：`<repo>`、`<branch>`
  repository and default branch: `<repo>`, `<branch>`
- 问题跟踪器：`<type, team, project, labels, intake status>`
  tracker: `<type, team, project, labels, intake status>`
- 路由映射表：`<path or none>`
  routing map: `<path or none>`
- 分诊身份：`<slack identity>`
  triage identity: `<slack identity>`
- 控制技能：`<configured skill or adapter>`
  control skill: `<configured skill or adapter>`
- 功能地图：`<committed same-repo path outside the copied pack, or behavior to paraphrase>`
  feature map: `<committed same-repo path outside the copied pack, or behavior to paraphrase>`
- 模型：`<triage, reproduce, code, media review>`
  models: `<triage, reproduce, code, media review>`
- 状态 emoji 字符串：`<seen, reproducing, reproduced, blocked, fixing, failed, pull request opened>`
  status emoji strings: `<seen, reproducing, reproduced, blocked, fixing, failed, pull request opened>`
- 预算：`<polling, verdict wait, follow-up, repro, rejection, fix>`
  budgets: `<polling, verdict wait, follow-up, repro, rejection, fix>`
- 可选的机器人令牌能力：`<none, file download, or editable operations status>`
  optional bot token capability: `<none, file download, or editable operations status>`

从 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md) 开始。把它们复制到这个包之外并填写，例如放到 `.cursor/benny/` 下。把密钥值保存在密钥管理器或环境变量中。

start from [`configuration.example.yaml`](./templates/configuration.example.yaml) and [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md). copy and fill them outside this pack, for example under `.cursor/benny/`. keep secret values in a secret manager or environment.

## 给 agent 的说明
## for the agent

人类通过让 Cursor 指向本文件来进入设置流程。不要寻找或调用被发现到的 benny 斜杠技能。

the human enters setup by pointing cursor at this file. do not look for or invoke a discovered benny slash skill.

1. 询问将由哪个仓库运行这些自动化。
   ask which repository will run the automations.
2. 把包含本 `FOR_AGENTS.md` 的目录视为源包。
   treat the directory containing this `FOR_AGENTS.md` as the source pack.
3. 将整个源包合并到 `<target-repository>/.cursor/automations/benny/`。
   merge the entire source pack into `<target-repository>/.cursor/automations/benny/`.
4. 保留目标目录中独有的每个文件。绝不删除无关文件，也不覆盖用户自有的配置、功能地图或路由映射表。
   preserve every destination-only file. never delete unrelated files or overwrite user-owned configuration, feature maps, or routing maps.
5. 当源包管理的路径上已存在不同的目标文件时，审阅 diff 并在不丢弃本地修改的前提下合并。如果归属不明确，停下来并先询问再替换。
   when an existing destination file at a source-managed path differs, review the diff and merge without discarding local edits. if ownership is ambiguous, stop and ask before replacing it.
6. 核实复制后的 `FOR_AGENTS.md` 和 `skills/setup-benny/SKILL.md` 存在于目标仓库中。
   verify that the copied `FOR_AGENTS.md` and `skills/setup-benny/SKILL.md` exist in the target repository.
7. 直接从目标仓库读取并遵循 `.cursor/automations/benny/skills/setup-benny/SKILL.md`。
   read and follow `.cursor/automations/benny/skills/setup-benny/SKILL.md` directly from the target repository.

我希望你把下面这项合并进目标仓库的 `.cursor/settings.json`：

i want you to merge this entry into the target repository's `.cursor/settings.json`:

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留每个无关的设置和插件。如果现有文件使用 JSONC，保留注释和有效的 JSONC 语法。

preserve every unrelated setting and plugin. preserve comments and valid jsonc syntax when the existing file uses jsonc.

我希望由从目标仓库启动的全新 agent 进行验证。确认 pstack 的 `why`、`tdd`、`unslop` 以及 benny 使用的原则技能都能在项目作用域内解析。不要把当前会话加载的技能或用户级安装算进来。

i want verification from a fresh agent rooted in the target repository. confirm that pstack's `why`, `tdd`, `unslop`, and the principle skills used by benny resolve in project scope. do not count skills loaded from the current session or a user-scoped install.

如果项目作用域的插件不可用，或任何共享依赖无法解析，停下来并解释失败原因。不要把 `.cursor/automations/benny/skills/` 加入插件清单，也不要指望其中的文件出现在斜杠技能列表里。

if project-scoped plugins are unavailable or any shared dependency does not resolve, stop and explain what failed. do not add `.cursor/automations/benny/skills/` to a plugin manifest or expect its files to appear in the slash-skill list.

告诉我：`.cursor/settings.json`、`.cursor/automations/benny/` 以及任何被引用的不含密钥的配置，都必须在任一自动化启用之前提交。在我明确要求之前，不要创建或更新自动化。

tell me that `.cursor/settings.json`, `.cursor/automations/benny/`, and any referenced secret-free configuration must be committed before either automation is enabled. do not create or update an automation until i explicitly ask.

首次创建时，使用内置的 `/automate` 一次用于分诊，一次用于复现与修复。在开始第二个自动化之前，先完成第一个自动化的草稿审阅、批准、就绪检查和 Automations 编辑器交接。

for first-time creation, use built-in `/automate` once for triage and once for repro and fix. complete the draft review, approval, readiness check, and Automations editor handoff for the first automation before starting the second.

把这份意图和完成的配置转述进每份草稿。分诊提示词必须读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。复现提示词必须读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。只有在 `/automate` 确认这些仓库相对路径已提交到自动化将要运行的仓库后，才能使用它们。

paraphrase this intent and the finished configuration into each draft. the triage prompt must read and follow `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`. the repro prompt must read and follow `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`. use these repo-relative paths only after `/automate` confirms they are committed in the repository where the automation will run.

对于已有的自动化，不要使用 `/automate` 来检查或更新它们。先校验配置，然后使用复制后的设置文件中的简明字段清单，以便我直接在各自的编辑器中修改每个自动化。不要创建重复项。

for existing automations, do not use `/automate` to inspect or update them. validate the configuration, then use the concise field checklist in the copied setup file so i can edit each automation directly in its editor. do not create duplicates.
