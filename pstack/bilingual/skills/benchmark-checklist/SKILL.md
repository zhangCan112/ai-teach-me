---
name: benchmark-checklist
description: "Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happened) before you report or act on it. Use when you run a benchmark or report a speedup or regression you measured."
# description（中文）：在汇报一项性能测量或据此采取行动之前，先审查它（限制因素、调优、上限、错误、可重复性、相关性，以及工作是否真的发生）。当你运行基准测试，或汇报自己测得的加速或性能回退时使用。
disable-model-invocation: true
---

# 基准测试检查清单
# Benchmark checklist

当你给出一个性能数字时使用本技能：一个 PR 的前后对比、性能回退的断言、指标爬坡（hillclimb）的测量装置，或者库或配置的选型。每个问题都要用运行得到的证据来回答，而不是对代码的猜测。

Use this when you produce a performance number: a PR's before and after, a regression claim, a hillclimb harness, or a library or config choice. Answer each question with evidence from a run, not a guess about the code.

如果用户要的只是一个快速的大致估算，跑一次就够了。仍然要检查第 4 问和第 7 问，并说明这只是单次运行。其余问题跳过，除非那次运行看起来不对劲。在多个选项之间做选择，绝不是大致估算。

For a quick ballpark the user asked for, one run is enough. Still check questions 4 and 7, and say that it is one run. Skip the rest unless that run looks wrong. A choice between options is never a ballpark.

## 运行之前
## Before you run anything

- 用你最终要交付的措辞，写下你预期要给出的断言（“导出在 6 万行数据集上 p50 快了 30%”）。下面的问题检验的就是这句话。
  Write down the claim you expect to make, in the words you would ship ("export is 30% faster at p50 on the 60k-row dataset"). The questions test that sentence.
- 阅读测量脚本。记下它给什么计时、统计什么、忽略什么。
  Read the measurement script. Note what it times, counts, and ignores.
- 用 `uptime` 查看平均负载，用 `nproc` 查看核数。如果机器正忙，查明是什么在跑。如果你停不掉它，就让对比双方交替运行，使两边承受同样的噪声，并在报告里说明这一点。
  Check the load average with `uptime` and the core count with `nproc`. If the machine is busy, find out what is running. If you cannot stop it, interleave the sides so both see the same noise, and say so in the report.

## 问题
## The questions

1. **为什么不是翻倍？** 点名限制因素。在一次不用于汇报的运行里做性能剖析，因为剖析器和追踪器会拖慢工作。使用逐进程的 CPU（`top`、`pidstat`）、运行时剖析器（`node --cpu-prof`、`py-spy`、`perf`）、I/O 等待和系统调用计数（Linux 上的 `strace -c`），然后把热点映射回源码。也要盯着负载发生器：如果它先饱和了，你测到的就是负载发生器。如果某项改动没有让数字变化，限制因素能解释原因，所以在判定这项改动没用之前先找到它。
   **Why not double?** Name the limiter. Profile in a run you do not report, because profilers and tracers slow the work down. Use CPU per process (`top`, `pidstat`), a runtime profiler (`node --cpu-prof`, `py-spy`, `perf`), I/O wait, and syscall counts (`strace -c` on Linux), then map the hot spot to source. Watch the load generator too: if it saturates first, you measured the load generator. If a change did not move the number, the limiter explains why, so find it before you call the change useless.
2. **调优了吗？** 每一方都按生产环境的方式运行：release 构建、生产标志和环境变量、批处理与事务设置、连接池、与生产所见一样冷或一样热的缓存，以及相同的版本和数据。如果有一方跑的是默认配置，你比较的是配置，不是实现。如果限制因素本身是一个设置（每行一次提交、debug 构建、缺少索引），就说明那一方没有调优。先调优并重新测量，再挑胜者。如果没法调优，就不要从那次运行里挑胜者。当用户是在挑选要采用什么时，把断言缩小到“今天已发布的代码”解决不了这个问题，因为用户采用的是一个选项，而不是今天的设置。
   **Was it tuned?** Run every side the way production runs it: release builds, production flags and env, batching and transaction settings, connection pools, caches as warm or cold as production sees them, and the same versions and data. If one side runs on defaults, you compared configurations, not implementations. A limiter that is a setting (a commit per row, a debug build, a missing index) means that side is untuned. Tune it and measure again before you pick a winner. If you cannot tune it, do not pick a winner from that run. When the user is choosing what to adopt, narrowing the claim to the code as it ships today does not fix this, because they adopt the option, not today's settings.
3. **突破上限了吗？** 动手算一算。把每秒字节数与磁盘和网络带宽比，把每秒操作数乘以每次操作的成本与你的核数比，把省下的时间与改动那部分原本花的时间比。去掉一个占整次运行 10% 的部分，最多只能让整次运行快约 11%。越过上限的结果，测到的是工作之外的东西，比如缓存、空操作或 bug。
   **Did it break limits?** Do the arithmetic. Compare bytes per second with disk and network bandwidth, operations per second times cost per operation with your cores, and the time saved with the time the changed piece took. Removing a piece that takes 10% of the run can make the run at most about 11% faster. A result past a limit measured something other than the work, such as a cache, a no-op, or a bug.
4. **出错了吗？** 统计失败和非成功响应，并检查输出是否正确，而不只是存在。拒绝往往很快，超时和重试则很慢。如果脚本不统计错误，就把错误计数加上。
   **Did it error?** Count failures and non-success responses, and check that outputs are correct, not just present. Rejections are often fast, and timeouts and retries are slow. If the script does not count errors, add the count.
5. **可复现吗？** 每一方至少运行 5 次，交替进行（A、B、A、B，依此类推），让预热、惰性初始化、缓存和漂移都不偏向任何一方。报告中位数和范围。比运行间波动还小的差距，不算可测量的差异。判断接近时，使用秩和检验或测量装置自带的统计方法。
   **Does it reproduce?** Run each side at least 5 times, alternating (A, B, A, B, and so on) so warmup, lazy initialization, caches, and drift favor neither. Report the median and range. A gap smaller than the run-to-run variation is no measurable difference. When the call is close, use a rank-sum test or the harness's own statistics.
6. **它重要吗？** 任何微观结果旁边，都要测一遍用户实际等待的端到端路径，使用贴近真实的数据规模和并发，并把微观结果作为整条路径的占比来汇报。一个只占请求 1% 的辅助函数，不管它变得多快，最多也只能让请求快 1%。
   **Does it matter?** Next to any micro result, measure the end-to-end path a user waits on, with realistic data sizes and concurrency, and report the micro result as a share of the whole. A helper that takes 1% of a request can make the request at most 1% faster, however fast the helper gets.
7. **它到底发生了吗？** 确认工作确实在计时区间内执行了：请求到达了服务器，行被写入了，字节被读取了，代码使用了结果。惰性代码（没人迭代的生成器、没人 await 的 Promise、JIT 可以丢弃的结果）和超时会为根本没有发生的工作产出数字。
   **Did it even happen?** Confirm the work ran inside the timed region: the request reached the server, the rows were written, the bytes were read, and the code used the result. Lazy code (generators nobody iterates, promises nobody awaits, results the JIT can discard) and timeouts produce numbers for work that never happened.

## 报告
## Report

- 开头先给结论：更快、更慢、没有可测量的差异，还是无定论。
  Lead with the verdict: faster, slower, no measurable difference, or inconclusive.
- 给出数字及其单位、运行次数、范围和限制因素。例如：“p50 41 ms → 33 ms，每方 7 次运行的中位数，改后范围为 32 到 35 ms，受单核 JSON 解析限制。”
  Give the number with its unit, the run count, the range, and the limiter. For example, "p50 41 ms → 33 ms, median of 7 runs per side, range 32 to 35 ms after, bound by JSON parsing on one core."
- 当你声称有差异却点不出限制因素、有一方未调优，或者无法检查第 4 问和第 7 问时，把结论定为无定论。并点名缺口。
  Call the verdict inconclusive when you claim a difference but cannot name the limiter, when a side ran untuned, or when you could not check questions 4 and 7. Name the gap.
- PR 正文只保留一个主要数字。把运行次数、范围和限制因素的证据放进链接的产物或笔记文件。
  Keep a PR body to one primary number. Put the runs, range, and limiter evidence in a linked artifact or notes file.

## 其他性能材料
## Other perf material

- 在 **性能问题**（Perf issue）剧本据此制定计划之前，先审查它的基线，此后的每个数字也都要审查。
  Vet the **Perf issue** playbook's baseline before the playbook plans from it, and every number after that.
- 在 **指标爬坡**（Hillclimb）剧本的测量装置冻结之前先审查它。冻结后的测量装置会打印错误数和工作量计数，这样每次保留或回退都免费检查了第 4 问和第 7 问。
  Vet the **Hillclimb** playbook's harness before it is frozen. The frozen harness then prints error and work counts, so each keep-or-revert checks questions 4 and 7 for free.
