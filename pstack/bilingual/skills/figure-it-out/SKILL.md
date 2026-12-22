---
name: figure-it-out
description: "Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor to the task, runs a hypothesis loop, and logs decisions. Use for /figure-it-out or 'figure it out'."
# description（中文）：没有更窄的剧本适用时，设计一份可审计的剧本：大规模迁移、雄心勃勃的多部分改动，或者人类离开后回来评审的工作。让严谨程度与任务相称，运行假设循环，并记录决策。用于 /figure-it-out 或“figure it out”。
disable-model-invocation: true
---

# 自己想办法
# Figure it out

当任务对不上任何剧本（playbook）时，就自己设计一个。写任何代码之前的交付物就是工作流本身：一串阶段，让严谨程度与任务相称，按科学方法推进，并留下人类离开后回来也能审计的决策轨迹。

When the task matches no playbook, design one. The deliverable before any code is the workflow itself: a sequence of phases that scales rigor to the task, runs the scientific method, and leaves a decision trail a human can audit after stepping away.

## 开始
## Start

打开一个 todo 列表，第一项是阅读 **poteto-mode** 技能的“原则”（Principles）一节。然后把下面的阶段加为 todo。

Open a todolist whose first item is to read the Principles section of the **poteto-mode** skill. Then add the phases below as todos.

## 阶段 A：定框
## Phase A: Frame

先做依据调查，再下承诺。在你能说出下面这些之前，不要开始运行：

Ground first, then commit. Don't start the run until you can state:

- 把完成定义写成一个可证伪的谓词（predicate）（**prove-it-works** 原则技能，即证明它真的能用）。
  The definition of done as a falsifiable predicate (the **prove-it-works** principle skill).
- 范围，量化：粗略的工作单元与工作量，加上依据调查暴露出的阻塞项。
  Scope, quantified: rough units and effort, plus the blockers grounding surfaced.
- 严谨级别，宁可偏高。单向门和高影响半径的改动多花力气。可逆、低风险的步骤少花力气。严谨指的是闸门和产物，不是“再努力一点”。
  The rigor level, biased high. One-way doors and high blast radius get more. Reversible low-stakes steps get less. Rigor is gates and artifacts, not "try harder".

在承诺进行长时间运行之前，先呈现定框和取舍。可逆的工作直接推进（**never-block-on-the-human** 原则技能，即不阻塞在人身上），但长达数小时的运行值得设一个检查点。

Present the framing and tradeoffs before committing to a long run. Reversible work proceeds (the **never-block-on-the-human** principle skill), but a multi-hour run earns one checkpoint.

## 阶段 B：设计工作流
## Phase B: Design the workflow

拆解成原子的、可独立合入的单元。按“最大的未知风险优先”排序。脚手架和验证先于功能（**foundational-thinking** 原则技能，即根基思维）。

Decompose into atomic, independently-landable units. Sequence riskiest-unknown-first. Scaffold and verification come before features (the **foundational-thinking** principle skill).

- 在工作开始之前先搭好验证装置，并从改动前的状态采集基线，这样检查读起来就是“旧值对新值”。
  Build the verification harness before the work, with the baseline captured from the pre-change state, so the check reads as "old value vs new value".
- 对于单向门的设计决策，运行 **architect** 技能（它会运行 **arena**）。形状已经具体明确的机械性工作就跳过。在已经定下的设计上再跑一次竞技场，属于过度设计（**laziness-protocol** 原则技能，即懒惰协议）。
  For one-way-door design decisions, run the **architect** skill (it runs **arena**). Skip it for mechanical work whose shape is already concrete. A second arena over a settled design is over-engineering (the **laziness-protocol** principle skill).
- 决定哪些部分可以并行展开。只在接缝处并行，并给每个 worker 自己的 worktree 或分支（**separate-before-serializing-shared-state** 原则技能，即先分离，再串行化共享状态）。不要过度并行。每个子代理的推理级别按任务来选，依据 **poteto-mode** 技能的“子代理”（Subagents）一节。
  Decide what fans out. Parallelize only across seams, and give each worker its own worktree or branch (the **separate-before-serializing-shared-state** principle skill). Don't over-fan. Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill.
- 把设计好的阶段清单写下来。人类评审的就是这份清单。
  Write the designed phase list down. That list is what the human reviews.

然后执行这个设计。把它的步骤作为具体条目加进 todo 列表，放在阶段 C 和阶段 D 条目之间。每一步都按阶段 C 的循环纪律来跑，并让阶段 D 的日志贯穿其中：每落一步就补一行，而不是把整条轨迹留到最后再写。

Then execute the design. Add its steps to the todolist as concrete items between the Phase C and Phase D entries. Run each under the Phase C loop discipline, and weave the Phase D log through them, a row as each step lands, rather than saving the whole trail for the end.

## 阶段 C：运行循环
## Phase C: Run the loop

每个单元都是一次实验。陈述假设，做最小的改动，对照真实产物上的谓词进行测量，有进展就保留，没有就回退。应用 **sequence-verifiable-units** 原则技能（把工作切成可验证单元），在开始下一个单元之前先验证当前单元，而不是把检查攒到最后一起做。

Each unit is an experiment. State the hypothesis, make the smallest change, measure against the predicate on the real artifact, keep it if it advanced, revert it if it didn't. Apply the **sequence-verifiable-units** principle skill, verifying each unit before starting the next instead of batching checks at the end.

- 通过检查产物来验证，绝不靠自述。有东西通过得太轻易时，先怀疑观察方法，再怀疑系统。
  Verify by inspecting the artifact, never a self-report. When something passes too easily, suspect the observation method before the system.
- 委派出去的工作要配一个裁判。如果 worker 钻了闸门的空子，就重置并加固契约。如果闸门本身有错，就在单独的改动里修好闸门，而不是绕着它走。
  Pair delegated work with a judge. If a worker games the gate, reset and harden the contract. If the gate itself is wrong, fix the gate in its own change rather than routing around it.
- 裁决只有 VERIFIED、NOT VERIFIED 或 INCONCLUSIVE 三种。无定论不是通过。不要隐瞒负面结果。
  A verdict is VERIFIED, NOT VERIFIED, or INCONCLUSIVE. Inconclusive is not a pass. Don't hide a negative.

## 阶段 D：保留审计轨迹
## Phase D: Keep the audit trail

通过 **show-me-your-work** 技能记录本次运行。figure-it-out 的工作通常足够大，值得把轨迹提交上去，让评审者能在 PR 里读到。轨迹加上 diff，才能让人回来之后信任这份工作。

Log the run via the **show-me-your-work** skill. figure-it-out's work is usually ambitious enough to commit the trail so the reviewer can read it in the PR. The trail plus the diff is what lets the human come back and trust the work.

## 阶段 E：验证并交回
## Phase E: Verify and hand back

对照阶段 A 的谓词，在真实产品上检查整体，而不只是检查验证装置。把任何反复出现的纠正编码成闸门、lint 规则、检查或脚本（**encode-lessons-in-structure** 原则技能，即把教训编码进结构）。

Check the whole against the Phase A predicate on the real product, not just the harness. Encode any recurring correction as a gate, a lint rule, a check, or a script (the **encode-lessons-in-structure** principle skill).

**回复（Reply）：** 你设计的剧本、严谨级别及其理由、决策轨迹的路径、已对照谓词验证的内容，以及仍然悬而未决的事项。

**Reply:** the playbook you designed, the rigor level and why, the decision-trail path, what's verified against the predicate, and what's still open.
