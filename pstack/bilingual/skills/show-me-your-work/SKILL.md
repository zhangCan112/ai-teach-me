---
name: show-me-your-work
description: "Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what, why, evidence, result). Local by default; commit it when a reviewer needs the trail to trust the result. Use for /show-me-your-work, autonomous or multi-phase runs, or work a human reviews after stepping away."
# description（中文）：为长时间运行或无人值守的工作保留一条可供评审的决策轨迹：一个 TSV 日志，每个决定一行（what、why、evidence、result）。默认留在本地；当评审者需要这条轨迹才能相信结果时，再提交它。用于 /show-me-your-work、自主运行或多阶段运行，或人类离开一阵后回来评审的工作。
disable-model-invocation: true
---

# 亮出你的工作（Show me your work）
# Show me your work

只保留一份规范日志。

Keep one canonical log.

## 格式
## The format

一个 TSV 文件，每个决定一行。单元格保持单行。证据是一个指针，不是一段散文。

A single TSV file, one row per decision. Cells stay single-line. Evidence is a pointer, not prose.

复制 `references/decision-log-template.tsv`（表头行）来开一份干净的日志。各列如下：

Copy `references/decision-log-template.tsv` (the header row) to start a clean log. Columns:

- **ts。** ISO8601 时间戳。
  **ts.** ISO8601 timestamp.
- **phase。** 阶段或工作流。
  **phase.** The phase or workstream.
- **decision。** 选了什么或做了什么，一行写完。
  **decision.** What was chosen or done, one line.
- **why。** 用平实的话写出原因。如果是某条原则驱动的，就直白地说出来，不要只贴一个行话标签。
  **why.** The reason in plain words. If a principle drove it, say it plainly, not as a jargon tag.
- **evidence。** 能证明它的链接或路径：commit SHA、PR 编号、`file:line`，或者产物、追踪记录、截图的路径。绝不要写成一段话。
  **evidence.** A link or path that proves it: commit SHA, PR number, `file:line`, or an artifact, trace, or screenshot path. Never a paragraph.
- **result。** 结果或谓词状态：`tests green`、`reverted`、`pixel-diff 0`、`INCONCLUSIVE`、`open`。
  **result.** The outcome or predicate state: `tests green`, `reverted`, `pixel-diff 0`, `INCONCLUSIVE`, `open`.

下面是一个例子，用平实的话写成，让评审者一眼就能读懂。

An example, plain-spoken so a reviewer reads it at a glance.

```
ts	phase	decision	why	evidence	result
2026-05-24T09:02:00Z	frame	先盘点了工作量：大约 100 个组件，约 75 小时	想在开始长时间运行前先了解规模	commit 3a9f1c2	发现动工前有 5 件事要先理清
2026-05-24T09:02:00Z	frame	counted the work first, about 100 components and roughly 75 hours	wanted to know the size before starting a long run	commit 3a9f1c2	found 5 things to sort out before starting
2026-05-24T09:40:00Z	harness	动手改任何东西之前，先给旧版本截了图	这样就能对比新旧，捕捉任何视觉变化	scripts/snapshot.sh, baseline/	保存了 120 张参考截图
2026-05-24T09:40:00Z	harness	took screenshots of the old version before changing anything	so we can compare old against new and catch any visual change	scripts/snapshot.sh, baseline/	saved 120 reference screenshots
2026-05-24T11:15:00Z	widget	把 widget 的样式迁移过来，外观保持不变	让改动保持小，结果保持完全一致	commit 7c21e0a, pixel-diff 0	看起来一模一样，测试通过
2026-05-24T11:15:00Z	widget	moved the widget styles over without changing how it looks	keep the change small and the result identical	commit 7c21e0a, pixel-diff 0	looks identical, tests pass
2026-05-24T12:30:00Z	widget	扔掉了一个帮手的成果，因为它的截图是空白的	直接检查了真实文件，而不是相信它的总结	worktree reset	已回滚，并为下次收紧了指令
2026-05-24T12:30:00Z	widget	threw out a helper's work because its screenshots were blank	checked the real files instead of trusting its summary	worktree reset	reverted, tightened the instructions for next time
```

## 记录一行
## Logging a row

写每一条记录时，就像在告诉同事你做了什么。用平实的话、具体的动作，不要 AI 腔，也不要抽象行话（**unslop** 技能同样适用于日志文字）。

Write each entry the way you'd tell a teammate what you did. Plain words, concrete actions, no AI speak or abstract jargon (the **unslop** skill applies to log text too).

使用辅助脚本 `scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>`。它会盖上 `ts` 时间戳，首次使用时写入表头，剔除多余的制表符和换行，并对任何以 `=`、`+`、`-` 或 `@` 开头的单元格加一个单引号前缀。直接用一个 `printf` 追加一行也行，但如果单元格内容来自生成文本或用户提供的文本，同样要留意这些字节。

Use the helper `scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>`. It stamps `ts`, writes the header on first use, strips stray tabs/newlines, and prefixes any cell starting with `=`, `+`, `-`, or `@` with a single quote. A bare `printf` appending a row works too, but mind those same bytes if cells come from generated or user-supplied text.

记录决策点和检查点，而不是每个动作：选定的一个分叉、完成的一个单元及其验证结果、一次转向或回滚及其触发原因、暴露的一个阻塞、修好的一道闸门。循环运行时，每轮迭代记一行。琐碎和显而易见的事跳过。

Log decision points and checkpoints, not every action: a fork chosen, a unit completed with its verification result, a pivot or revert with its trigger, a blocker surfaced, a gate fixed. For loop runs, one row per iteration. Skip the trivial and self-evident.

一次运行是一次 agent 对话，包括它后续的轮次以及对它的任何总结。一次接手（pickup）、一个接替的 agent，或一个新的聊天，都开启一次新运行。当一次运行向已有行数的日志追加内容时，它的第一行 phase 为 `start`；如果它是在另一次运行的 `start` 行之后再次写入，它的第一行同样如此。所以，一次运行如果在后续轮次回到某份日志，要先读日志最后几行，看看自那以后有没有别的运行写过。`start` 行要写明它之前那些不是本次运行所写的行的 `ts` 范围，其 evidence 要写明本次运行，比如它的 agent id。phase `start` 不要用于任何其他用途。

A run is one agent conversation, including its later turns and any summary of it. A pickup, a replacement agent, or a new chat starts a new run. When a run adds to a log that already has rows, its first row has phase `start`, and so does its first row after another run's `start` row. So a run that comes back to a log in a later turn first reads the log's last rows to see whether another run wrote since. A `start` row names the `ts` range of the rows before it that this run did not write, and its evidence names this run, such as its agent id. Use phase `start` for nothing else.

## 文件放在哪里
## Where it lives

默认情况下，日志是工作产物，不提交。把它放在工作目录的 `decisions.tsv`，或者当多项工作同时进行时放在 `.audit/<task-slug>.tsv`，并把它排除在 git 之外。

By default the log is a working artifact, not committed. Keep it at `decisions.tsv` in the work dir, or `.audit/<task-slug>.tsv` when several efforts run at once, and leave it out of git.

只有当工作足够大，评审者需要这条轨迹才能相信结果时，才提交它。

Commit it only when the work is ambitious enough that a reviewer needs the trail to trust the result.

## 规则
## Rules

- 只追加。错误的决定用新的一行取代它。绝不编辑或删除历史。
  Append-only. A wrong call gets a new row that supersedes it. Never edit or delete history.
- 优先采用已提交脚本产出的证据，而不是手工的一次性操作（对应 **encode-lessons-in-structure** 原则技能）。
  Prefer evidence produced by committed scripts over hand-made one-offs (the **encode-lessons-in-structure** principle skill).

## 对照转录本审计日志
## Audit the log against the transcript

运行结束时、交回之前，检查日志有没有说真话。读取本次运行在活动工作区 `agent-transcripts/` 目录下的转录本（系统提示里写明了路径）。不要跨 `~/.cursor/projects/*/` 做 glob。那会读到不相关的私人聊天。把本次运行写下的行逐行对照实际发生的事。这些行的每一段，从本次运行的某个 `start` 行开始（如果日志是本次运行创建的，则从第一行开始），到另一次运行的下一个 `start` 行结束：

At the end of the run, before handing back, check the log told the truth. Read this run's transcript under the active workspace's `agent-transcripts/` directory (the system prompt names the path). Don't glob across `~/.cursor/projects/*/`. That reads unrelated private chats. Walk this run's rows against what actually happened. Each stretch of them begins at one of this run's `start` rows, or at the first row if this run created the log, and ends at the next `start` row of another run:

- 检查每一行是否对应真实的决定或动作。
  Check that every row maps to a real decision or action.
- 检查每一行的证据能否定位到，并且显示的内容与该行声称的一致。
  Check that each row's evidence resolves and shows what the row claims.
- 影响过工作方向、但没记进日志的分叉、转向或放弃的方案，就是缺口。补上它。
  A fork, pivot, or abandoned approach that shaped the work but isn't logged is a gap. Add it.

改日志，不要改故事。审计绝不编辑或删除任何一行，哪怕那行是编造的。当某一行既没有记录真实的决定、也没有记录真实的动作，或者它的说法或证据有误时，追加一行取代它，写明实际发生了什么，并给出一个能定位到的指针。本次审计不检查本次运行各段之外的行。如果本次运行自己的工作表明其中某一行是错的，像对待任何错误决定一样，追加一行取代它。

Correct the log, not the story. The audit never edits or removes a row, even an invented one. When a row records neither a real decision nor a real action, or its claim or evidence is wrong, add a row that supersedes it with what actually happened and a pointer that resolves. This audit does not check rows outside this run's stretches. If this run's own work shows one of them is wrong, supersede it like any wrong call.

## 对轨迹做跨模型复核
## Cross-model review of the trail

交回之前，派一个使用其他厂商模型的子代理，模型不要与完成工作的那个相同。自我评审不能替代它。该子代理阅读审计轨迹和本次运行的转录本，然后标出用户应当注意的地方。这不是重做工作，而是扫描哪里不够理想或有风险。每个子代理的推理强度按 **poteto-mode** 技能的 Subagents 一节来定。

Before handing back, spawn a subagent on another vendor's model than the one that did the work. Self-review is not a substitute. The subagent reads the audit trail and the run's transcript, then flags what the user should pay attention to. Not a redo of the work, a scan for what's suboptimal or risky. Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill.

- 证据薄弱或没有证据的已记录决定。
  Decisions logged with weak or absent evidence.
- 跳过的验证步骤，或转录本中声称做过却无凭证的验证步骤。
  Verification steps skipped or claimed without proof in the transcript.
- 事后看有风险的选择（过早动手、范围蔓延、掩盖症状）。
  Choices that look risky in hindsight (premature, scope-creeping, papering over a symptom).
- 用户随手浏览时本来会漏掉的缺口。
  Gaps the user would otherwise miss on a casual skim.

凡是有决策轨迹的运行，每次回复都以一个“Attention”小节结尾。第一行单独写复核者的模型（`reviewed by <model>`），然后逐条列出每个标记，并指向具体的行或时刻。“No flags” 是合法的值，模型名则不是。

Every reply for a run that produced a trail ends with an "Attention" section. Lead with the reviewer's model on its own line (`reviewed by <model>`), then list each flag pointing to specific rows or moments. "No flags" is a valid value. The model name is not.

## 审阅轨迹
## Reviewing the trail

从上往下读，顺着证据指针点开核对，做抽查。GitHub 会把已提交的 TSV 渲染成表格。在终端里用 `column -s$'\t' -t decisions.tsv` 渲染。

Read top to bottom, follow the evidence pointers, spot-check. GitHub renders a committed TSV as a table. `column -s$'\t' -t decisions.tsv` renders it in a terminal.

## 与其他技能组合
## Composing this skill

其他技能把审计轨迹接到这里，而不是自己另造一套。按名字引用它，让格式归它管。不要重新复述各列。

Other skills route their audit trail here instead of inventing one. Reference it by name and let it own the format. Don't restate the columns.
