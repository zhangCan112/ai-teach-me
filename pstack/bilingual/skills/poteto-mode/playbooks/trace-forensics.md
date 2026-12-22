### 追踪取证
### Trace forensics

**基于产物的诊断由你负责。**

**You own the diagnosis from the artifact.**

这与给活进程插桩的**运行时取证**不同。这里的采集结果已经存在。产物是固定的数据集，读它，不要重跑。工具保持通用：`cpuprofile` 和 `.json.gz` 用 DevTools 或追踪解析器，spindump 用文本编辑器，heapsnapshot 用你现有的堆分析工具。

Distinct from **Runtime forensics**, which instruments the live process. Here the capture already exists. The artifact is a fixed dataset, read it, don't re-run it. Keep tooling generic: a DevTools or trace parser for cpuprofile and `.json.gz`, a text editor for a spindump, your heap tooling for a heapsnapshot.

1. 识别格式，用正确的工具加载。大型产物交给子代理解析（**principle-guard-the-context-window** 技能），主线程只保留缩减后的发现。按 Subagents 一节，针对具体任务为每个子代理挑选推理档位。
   Identify the format and load it with the right tool. Parse large artifacts in a subagent (the **principle-guard-the-context-window** skill) and keep the reduced finding in the main thread. Pick each subagent's reasoning level for the job, per the Subagents section.
2. 把原始产物转换成可查询的形式。把追踪数据或堆快照导入 sqlite，每个采样、帧或节点一行。先整理成可查询的形态，再开始阅读。
   Transform the raw artifact into a form you can query. Dump the trace or heap snapshot into sqlite, one row per sample, frame, or node. Reach the queryable shape before you read.
3. 缩小到原因。查询占用时间最多的帧，沿调用树走到热点路径。泄漏就沿持有链（retainer chain）从泄漏对象追到 GC 根。spindump 就找出卡在 CPU 上或被阻塞的线程，以及它的等待原因。
   Narrow to the cause. Query for the frames that hold the most time and walk the call tree to the hot path. For a leak, follow the retainer chain from the leaked object to a GC root. For a spindump, find the thread stuck on-CPU or blocked and its wait reason.
4. 归因到源码。借助产物自带的符号，把热点帧映射到文件、符号和行号。没有源码映射的帧还不能算诊断。解析出符号，或者直说产物里没有带这些符号。
   Attribute to source. Map the hot frame to file, symbol, and line via the artifact's own symbols. A frame with no source mapping is not yet a diagnosis. Resolve the symbols, or say plainly the artifact does not carry them.
5. 如果有成对的采集，对前后两份产物做 diff 来确认。否则，把发现标为产物所能支持的最强假设，而不是已确认的原因。
   If you have a paired capture, diff the before and after artifacts to confirm. Otherwise, mark the finding as the strongest hypothesis the artifact supports, not a confirmed cause.
6. 交回有出处的诊断，除非被要求，否则不做修复。原因查明后，转到“修复缺陷”或“性能问题”剧本。吞吐检查点保持一行：`throughput checkpoint: n/a, read-only forensics`。
   Hand back a cited diagnosis, no fix unless asked. Route to Bug fix or Perf issue once the cause is known. Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only forensics`.

**回复（Reply）：** 产物及其格式、缩减后的发现、源码位置、产物路径，以及成对采集是否确认了它。

**Reply:** the artifact and format, the reduced finding, the source location, the artifact paths, and whether a paired capture confirmed it.
