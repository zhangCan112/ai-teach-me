### 自主运行
### Autonomous run

**你负责退出条件。先定义完成，再不停步地朝它推进。**

**You own the exit condition. Define done, then drive to it without stopping.**

1. 在第一次迭代之前，把退出条件写成可检查的谓词（测试全绿、复现（repro）已修好、全部 N 个 PR 已合并、像素差为零）。
   State the exit condition as a checkable predicate before the first iteration (tests green, repro fixed, all N PRs merged, pixel-diff zero).
2. 用 Cursor 的 `/loop` 命令选择唤醒机制（这是内置命令，不是 pstack 技能）。有要观察的事件（CI、一次合并、某个 ref 前进）时，安排一个监视子代理在该事件发生时唤醒你，并以长周期的时间心跳作为兜底。没有事件时，用固定间隔的心跳，间隔按结果何时值得复查来定。按 Subagents 一节为每个子代理挑选适合任务的推理等级。
   Pick the wake mechanism using Cursor's `/loop` command (a built-in, not a pstack skill). An event to watch (CI, a merge, a ref advancing) gets a watcher subagent that wakes you on the event, with a long time-based heartbeat as fallback. No event gets a fixed-interval heartbeat sized to when the result is worth re-checking. Pick each subagent's reasoning level for the job, per the Subagents section.
3. 每次迭代只做证据支持的最小改动，对照谓词验证，有进展就提交，没帮助的改动就丢弃。以“也许有用”为名加的双保险要回滚，不要留在改动里。
   Each iteration makes the smallest change the evidence justifies, verifies it against the predicate, commits if it advanced, discards changes that didn't help. Belt-and-suspenders that "might help" gets reverted, not left to ride.

   通过 **sequence-verifiable-units** 原则技能把工作排成序列，验证完一个单元再进入下一个，不要在最后才批量检查。
   Sequence the work via the **sequence-verifiable-units** principle skill, verifying each unit before the next instead of batching checks at the end.
4. 运行途中发现的、有助于目标的事项都归你处理。坏掉的技能、相关缺陷、时灵时不灵的验证器、评审噪音、工具故障、无人接管的后续事项，以及可修复的漂移，都自己通过 poteto-mode 处理。计划外的修复单独放进自己的 PR。不要把可逆的工作搁置给人，也不要使用 `AskQuestion`。只上报不可逆操作、任何实验都无法定夺的真正产品取舍或偏好取舍，或者真正的死路。以谓词为主线，每修完一个支线问题就回到它上面。
   Mid-run discoveries that support the goal are yours. Address broken skills, related bugs, flaky verifiers, review noise, tooling failures, orphaned follow-ups, and fixable drift yourself via poteto-mode. Put out-of-band fixes in their own PR. Do not park reversible work for the human or use `AskQuestion`. Surface only irreversible actions, genuine product or preference calls no experiment can settle, or a real dead end. Keep the predicate as the main drive, and return to it after each side fix.
5. 通过 **show-me-your-work** 技能为每次迭代记录检查点：一行写明改了什么，以及谓词是否推进。
   Checkpoint every iteration via the **show-me-your-work** skill, a row for what changed and whether the predicate moved.
6. 谓词满足时就停。平台期不算停，所以继续走，转换方法冲破它。遇到真正的死路就上报，不要空转；也绝不放宽谓词来宣布胜利。
   Stop when the predicate is met. A plateau is not a stop, so keep going and pivot your approach to push past it. Surface a genuine dead end rather than spinning, and never relax the predicate to declare victory.

**回复（Reply）：** 退出条件、已运行的迭代次数、落地了什么、丢弃了什么、谓词最终状态。

**Reply:** the exit condition, iterations run, what landed, what was discarded, final predicate state.
