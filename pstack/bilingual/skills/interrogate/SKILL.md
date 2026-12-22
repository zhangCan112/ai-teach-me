---
name: interrogate
description: "Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Adversaries try to break a change or design, and only findings proven by a run survive."
# description（中文）：用于“interrogate”“对抗式评审”“多模型评审”“质疑这个”“对这段代码做压力测试”“找盲点”或“把这个拆开来挑毛病”。对手会试图攻破一项改动或设计，只有经过实际运行证实的发现才能留下。
disable-model-invocation: true
---

# 对抗评审
# Interrogate

对手会试图攻破一项改动或设计。只有经过实际运行证实的发现才能留下。汇报发现，不要动手修复。

Adversaries try to break a change or a design. A finding survives only when a run proves it. Report the findings. Do not apply fixes.

## 框定
## Frame

范围就是用户点名的对象。否则，范围是从分支与基础分支的合并基点开始、一直到工作树的完整分支 diff（差异）。用 **in-your-own-words** 技能，根据用户的消息、提交记录和 PR 描述，说明意图。意图不明确时询问用户。

The scope is what the user names. Otherwise it is the branch diff from its merge base with the base branch, through the working tree. State the intent with the **in-your-own-words** skill, from the user's message, the commits, and the PR description. Ask the user when the intent is unclear.

## 扇出
## Fan out

按 **arena** 技能运行阶段 A 的第 3、4 步与阶段 B，并做四处改动。把 `arena runners` 那一行改读为 `interrogate reviewers`。把范围内未提交的改动复制到每个 worktree（工作树）。每个对手都以 `generalPurpose` 派出。用范围、意图和下面这段简报，替代 arena 的任务与理由：

Run Phase A steps 3 and 4 and Phase B of the **arena** skill, with four changes. Read the `interrogate reviewers` line in place of `arena runners`. Copy the scope's uncommitted changes into each worktree. Spawn each adversary as `generalPurpose`. In place of the arena task and rationale, give each adversary the scope, the intent, and this brief:

> 攻破这项改动。每个发现都要用针对真实代码的运行来证明，例如失败的测试、复现（repro）脚本，或能展示错误行为的命令输出。对于设计或计划，就跑一个原型，或探测当前代码树。复现脚本留在你自己的 worktree 里。汇报每个发现时，给出标题、确切的命令、命令打印的输出，以及按意图应当得到的输出。没有实际运行过的东西一律不写。这包括风格、命名、结构，以及需要未来改动才会产生影响的风险。没有发现也是有效结果。
>
> Break this change. Prove each finding with a run against the real code, such as a failing test, a repro script, or command output that shows the wrong behavior. For a design or plan, run a prototype or probe the current tree. Keep repros in your own worktree. Report each finding with a title, the exact command, the output it printed, and the output the intent requires. Leave out anything you did not run. That covers style, naming, structure, and risks that need a future change to matter. No findings is a valid result.

## 验证
## Verify

按 arena 阶段 F 验证每个发现：重新运行它的命令。当输出展示了失败，且该失败破坏了意图时，保留这个发现；其余丢弃。合并根因相同的发现。

Verify each finding per arena Phase F by rerunning its command. Keep a finding when the output shows the failure and the failure breaks the intent. Drop the rest. Merge findings that share a root cause.

跳过 arena 的阶段 C、D 和 E。不同对手会发现不同的失败，因此最终结论保留每一项经证实的发现，而不是某一个对手的清单。

Skip arena Phases C, D, and E. Adversaries find different failures, so the verdict keeps every verified finding, not one adversary's list.

## 输出
## Output

- **意图**：复述。
  **Intent**: the restatement.
- **发现**：对每个经证实的发现，给出命令、它的输出、它如何破坏意图，以及是哪些对手发现的。没有发现留下时，写“没有经证实的发现”。
  **Findings**: for each verified finding, the command, its output, how it breaks the intent, and the adversaries that found it. Say "no verified findings" when none survive.
- **丢弃**：对每个对手，给出被丢弃发现的数量和原因。
  **Dropped**: for each adversary, the count of dropped findings and why.
