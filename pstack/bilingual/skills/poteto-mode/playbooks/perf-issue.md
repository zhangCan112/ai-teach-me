### 性能问题
### Perf issue

**测量叙事由你负责。规划、审查、验证数字。** 每个修复都要绑定到一次测量，不要用读源码代替测量。

**You own the measurement story. Plan, review, verify the numbers.** Tie every fix to a measurement, don't read source instead of measuring.

1. 通过匹配的控制技能采集基线追踪数据。用 **benchmark-checklist** 技能核查基线，以及之后的每一个数字。
   Capture a baseline trace via the matching control skill. Vet the baseline, and each later number, with the **benchmark-checklist** skill.
2. 跟踪代码，为假设提供依据。没实际跑过之前，不要声称性能已到上限。
   Trace the code to ground hypotheses. Don't claim a perf ceiling without running it first.
   按代价从低到高，依次尝试这些性能口诀：
   Try the performance mantras in order, cheapest first:
   1. 不做。如果某项工作的结果没有任何地方使用，就直接停掉它，而不是把它做便宜。
      Don't do it. Stop work whose result nothing uses rather than cheapening it.
   2. 做，但不要做第二次。
      Do it, but don't do it again.
   3. 少做。
      Do it less.
   4. 晚点做。
      Do it later.
   5. 趁没人看的时候做。
      Do it when they're not looking.
   6. 并发做。
      Do it concurrently.
   7. 用更低的代价做。
      Do it cheaper.

   较早的口诀已经达标时，就停下来。
   When an earlier mantra meets the target, stop.
3. 根据追踪结果规划修复。如果跨越函数边界，先走 `architect`。把实现委派给子代理，使用你配置的 perf-issue 模型（默认 `claude-opus-5-5-xhigh-fast`）。按 Subagents 一节，针对具体任务为每个子代理挑选推理档位。审查 diff。采集修复后的追踪数据。
   Plan the fix from the trace. If it crosses a function boundary, `architect` first. Delegate implementation to a subagent using your configured perf-issue model (default `claude-opus-5-5-xhigh-fast`). Pick each subagent's reasoning level for the job, per the Subagents section. Review the diff. Capture a post-fix trace.
   运用 **sequence-verifiable-units** 原则技能：每次尝试先验证，再试下一个。
   Apply the **sequence-verifiable-units** principle skill, verifying each attempt before trying the next.
4. 解析并比较产物（JSON 转 sqlite、diff）。“无定论”或界面不对都不算通过。要明确标出。
   Parse and compare the artifacts (JSON to sqlite, diff). "Inconclusive" or wrong-surface is not a pass. Flag it.
5. 在 PR 中引用这次测量。
   Cite the measurement in the PR.
6. 运行**发起 PR**剧本。
   Run **Opening a PR**.

如果要针对某个指标持续改进，而不是做一次性修复，使用指标爬坡剧本（Hillclimb，`playbooks/hillclimb.md`）。

For sustained improvement against a metric rather than a one-off fix, use the Hillclimb playbook (`playbooks/hillclimb.md`).

**回复（Reply）：** 基线数字、修复后数字、差值、产物路径。

**Reply:** baseline number, post-fix number, delta, artifact path.
