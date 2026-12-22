---
name: automate-me
description: "Use for \"automate me\", \"create/update/refresh my -mode skill\", \"turn/capture my preferences or working style into a skill\", or wanting agents to follow how the user works. Drafts or revises a personal -mode skill via create-skill + unslop, optionally pulling fresh evidence from recent transcripts."
# description（中文）：用于“automate me”、“create/update/refresh my -mode skill”、“把我的偏好或工作风格转成/沉淀为技能”，或希望 agent 按用户的工作方式行事时。通过 create-skill + unslop 起草或修订个人 -mode 技能，可选地从近期转录本中提取新证据。
disable-model-invocation: true
---

# 把我自动化
# Automate me

一条引导式流程，把用户的工作习惯转化为 agent 会遵循的技能。产出是一个为用户量身定制的 `-mode` 技能（例如 `jay-mode`、`priya-mode`）。

A guided flow for turning the user's working conventions into a skill agents will follow. The output is one `-mode` skill tailored to them (e.g. `jay-mode`, `priya-mode`).

本技能编排另外三者：一次内联的挖掘扫描（见第 1 步）、Cursor 内置的 `create-skill`（编写），以及 **unslop** 技能（行文纪律）。它把它们按顺序串起来，并不替代它们。

This skill orchestrates three others: an inline mining pass (see step 1), Cursor's built-in `create-skill` (authoring), and the **unslop** skill (prose discipline). It sequences them. It doesn't replace them.

## 流程
## Flow

### 0. 检查是否已有技能
### 0. Check for an existing skill

递归查找匹配用户 handle（用户名标识）的 `.cursor/skills/**/*-mode/SKILL.md` 和 `~/.cursor/skills/*-mode/SKILL.md`。`-mode` 技能可以放在个人分类目录（`.cursor/skills/<handle>/`）里，不只在顶层。如果找到了，用 `AskQuestion` 确认意图（除非用户已经说了“update my skill”或类似的话）：

Look recursively for `.cursor/skills/**/*-mode/SKILL.md` and `~/.cursor/skills/*-mode/SKILL.md` matching the user's handle. Mode skills can live in a personal category directory (`.cursor/skills/<handle>/`), not only at the top level. If one exists, confirm intent with `AskQuestion` (unless they already said "update my skill" or similar):

- 更新现有技能（重复运行时的默认选项）
  Update the existing skill (default for repeat runs)
- 从零新建（少见；动手前先问清原因）
  Start fresh (rare, ask why before doing it)

更新模式会改变后续流程：

Update mode changes the rest of the flow:

- 第 1 步只挖掘技能上次编辑之后的历史（`git log -1 --format=%cI <path>`）。
  Step 1 mines only history since the skill was last edited (`git log -1 --format=%cI <path>`).
- 第 2 步询问有哪些变化或缺失，而不是从零开始要收集什么。
  Step 2 asks what's changed or missing, not what to capture from zero.
- 第 4 步原地编辑现有文件。保留用户没有否定的章节。依据新证据修订已有章节。只为真正新增的规则添加新章节。
  Step 4 edits the existing file in place. Preserve sections the user hasn't contradicted. Revise ones with new evidence. Add new sections only for genuinely new rules.

### 1. 挖掘用户历史
### 1. Mine their history

在并行展开之前，先定位当前工作区的转录本。系统提示会写明工作区的 `agent-transcripts/` 目录。只使用那个路径。不要跨 `~/.cursor/projects/*/` 做通配搜索。那会越过工作区边界，读到无关项目的私密对话。

Locate the active workspace's transcripts before fanning out. The system prompt names the workspace's `agent-transcripts/` directory. Use only that path. Don't glob across `~/.cursor/projects/*/`. That crosses workspace boundaries and reads private chats from unrelated projects.

在该范围内审视近期的 agent 对话，寻找反复出现的模式。按历史片段并行运行多个子代理（例如最近 2–4 周，切成 3 个片段，让每个片段都有足够素材）。按照 **poteto-mode** 技能的 Subagents 一节，为每个子代理的任务选择推理等级。每个负责挖掘片段的子代理读取父代理提供的、限定在工作区范围内的路径下的转录本，寻找下面的信号，并返回一份简短的结构化列表，列出它看到的模式及证据指向。默认值得寻找的信号：

Survey recent agent conversations within that scope for recurring patterns. Run multiple parallel subagents across slices of history (e.g. last 2-4 weeks, split into 3 slices so each has enough material). Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill. Each slice mining subagent reads transcripts from the workspace-scoped path the parent provides, looks for the signals below, and returns a short structured list of patterns it saw with evidence pointers. Default signals worth hunting:

- 回复偏好（长度、语气、格式、“讲简单点”式的纠正）
  Response preferences (length, tone, format, "dumb it down" corrections)
- 委派习惯（子代理、模型、专用工作流、并行度）
  Delegation habits (subagents, models, specialized workflows, parallelism)
- 验证姿态（“完成”意味着什么、单元测试还是实时复现、评审者）
  Verification posture (what "done" means, unit tests vs live repro, reviewers)
- 代码与行文纪律（风格、引用的原则、lint/格式化工具）
  Code and prose discipline (style, principles cited, lint/format tools)
- 流程惯例（worktree、提交、PR、评审/合并工具）
  Process conventions (worktrees, commits, PRs, review/merge tooling)
- 元偏好（任务中途修技能、提议新技能）
  Meta preferences (fixing skills mid-task, proposing new ones)

在提升某个信号之前，先跨片段交叉核对。在 2 个及以上片段中出现的模式是高置信度的。孤立信号很弱，通常会被丢弃。

Cross-check across slices before elevating a signal. Patterns seen in 2+ slices are high-confidence. Lone signals are weak and usually get dropped.

### 2. 直接询问用户
### 2. Ask the user directly

挖掘会漏掉尚未出现的意图。使用 `AskQuestion` 工具（结构化多选），而不是让用户从零开始打字。

Mining misses intent that hasn't come up yet. Use the `AskQuestion` tool (structured multi-choice) rather than asking the user to type from scratch.

形态：一到两个问题，每个问题 4–6 个选项，分类问题设置 `allow_multiple: true`。先问宽泛的（“哪些方面最重要？”），再针对选中的方面用具体选项追问。结构化轮次结束后，用一个自由形式的对话问题兜住选项遗漏的内容。

Shape: one or two questions with 4-6 options each, `allow_multiple: true` for category questions. Start broad ("Which areas matter most?"), then follow up on selected areas with specific options. After the structured rounds, one free-form chat question catches anything the options missed.

不要一口气抛出 20 个问题。

Don't dump 20 questions.

### 3. 聚类发现
### 3. Cluster findings

把合并后的信号分组为若干章节。常见章节如下（只用适用的）：

Group the combined signals into sections. Common ones (use only what applies):

- **回复风格**：长度、语气、格式。
  **Response style**: length, tone, format.
- **自主性**：不询问就做多少、MCP 工具的使用。
  **Autonomy**: how much to do without asking, MCP tool use.
- **先理解**：界定或调查改动时该用哪些技能。
  **Understand first**: which skills to reach for when scoping or investigating a change.
- **子代理**：默认用法、并行度、模型与任务的匹配、专用工作流。
  **Subagents**: default, parallelism, model-to-task, specialized workflows.
- **行文 / 代码纪律**：原则、lint 工具、风格指南。
  **Prose / code discipline**: principles, lint tools, style guides.
- **评审与验证**：复现姿态、验证技能、实时测试工具。
  **Review and verify**: repro posture, verification skills, live-testing tools.
- **流程**：git worktree、提交、PR、评审/合并工具。
  **Process**: git worktrees, commits, PRs, review/merge tooling.
- **技能**：编写技能的习惯、先修技能、提议新技能。
  **Skills**: skill-authoring habits, fix-the-skill-first, proposing new skills.

**poteto-mode** 技能展示了这种形态。去读它以把握颗粒度。不要照抄它的内容。用户的规则和 poteto-mode 的并不相同。

The **poteto-mode** skill shows the shape. Read it for granularity. Don't copy its content. The user's rules are not the same as poteto-mode's.

### 4. 起草技能
### 4. Draft the skill

使用 Cursor 内置的 `create-skill` 技能来编写该技能。放置位置：

Use Cursor's built-in `create-skill` skill to author the skill. Placement:

- 路径：保留现有 `-mode` 技能所在的分类。新建模式时，如果仓库已为该 handle 建立了个人分类，就用 `.cursor/skills/<handle>/<handle>-mode/SKILL.md`；否则默认用项目内的 `.cursor/skills/<handle>-mode/SKILL.md`（如果用户偏好个人技能，则用 `~/.cursor/skills/<handle>-mode/`）。
  Path: preserve an existing mode skill's category. For a new mode, use `.cursor/skills/<handle>/<handle>-mode/SKILL.md` when the repo has an established personal category for that handle. Otherwise default to `.cursor/skills/<handle>-mode/SKILL.md` in the project (or `~/.cursor/skills/<handle>-mode/` if the user prefers a personal skill).
- Handle：用户的名字（first name）或其选定的标识符。
  Handle: the user's first name or chosen identifier.
- Frontmatter 的 `description`：以用户的名字 + `/<handle>-mode` + “按他/她的风格工作”为触发条件，不要用“写代码”“评审 PR”这类泛化关键词。
  Frontmatter `description`: trigger on their name + `/<handle>-mode` + "work in their style", not on generic keywords like "write code" or "review PR".
- Frontmatter 格式：遵循 `create-skill` 的 YAML 规则。让 `description` 保持为单个 YAML 标量。当标点或换行需要时，给它加引号，或使用带缩进续行的 `description: >-`。
  Frontmatter formatting: follow `create-skill`'s YAML rules. Keep `description` as one YAML scalar. Quote it or use `description: >-` with indented continuation lines when punctuation or wrapping requires it.
- Frontmatter 默认设置 `disable-model-invocation: true`。只有当用户明确希望其模式在每一轮都生效时，才选择不加。
  Frontmatter `disable-model-invocation: true` by default. Opt out only if the user explicitly wants their mode to apply on every turn.

### 5. 反复打磨行文
### 5. Iterate on prose

对每一行都应用 **unslop** 技能和 `create-skill` 的写作指南。

Apply the **unslop** skill and `create-skill`'s writing guidelines to every line.

把草稿给用户看并听取反馈。预期要迭代多轮。大刀阔斧地删。`-mode` 技能不是操作手册。

Show the draft to the user and take feedback. Expect multiple iterations. Cut ruthlessly. A mode skill is not a manual.

### 6. 落地
### 6. Land it

在基于 main 的 worktree 中工作。提交并打开 PR。不要直接推到 main。

Work in a worktree off main. Commit and open a PR. Don't push to main directly.

## 护栏
## Guardrails

- **不要过拟合到单次对话。** 只说过一次、另一次又被推翻的偏好是噪声。要有多次出现才把它写进规则。
  **Don't overfit to one conversation.** A preference stated once and contradicted another time is noise. Require multiple instances before codifying it.
- **不要玩聪明。** 复述其他技能的内容、发明比喻、为 agent 读者写“诗意”文字，都只有成本没有收益。保持可操作。
  **Don't be clever.** Restating other skills' contents, inventing metaphors, or writing "poetic" prose for an agent reader is cost without benefit. Keep it operational.
- **引用，不要内联。** 用户依赖的其他技能应以路径引用的形式出现，而不是粘贴摘录。用户在其他地方维护的原则文档同理。
  **Reference, don't inline.** Other skills the user relies on should appear as path references, not pasted excerpts. Same for any principle docs they maintain elsewhere.
- **章节保持精简。** 只有当用户在某方面有具体且非默认的规则时，才添加该章节。“清晰沟通”不算一个章节。“段落要短。比较选项时用表格。只有条目真正并列时才用项目符号。”才算。
  **Keep sections minimal.** Only add a section if the user has a specific, non-default rule there. "Communicate clearly" is not a section. "Short paragraphs. Tables when comparing options. Bullets only when items are genuinely parallel." is.
- **称谓保持通用。** 祈使句里用“用户”或“人类”，不要用作者的名字。
  **Name conventions generic.** Use "the user" or "the human" in imperatives, not the author's first name.
- **不要强求对称。** 如果用户没有值得写下的流程规则，就完全跳过“流程”章节。
  **Don't force symmetry.** If a user has no process rules worth writing down, skip the Process section entirely.

## 评测
## Evaluation

`-mode` 技能是主观产出。`create-skill` 式的测试/迭代基准循环在这里没什么用。凭感觉和用户核对：读起来像不像用户本人？有没有漏掉什么？然后交付上线。

A `-mode` skill is subjective output. A `create-skill`-style test/iterate benchmark loop isn't useful here. Vibe-check with the user: does it read like them? Did it miss anything? Then ship.

只有当技能的触发准确率在实践中确实成为问题时，才运行 description 优化循环。

Run a description-optimization loop only if the skill's trigger accuracy turns out to be a problem in practice.

## 何时不用
## When not to use

- 用户想要特定任务的技能（而非工作习惯）：只用 `create-skill`，不需要挖掘。
  User wants a task-specific skill (not working conventions): `create-skill` alone, no mining required.
- 用户想记录一个范围很窄的工作流（例如“我怎么写提交信息”）。那是普通技能，不是 `-mode` 技能。
  User wants to capture one narrow workflow (e.g. "how I write commit messages"). That's a regular skill, not a mode skill.
