---
name: setup-pstack
description: Configure which models pstack uses per role and at what reasoning budget. Detects your available models and writes an always-applied rule that overrides the skill defaults. Use for /setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
# description（中文）：配置 pstack 每个角色使用的模型以及推理预算。检测你可用的模型，并写入一条始终生效的规则，覆盖技能默认值。用于 /setup-pstack、“configure pstack models”、“pstack budget”或更改 pstack 的模型选择。
---

# 配置 pstack
# Setup pstack

写入 `~/.cursor/rules/pstack-models.mdc`：这是一条始终生效的规则，用来设置 pstack 每个角色所用的模型。

Write `~/.cursor/rules/pstack-models.mdc`, an always-applied rule that sets pstack's model per role.

## 步骤
## Steps

### 1. 检测可用模型
### 1. Detect available models

枚举本次会话中可以传给 `Task` 子代理的模型 slug。这是可靠的来源。如果 Cursor 还提供能列出用户有权使用的模型的 models API 或 CLI，为求完整，优先使用它。如果一个都检测不到，请用户粘贴他们有权访问的 slug。绝不要写入你尚未确认可用的真实 slug。别名 `inherit-parent` 和 `auto` 始终有效，尽管它们不是检测到的 slug。

Enumerate the model slugs you can pass to a `Task` subagent in this session. That is the dependable source. If Cursor also exposes a models API or CLI that lists the user's entitled models, prefer it for completeness. If you cannot detect any, ask the user to paste the slugs they have access to. Never write a real slug you have not confirmed is available. The aliases `inherit-parent` and `auto` are always valid even though they are not detected slugs.

### 2. 加载当前状态
### 2. Load current state

默认的角色到模型映射就是下面第 5 步所示的规则形态。如果 `~/.cursor/rules/pstack-models.mdc` 已存在，读取它，并把其中的 `# budget` 行和各角色取值当作当前选择。否则就从这些默认值开始。如果某行的角色不在第 5 步中，比如 `hardest tasks`、`architect runners`、`reflect tooling` 或 `why investigators`，那它来自已停用的角色。删掉它。

The default role-to-model mapping is the rule shape shown in step 5 below. If `~/.cursor/rules/pstack-models.mdc` already exists, read it and treat its `# budget` line and its role values as the current choices. Otherwise start from those defaults. A line whose role is not in step 5, such as `hardest tasks`, `architect runners`, `reflect tooling`, or `why investigators`, is from a retired role. Drop it.

较早的默认值在评审席（panel seat）上先后放过另一个 Gemini 模型和 `gemini-4-neon-high`。因此，在任何规则里，评审类角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）中出现 `gemini-4-neon-high` 条目，或出现 `gemini-4-neon-*` 以外的 `gemini-4-*` 条目，都是旧默认值。每个都改为 `gemini-4-neon-xhigh`。其他任何层级的 Gemini 4 Neon 条目都是用户的选择，保持不变。告诉用户你替换了哪些条目。

Older defaults put another Gemini model, then `gemini-4-neon-high`, in the panel seat. So in any rule, a `gemini-4-neon-high` entry, or a `gemini-4-*` entry other than `gemini-4-neon-*`, in a panel role (`arena runners`, `arena cross-judge pool`, `interrogate reviewers`) is an old default. Each one becomes `gemini-4-neon-xhigh`. A Gemini 4 Neon entry at any other level is the user's choice and stays. Tell the user which entries you replaced.

没有 `# defaults: 3` 行的规则来自较旧的配置流程。那套流程会为每个角色都写一行，所以其中一些值是旧默认值，而不是用户选择。在第 3 步之前，替换这些值：

A rule without the `# defaults: 3` line comes from an older setup. That setup wrote a line for every role, so some of its values are old defaults, not choices. Before step 3, replace these values:

- `arena cross-judge pool` 列表如果恰好只有一个 `claude-fable-*` 条目、一个 `claude-opus-*` 条目和一个 `gemini-*` 条目（顺序不限），就改用该角色在第 5 步的列表。Fable 和 Opus 属于同一供应商，所以 Fable 条目能担任裁判的场合，Opus 条目也都能。
  An `arena cross-judge pool` list of exactly one `claude-fable-*` entry, one `claude-opus-*` entry, and one `gemini-*` entry, in any order, takes the role's step 5 list. Fable and Opus are one vendor, so the Fable entry could judge only where the Opus entry also could.
- `# budget: unlimited` 行改为 `large`，因为任何角色的运行等级都不超过 `xhigh`。
  A `# budget: unlimited` line becomes `large`, because no role runs above `xhigh`.
- 如果规则里同样没有 `# defaults: 2` 行，那么匹配 `grok-*` 的 slug 就是旧 slug。出现在 `feature, refactoring`、`bug-fix`、`perf-issue`、`hillclimb` 或 `swarm workers` 中的旧 slug，采用该角色在第 5 步的默认值。在评审类角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）中，如果列表恰好由一个 `claude-opus-*` 条目和一个旧 slug 组成（顺序不限），就改用该角色在第 5 步的列表。在其他任何列表中，每个旧 slug 都改为 `claude-opus-5-5-high-fast`。
  If the rule has no `# defaults: 2` line either, an old slug is one that matches `grok-*`. An old slug in `feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, or `swarm workers` takes the role's step 5 default. In a panel role (`arena runners`, `arena cross-judge pool`, `interrogate reviewers`), a list of exactly one `claude-opus-*` entry and one old slug, in either order, takes the role's step 5 list. In any other list, each old slug becomes `claude-opus-5-5-high-fast`.

其他所有值都是用户的选择，保持不变，包括其他任何角色中的旧 slug，以及每一个 `inherit-parent` 或 `auto` 值。告诉用户你替换了哪些值。

Every other value is the user's choice and stays, including an old slug in any other role and every `inherit-parent` or `auto` value. Tell the user which values you replaced.

### 3. 预算、映射与确认
### 3. Budget, map, and confirm

**（a）询问预算。** 优先用 AskQuestion，而不是自由文本。提供下面三个选项，标签必须完全一致；如果规则记录了当前预算，就说明它是什么。没有规则时，说明 `large` 与技能默认值一致。

**(a) Ask for a budget.** Prefer AskQuestion over free text. Offer these three options with these exact labels, and name the current budget when the rule records one. With no rule, say that `large` matches the skill defaults.

- `large` —— xhigh 推理
  `large — xhigh reasoning`
- `medium` —— high 推理
  `medium — high reasoning`
- `small` —— medium 推理
  `small — medium reasoning`

**（b）应用预算。** 从技能默认值构建工作表；重跑时，保留你通过家族、列表或别名（`inherit-parent`、`auto`）改动过的任何角色。家族就是 **arena** 技能 Phase A 所定义的那些，所以 Fable 自成一个家族。每个角色都有一个目标推理强度（target effort），等于其默认值的推理强度按预算移动后的结果。在 `xhigh` > `high` > `medium` > `low` 的阶梯上，`large` 保持不变，`medium` 降低一级，`small` 降低两级。任何角色的运行等级都不超过 `xhigh`，目标已经在阶梯底部的就停在底部。多数默认值位于 `xhigh`，每个预算标签的名称就标明了这些默认值落到哪一级。把该角色中每个真实 slug（包括评审条目）的推理强度标记（effort token）设为该角色的目标。推理强度标记是最后一个 token；如果末尾是 `fast`，就是 `fast` 之前的那个 token。如果结果不是检测到的 slug，就用同一家族中已检测到、推理强度最高且不高于目标的 slug；否则把该角色标记为需要选择。`inherit-parent` 和 `auto` 不变。因此，`medium` 会把 `claude-opus-5-5-xhigh-fast` 变成 `claude-opus-5-5-high-fast`，把 `claude-opus-5-5-high-fast` 变成 `claude-opus-5-5-medium-fast`；`small` 则把它们分别变成 `claude-opus-5-5-medium-fast` 和 `claude-opus-5-5-low-fast`。Opus 5.5 始终运行其 `-fast` slug，所以所有 Opus 5.5 取值都以 `-fast` 结尾。Fable 5.2 和 Gemini 没有 fast slug，所以绝不要写。Gemini 4 Neon 的 slug 从 `low` 到 `xhigh`，没有 `max` 或 `fast` slug，所以它的席位运行在 `gemini-4-neon-xhigh`，即其最高 slug。评审类角色中的 Gemini 4 Neon 条目取自己的目标，即 `xhigh` 按预算移动后的结果：`large` 保留 `gemini-4-neon-xhigh`，`medium` 写入 `gemini-4-neon-high`，`small` 写入 `gemini-4-neon-medium`。

**(b) Apply it.** Build the working table from the skill defaults, and on a re-run keep any role you changed by family, list, or alias (`inherit-parent`, `auto`). Families are the ones Phase A of the **arena** skill defines, so Fable is its own family. Each role has a target effort, which is its default's effort moved by the budget. `large` keeps it, `medium` lowers it one step, and `small` lowers it two steps, on the ladder `xhigh` > `high` > `medium` > `low`. No role runs above `xhigh`, and a target at the bottom of the ladder stays there. Most defaults are at `xhigh`, and each budget label names where those land. Set the effort token of every real slug in the role, panel entries included, to the role's target. The effort token is the last token, or the one before a trailing `fast`. If the result is not a detected slug, use the same family's detected slug with the highest effort at or below the target, else mark the role as needing a choice. `inherit-parent` and `auto` do not change. So `medium` turns `claude-opus-5-5-xhigh-fast` into `claude-opus-5-5-high-fast` and `claude-opus-5-5-high-fast` into `claude-opus-5-5-medium-fast`, and `small` turns them into `claude-opus-5-5-medium-fast` and `claude-opus-5-5-low-fast`. Opus 5.5 always runs its `-fast` slug, so every Opus 5.5 value ends in `-fast`. Fable 5.2 and Gemini have no fast slug, so never write one. Gemini 4 Neon slugs run from `low` to `xhigh` with no `max` or `fast` slug, so its seat runs at `gemini-4-neon-xhigh`, its top slug. A Gemini 4 Neon entry in a panel role takes its own target, `xhigh` moved by the budget, so `large` keeps `gemini-4-neon-xhigh`, `medium` writes `gemini-4-neon-high`, and `small` writes `gemini-4-neon-medium`.

**（c）展示角色并确认。** 展示每个角色及其模型，把不在检测集合中的真实 slug 标为需要选择。同时列出第 2 步删掉的每一行。询问是原样接受还是修改特定角色，选项为检测到的 `xhigh` 及以下模型，加上 `inherit-parent` 和 `auto`（两者都表示：该角色在父对话模型上运行，Auto 用户就是这样保持在 Auto 上的）。优先用 AskQuestion，而不是自由文本。对于评审类角色（arena runners、interrogate reviewers），取值是一个列表，每个条目运行一个子代理，别名条目也计入，所以列表长度决定数量。`arena cross-judge pool` 也是列表，但 Arena 只运行一名裁判。它只尝试来自与父模型不同供应商的取值，按列表顺序，所以按偏好排序。Fable 和其他 Claude 模型属于同一供应商。`inherit-parent` 或 `auto` 值永远不做裁判。`swarm workers` 是每个 worker 的默认模型，除非竞赛或对比为每个实验臂（arm）另行指定模型。

**(c) Show the roles and confirm.** Show every role with its model, marking any real slug not in the detected set as needing a choice. Also list each line step 2 dropped. Ask whether to accept as-is or change specific roles, offering the detected models at `xhigh` or below plus `inherit-parent` and `auto` (both mean: this role runs on the parent chat model, which is how Auto users stay on Auto) as the options. Prefer AskQuestion over free text. For panel roles (arena runners, interrogate reviewers) the value is a list, and one subagent runs per entry, alias entries included, so the list length sets the count. `arena cross-judge pool` is also a list, but Arena runs one judge. It tries only values from a vendor other than the parent's, in list order, so order it by preference. Fable and the other Claude models are one vendor. An `inherit-parent` or `auto` value never judges. `swarm workers` is the default model for every worker unless a race or comparison assigns another model per arm.

### 4. 校验
### 4. Validate

写入的每个真实 slug 都必须位于检测集合中，且为 `xhigh` 或更低。`inherit-parent` 和 `auto` 始终通过。如果所选的真实 slug 不可用，停下来重新询问。

Every real slug written must be in the detected set and at `xhigh` or below. `inherit-parent` and `auto` always pass. If a chosen real slug is not available, stop and ask again.

### 5. 写入规则
### 5. Write the rule

写入 `~/.cursor/rules/pstack-models.mdc`，包含 `alwaysApply: true`、`# defaults: 3` 行、一行带有所选标签及该标签对应推理强度的 `# budget`，以及每个角色一行，使用与 poteto-mode 相同的标签。覆盖整个文件，让重复运行保持幂等。格式如下：

Write `~/.cursor/rules/pstack-models.mdc` with `alwaysApply: true`, the `# defaults: 3` line, a `# budget` line with the chosen label and the effort that label names, and one line per role, using the same labels poteto-mode uses. Overwrite the whole file so re-runs stay idempotent. Shape:

```
---
description: pstack per-role model choices (overrides skill defaults)
alwaysApply: true
---
# pstack model configuration. One line per role. Delete a line to fall back to the skill default.
# `inherit-parent` or `auto` as a value: the role runs on the parent chat model (omit Task `model` and spawn `generalPurpose`). Alias entries in a panel list still count toward its fan-out.
# defaults: 3
# budget: large (xhigh)
feature, refactoring: claude-opus-5-5-xhigh-fast
bug-fix: claude-opus-5-5-xhigh-fast
perf-issue: claude-opus-5-5-xhigh-fast
hillclimb: claude-opus-5-5-xhigh-fast
judgment and prose: claude-opus-5-5-xhigh-fast
arena runners: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
arena cross-judge pool: claude-opus-5-5-high-fast, gemini-4-neon-xhigh
swarm workers: claude-opus-5-5-high-fast
interrogate reviewers: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
```

### 6. 确认
### 6. Confirm

告诉用户规则已写入，并说明它对新会话生效。重新运行本技能即可更新它。

Tell the user the rule was written and that it applies to new sessions. Re-running this skill updates it.

### 7. 提供验证技能（可选）
### 7. Offer a verification skill (optional)

检查项目是否已有办法驱动真实应用来提供证明（`verify-*` 技能，或现有的 harness）。如果没有，只提议一次：“想要一个项目本地的验证技能，让 agent 能像用户那样驱动应用并证明改动有效吗？我可以用 /create-verification-skill 生成一个。”同意就调用 `/create-verification-skill`（在 pstack 安装的任何位置都能解析：工作区、用户或插件）。不同意就继续，不要强推。

Check whether the project has a way to drive the real app for proof (a `verify-*` skill, or an existing harness). If not, offer once: "want a project-local verification skill, so agents can drive the app the way a user does and prove changes work? I can generate one with /create-verification-skill." On yes, invoke `/create-verification-skill` (resolves wherever pstack is installed: workspace, user, or plugin). On no, move on without pushing.

### 8. 提供形式化验证技能（可选）
### 8. Offer a formal verification skill (optional)

检查项目是否已有形式化验证技能（一种项目技能，针对代码运行模型检查器、证明或其他验证器）。如果没有，只提议一次：“想要一个形式化验证技能，让 agent 能证明你代码的某个关键属性在范围内的所有情况下都成立，而不只是测试覆盖到的情况吗？我可以用 /create-formal-verification-skill 生成一个。”同意就调用 `/create-formal-verification-skill`（在 pstack 安装的任何位置都能解析：工作区、用户或插件）。不同意就继续，不要强推。

Check whether the project already has a formal verification skill (a project skill that runs a model checker, a proof, or another verifier against the code). If not, offer once: "want a formal verification skill, so agents can prove a key property of your code holds in every case in scope, not only the cases tests reach? I can generate one with /create-formal-verification-skill." On yes, invoke `/create-formal-verification-skill` (resolves wherever pstack is installed: workspace, user, or plugin). On no, move on without pushing.
