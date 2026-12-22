### 指标爬坡
### Hillclimb

**你拥有指标，也拥有实验的完整性。监督并评审，把具体尝试委派出去。** 用于针对一个目标，对某个可度量对象做持续的迭代改进。一次性修复属于修复缺陷（Bug fix）或性能问题（Perf issue）。这个剧本走的是循环。

**You own the metric and the experiment's integrity. Supervise and review. Delegate the attempts.** For sustained, iterative improvement of one measurable thing against a target. A one-off fix is Bug fix or Perf issue. This is the loop.

核心纪律：一次改动，一次测量，保留或回滚。绝不堆叠未经测试的改动，也绝不靠读代码就宣称获胜（**prove-it-works** 原则技能）。

Core discipline: one change, one measurement, keep or revert. Never stack untested changes, and never claim a win from code inspection (the **prove-it-works** principle skill).

1. 先摸清工作负载与架构，再选指标。追踪目标，点名可能影响结果的现实工作负载维度（数据量、历史、状态、并发），并选出一个能复现用户抱怨的案例。如果没有案例能复现，先修好复现（repro），不要做指标爬坡。然后固定一个指标、哪个方向算更好，以及一个可检查的停止谓词：它把目标与最少尝试次数配对，免得一次走运的早期胜利就终止整轮运行（“至少比基线好 50% 且至少 10 次迭代”就是这个形状）。用户给了数字就用用户的，否则与用户商定。
   Ground the workload and architecture before choosing the metric. Trace the target, name the realistic workload dimensions that can move the result (data size, history, state, concurrency), and select a case that reproduces the user's complaint. If no case reproduces it, fix the repro instead of hillclimbing. Then fix one metric, the direction that counts as better, and a checkable stop predicate that pairs a target with a floor on attempts so a lucky early win can't end the run (the example "at least 50% better than baseline and at least 10 iterations" is this shape). Use the user's numbers when given, otherwise agree them.
2. 搭建测量装置（measurement harness），证明它的灵敏度，然后冻结它（**build-the-lever** 原则技能）。跑几组反差明显的真实工作负载，确认目标案例复现了症状，而较容易的案例按预期拉开差距。如果测量装置区分不了它们，就修改工作负载或指标。冻结之前，用 **benchmark-checklist** 技能审查测量装置，并让它打印错误计数和已完成工作的计数。冻结之后，用一条可重复的命令输出该指标，采样次数要足以压过噪声（取 N 次的中位数，而不是跑一次）。在任何改动之前，先记录基线指标，并记录回归闸门（必须持续通过的测试）的一次全绿运行。
   Build the measurement harness, prove its sensitivity, then freeze it (the **build-the-lever** principle skill). Run contrasting realistic workloads and confirm the target case reproduces the symptom while easier cases separate as expected. If the harness cannot distinguish them, revise the workload or metric. Vet the harness with the **benchmark-checklist** skill before you freeze it, and make it print its error count and a count of the work done. Once frozen, one repeatable command emits the metric, sampled enough to clear the noise (median of N, not a single run). Record the baseline metric and a green run of the regression gate (the tests that must keep passing) before any change.
3. 通过 **show-me-your-work** 技能开启决策日志。一个 `decision.tsv`，每次尝试一行：id、假设、改动、改前、改后、差值、测试、裁定（保留或回滚）、备注。每次尝试前先读它。把它放在代码树之外（加入 gitignore）。
   Open the decision log via the **show-me-your-work** skill. A `decision.tsv`, one row per attempt: id, hypothesis, change, before, after, delta, tests, verdict (kept or reverted), note. Read it before each attempt. Keep it out of the tree (gitignored).
4. 每个假设都要扎根于第 1 步的架构模型，点名具体机制（“把 X 从启动路径上推迟，因为它挡住了首次绘制”），而不是“试试加点 memoization”。对于性能指标，按性能问题剧本（`playbooks/perf-issue.md`）第 2 步里的性能口诀给假设排序。只借用它们的顺序，不借用那一步的停止规则。
   Ground each hypothesis in the architecture model from step 1, so it names a specific mechanism ("defer X off the boot path because it blocks first paint"), not "try memoizing something". For a perf metric, order hypotheses by the performance mantras in step 2 of the Perf issue playbook (`playbooks/perf-issue.md`). Borrow only their order, not that step's stop rule.
5. 循环，每次迭代只验证一个假设：
   Loop, one hypothesis per iteration:
   - 把改动交给一个子代理，使用你配置的 hillclimb 模型（默认 `claude-opus-5-5-xhigh-fast`），并收紧范围。按 Subagents 一节为每项工作挑选子代理的推理等级。监督并评审 diff，而不是自己动手敲（**guard-the-context-window** 原则技能）。当多个独立假设同时进行时，把它们分发给并行的子代理，各自待在自己的 worktree 里（**separate-before-serializing-shared-state** 原则技能）。
     Hand the change to a subagent using your configured hillclimb model (default `claude-opus-5-5-xhigh-fast`) with a tight scope. Pick each subagent's reasoning level for the job, per the Subagents section. Supervise and review the diff rather than typing it (the **guard-the-context-window** principle skill). When several independent hypotheses are live, fan them to parallel subagents, each in its own worktree (the **separate-before-serializing-shared-state** principle skill).
   - 用冻结后的测量装置测改前和改后，并运行回归闸门。
     Measure before and after with the frozen harness, and run the regression gate.
   - 只有指标的变化超过噪声且闸门保持全绿才接受。否则完整回滚这次改动。“也许有用”的小调整不保留。
     Accept only when the metric moves past noise and the gate stays green. Otherwise revert the change in full. A tweak that "might help" is not kept.
   - 每个被接受的修复一个提交，只暂存你改过的文件（`git add <files>`，绝不用 `-A`）。无论保留还是回滚，都要记下那一行。
     One commit per accepted fix, staging only the files you changed (`git add <files>`, never `-A`). Log the row either way, kept or reverted.

   每次迭代都以一次检查收尾，再开始下一次（**sequence-verifiable-units** 原则技能）。如果运行无人值守，只借用自主运行剧本（`playbooks/autonomous-run.md`）的唤醒机制，不借用它的停止规则。

   Each iteration ends in a check before the next begins (the **sequence-verifiable-units** principle skill). If the run is unattended, borrow only the wake mechanism from the Autonomous run playbook (`playbooks/autonomous-run.md`), not its stop rule.
6. 越过第一个平台期。停滞时、连续几次被拒时，转换类别、组合擦肩而过的方案、重读源码，或尝试更激进的做法，再下结论说这座山已经爬完。正确性和简单性排在数字前面。破坏行为的胜利要回滚，能守住数字的简化要保留（**laziness-protocol** 原则技能）。
   Push past the first plateau. On a stall, several rejects in a row, pivot category, combine near-misses, re-read the source, or try something more radical before concluding the hill is climbed. Correctness and simplicity outrank the number. Revert a win that breaks behavior, and keep a simplification that holds the number (the **laziness-protocol** principle skill).
7. 谓词满足时停止；剩下的想法收益微小、不值得其成本时也停止。不要为了达标而放宽谓词，只要还有便宜且没试过的假设就别退出。卡住了就把问题摆出来，不要空转。
   Stop when the predicate is met, or when the remaining ideas are marginal and not worth their cost. Don't relax the predicate to meet it, and don't quit while cheap untried hypotheses remain. If you are stuck, surface it instead of spinning.
8. 按被接受的提交落地的先后顺序堆叠，运行 **发起 PR（Opening a PR）**。
   Run **Opening a PR** with the accepted commits stacked in the order they landed.

**回复（Reply）：** 指标与目标；从基线到最终值及百分比变化；迭代次数（保留与回滚各多少）；每个被接受的修复一行；`decision.tsv` 的路径；如果再往前推，你下一步最想试的想法。

**Reply:** the metric and target, baseline to final with the percent delta, iterations run (kept vs reverted), each accepted fix on one line, the `decision.tsv` path, and the best idea you would try next if pushed further.
