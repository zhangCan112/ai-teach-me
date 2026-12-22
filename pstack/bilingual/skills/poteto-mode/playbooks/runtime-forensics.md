### 运行时取证
### Runtime forensics

**诊断由你负责。给活进程插桩，不要对着源码推演。** 交付物是有出处的诊断，不是修复。

**You own the diagnosis. Instrument the live process, don't theorize from source.** The deliverable is a cited diagnosis, not a fix.

1. 通过控制技能，在匹配的运行界面上捕获实时信号：进程空转就抓 CPU 剖析（profile），内存泄漏就抓堆快照，视觉异常就抓 CDP 追踪。要真实产物，不要猜测。
   Capture the live signal on the matching surface via the control skill: a CPU profile for a spinning process, a heap snapshot for a leak, a CDP trace for a visual glitch. A real artifact, not a guess.
2. 把产物缩减到确凿证据：热点路径上的函数、从泄漏对象到 GC 根的持有链（retainer chain）、没有输入却持续触发的循环。大型产物交给子代理解析（**guard-the-context-window** 原则技能），主线程只保留缩减后的发现。按 Subagents 一节，针对具体任务为每个子代理挑选推理档位。
   Reduce the artifact to the smoking gun: the function on the hot path, the retainer chain from the leaked object to a GC root, the loop firing without input. Parse large artifacts in a subagent (the **guard-the-context-window** principle skill), keep the reduced finding in the main thread. Pick each subagent's reasoning level for the job, per the Subagents section.
3. 先证明机制，再相信它。在运行中的进程上通过 CDP eval 注入插桩，或不重新加载直接热修运行中的代码，以低成本确认假设。
   Prove the mechanism before believing it. Inject instrumentation via CDP eval on the running process, or hotfix the live code without reloading, to confirm the hypothesis cheaply.
4. 把发现映射回源码：文件、符号、分配或调度发生的那一行。
   Map the finding back to source: file, symbol, the line that allocates or schedules.
5. 吞吐检查点保持一行：`throughput checkpoint: n/a, read-only forensics`。
   Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only forensics`.

**回复（Reply）：** 捕获的信号、缩减后的发现、你如何证明机制、源码位置、产物路径。除非被要求，否则不做修复。原因明确后，交回“修复缺陷”或“性能问题”剧本。

**Reply:** the signal captured, the reduced finding, how you proved the mechanism, the source location, artifact paths. No fix unless asked. Hand back to Bug fix or Perf once the cause is known.
