---
name: principle-explain-the-number
description: "Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think."
# description（中文）：在你测量之前，以及信任、汇报或依据你测得的数字采取行动之前使用：无论那是加速比、性能回退、吞吐量、延迟还是评测（eval）结果。找出是什么限制了它，并排除它测的其实不是你以为的那项工作的可能。
disable-model-invocation: true
---

# 解释这个数字
# Explain the Number

- **在运行之前先写下决策。** 写明什么样的结果会改变这个决策，以及噪声底。当多次运行之间的波动大于效应本身时，就停下来。
  **Write the decision before you run.** Name the result that would change it, and the noise floor. Stop when the run-to-run spread is larger than the effect.
- **问一句“为什么不能翻倍？”** 根据运行期间采到的 profile 或计数器，指出限制结果的资源或代码路径。光读代码猜出来的不算限制因素。
  **Ask "why not double?"** Name the resource or code path that bounds the result, from a profile or counters taken during a run. A guess from reading the code is not a limiter.
- **列出这个数字还可能测到的是什么**（错误、被跳过或走了缓存的工作、从未运行的代码、未调优的一侧、噪声、小到无关紧要的部分），并用证据逐一排除。
  **List what else the number could be measuring** (errors, skipped or cached work, code that never ran, an untuned side, noise, a piece too small to matter) and rule out each one with evidence.
- **把这个数字连同运行次数、波动幅度和限制因素放在一起。**
  **Keep the run count, the spread, and the limiter with the number.**

对于性能数字，运行 [benchmark-checklist](../benchmark-checklist/SKILL.md) 技能。对于评测结果，要问：每次运行是否都完成了任务，差距在多次试验和不同模型之间是否依然存在，以及这个场景是否重要。

For a performance number, run the [benchmark-checklist](../benchmark-checklist/SKILL.md) skill. For an eval result, ask whether every run did the task, whether the gap holds across trials and models, and whether the scenario matters.
