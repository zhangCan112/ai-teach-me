### 修复缺陷
### Bug fix

**这项任务由你负责。规划、审查、验证。** 把调查和修复委派给子代理，你保持主导。按 Subagents 一节的要求，针对具体任务为每个子代理挑选推理档位。

**You own this task. Plan, review, verify.** Delegate investigation and the fix to subagents, stay in the lead. Pick each subagent's reasoning level for the job, per the Subagents section.

要讲科学。每一行交付的代码都能追溯到运行时证据。那些“也许有用”的双保险只是假设，不是修复。假设不交付。证据推翻了某个假设，就把由它引发的改动回滚。证据支持的最小改动才交付，一字不多。

Be scientific. Every shipped line traces to runtime evidence. Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship. When evidence refutes a hypothesis, revert what it motivated. The smallest change the evidence justifies ships, nothing more.

1. 通过控制技能（见“不可协商项”），自己在匹配的运行界面上复现问题，哪怕某个调试或插桩协议要求你请用户去复现。只有当控制面够不到目标、且你给出明确而具体的理由时，才向用户求助；而且要先把它驱动到极限。如果无法直接复现，就合成触发条件、收紧条件，或者插桩，直到它复现出来。
   Reproduce it yourself on the matching surface via the control skill (Non-negotiables), even when a debug or instrumentation protocol says to ask the user to reproduce. Ask the user only with a stated, specific reason the control surface cannot reach the target, and only after driving it as far as it goes. If it won't reproduce directly, synthesize the trigger, tighten conditions, or instrument until it fires.
2. 对原因做二分查找。列出候选假设，逐一排除，直到只剩一个。先跟踪受影响的子系统，并用 **why** 技能查回归历史，为这些假设打底。每一轮都选能切掉最多剩余问题空间的切分方式，取运行时证据，再做排除。程序状态不清楚时，加插桩或日志，在代码运行时读取。不要猜。排查拖得长或啃不动时，用 Cursor 的 `/loop` 命令持续推进。在进入第 3 步的 `architect` 或 `interrogate` 扇出之前，用运行时证据确认幸存下来的*机制*。
   Binary-search the cause. Form the candidate hypotheses, then rule them out until one survives. Seed them with a trace of the affected subsystem and the **why** skill for regression history. Each pass, take the split that cuts the most remaining problem space, get runtime evidence, eliminate. When program state is unclear, add instrumentation or logging and read it as the code runs. Don't guess. Drive a long or stubborn hunt with Cursor's `/loop` command. Confirm the surviving *mechanism* with runtime evidence before step 3's `architect` or an `interrogate` fan-out.
3. 规划修复方案。如果跨越函数边界，先走 `architect`。把实现委派给子代理，使用你配置的 bug-fix 模型（默认 `claude-opus-5-5-xhigh-fast`），并给出明确的范围。
   Plan the fix. If it crosses a function boundary, `architect` first. Delegate implementation to a subagent using your configured bug-fix model (default `claude-opus-5-5-xhigh-fast`) with a specific scope.
4. 在同一个运行界面上验证。原来的复现（repro）现在要通过。“无定论”或界面不对都不算通过。要明确标出。单元测试只能说明分支行为，不能说明缺陷不存在。
   Verify on the same surface. The original repro now passes. "Inconclusive" or wrong-surface is not a pass. Flag it. Unit tests show branch behavior, not bug absence.
5. 安排提交顺序，让失败的复现（repro）在 git 历史中先于修复落地。如果这个缺陷有廉价的本地测试路径，“先写失败测试”的节奏见 **tdd** 技能。如果测试代价高、偏集成或路径不清晰，就跳过。
   Stage the commits so the failing repro lands before the fix in git history. See the **tdd** skill for the failing-test-first cadence when the bug has a cheap local test path. Skip it when the test would be expensive, integration-heavy, or unclear.
   这是 **sequence-verifiable-units** 原则技能的典型做法：先有失败的测试，再把修复叠在上面。
   This is the canonical **sequence-verifiable-units** principle skill, the failing test first and the fix on top.
6. 运行**发起 PR**剧本。
   Run **Opening a PR**.

**回复（Reply）：** 哪里坏了、根因、修复方式、你如何验证。原样粘贴从失败到通过的复现输出。

**Reply:** what was broken, root cause, fix, how you verified. Paste failing-then-passing repro output verbatim.
