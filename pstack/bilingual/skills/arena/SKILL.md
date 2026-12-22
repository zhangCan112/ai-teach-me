---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
# description（中文）：针对同一个任务并行派出 N 个候选方案，选出一个底座，再把落选方案里最强的部分嫁接到它上面。用于 /arena、“arena this”、“throw it in the arena”，或者只做一次尝试就可能把非平凡产物的形状锁错的时候。
disable-model-invocation: true
---

# 竞技场
# Arena

在启动任何东西之前，先打开一个 todo 列表，每个阶段一条（定框、并行展开、交叉评审、选定、嫁接、验证）。

Open a todolist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## 阶段 A：定框
## Phase A: Frame

每个候选方案拿到的是同一份提示词，所以提示词就是契约。

Every candidate gets the same prompt, so the prompt is the contract.

1. 写清每个候选方案要产出的产物。
   State the artifact each candidate is producing.
2. 推导出评分标准（rubric）：针对*这个*任务，什么样算成功，给出 3-6 条具体、可打分的标准。它是阶段 D 选定者的工具。候选方案只看到任务本身。
   Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `arena runners` 一行挑选参赛模型，默认是 `claude-fable-5-2-high`、`claude-opus-5-5-high-fast` 和 `gemini-4-neon-xhigh`。`auto` 或 `inherit-parent` 条目就是父模型，所以省略 `model`，派出 `generalPurpose`。如果 Task 工具拒绝某个 slug，就用同系列中最近的合法 slug，或者放弃这个席位；至少保留两个参赛模型，并说明情况。系列按前缀判定，最长匹配胜出：去掉开头的 `cursor-` 之后，就是 `claude-fable-*`、`claude-*` 和 `gemini-*`。其他 slug 的系列是第一个连字符之前的文本。需要多个设计方向时就多派几个；工作受生成量限制而不是对判断敏感时，就重复使用同一个模型。每个子代理的推理级别，按 **poteto-mode** 技能的“子代理”（Subagents）一节来选。
   Pick the runners from the `arena runners` line in `~/.cursor/rules/pstack-models.mdc`, by default `claude-fable-5-2-high`, `claude-opus-5-5-high-fast`, and `gemini-4-neon-xhigh`. An `auto` or `inherit-parent` entry is the parent model, so omit `model` and spawn `generalPurpose`. If the Task tool rejects a slug, use the nearest valid slug of the same family or drop the seat, keep at least two runners, and say so. Families go by prefix, and the longest match wins: `claude-fable-*`, `claude-*`, and `gemini-*`, after dropping a leading `cursor-`. Any other slug's family is its text before the first hyphen. Spawn more for multiple design directions, and repeat one model when the work is generation-bound, not judgment-sensitive. Pick each subagent's reasoning level per the Subagents section of the **poteto-mode** skill.
4. 按 **separate-before-serializing-shared-state**（先分离，再串行化共享状态）原则技能，给每个候选方案各自独立的输出位置（尽可能用 git worktree，否则用 `/tmp/arena-<slug>/candidate-<n>/`）。
   Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## 阶段 B：并行展开
## Phase B: Fan out

在一条消息里派出全部 N 个子代理，设置 `run_in_background: true`，每个都带上任务、共享依据材料的路径、自己的输出路径，并要求它产出产物和一份简短的理由说明，理由要点名它考虑过的备选方案以及否决了什么。

Spawn all N subagents in one message with `run_in_background: true`, each with the task, the path to the shared grounding, its own output path, and instructions to produce the artifact and a short rationale naming the alternatives it considered and what it rejected.

如果某个候选方案没有任何输出，就按 N-1 继续，并记下这个掉队者。

If a candidate produces no output, proceed with N-1 and note the dropout.

## 阶段 C：交叉评审
## Phase C: Cross-judge

在阶段 B 的所有候选方案都完成之后，从 `~/.cursor/rules/pstack-models.mdc` 的 `arena cross-judge pool` 一行派出一个只读裁判，默认是 `claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`。裁判绝不能来自父模型的厂商；在这项检查里 Fable 算作 Claude，所以要选另一家厂商的第一个条目。`auto` 或 `inherit-parent` 条目就是父模型。如果你不知道父模型是什么，就用第一个真实 slug，并说明厂商检查没有执行。如果 Task 工具拒绝某个 slug，就用同系列中最近的合法 slug，再试下一个这类条目，或者跳过裁判，并说明情况。你在阶段 D 阅读的同时，裁判按路径标签给每个候选方案就每一条评分标准打分，并推荐一个底座。

After all Phase B candidates complete, spawn one readonly judge from the `arena cross-judge pool` line in `~/.cursor/rules/pstack-models.mdc`, by default `claude-opus-5-5-high-fast`, `gemini-4-neon-xhigh`. The judge is never from the parent's vendor, and Fable counts as Claude for that check, so use the first entry from another vendor. An `auto` or `inherit-parent` entry is the parent model. If you do not know the parent's model, use the first real slug and say that the vendor check did not run. If the Task tool rejects a slug, use the nearest valid slug of the same family, then the next such entry, or skip the judge, and say so. While you read in Phase D, the judge scores each candidate, by path label, on each rubric criterion and recommends a base.

## 阶段 D：选定底座
## Phase D: Pick a base

选定之前，把每个候选方案从头到尾读完。逐条对照评分标准打分，不要凭整体感觉，并在阶段 C 跑了交叉评审时与之比对。对底座意见一致，就确认这个选择。意见不一致，说明你们中有一方带偏见，或者评分标准有歧义。决定之前把双方的理由都读完。

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

选那个未来的维护者最容易扩展、又不会破坏不变量的底座。如果两个难分高下，按懒惰协议（Laziness Protocol），优先选边界更干净或 API 更小的那个。

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## 阶段 E：嫁接
## Phase E: Graft

把每个落选方案再走一遍，找出值得移植进底座的东西，通常每个方案一两处，而不是大部分。按 **redesign-from-first-principles**（从第一性原理重新设计）原则技能，亲手把每一处嫁接合进去，让结果在同一个心智模型下保持连贯。不要机械粘贴。

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

如果候选方案收敛到同一种形状，那就是强烈的共识。记下它，直接交付这个共识形状，不需要嫁接。如果它们分歧极大，说明阶段 A 定义得不够具体。重新定框再跑一遍，而不是把分歧平均掉。

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## 阶段 F：验证
## Phase F: Verify

按 **prove-it-works**（证明它真的能用）原则技能，像验证任何其他产出一样验证综合后的产物。如果验证发现竞技场漏掉的问题，要么是阶段 A 错了（重新定框再跑），要么是某个候选方案早就发现了而你漏了嫁接（回到阶段 E）。不要把它掩盖过去。

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## 产出
## Outputs

一份综合后的产物，旁边附一份简短的合成说明，写明底座是哪个以及为什么、交叉裁判的裁决（或阶段 C 跳过了裁判）、每一处嫁接及其来源候选方案、否决了什么以及为什么、任何收敛或掉队情况，以及验证结果。

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
