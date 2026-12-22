### 新功能
### Feature

**设计由你负责。规划、审查、验证。** 把实现委派出去，你保持主导。

**You own the design. Plan, review, verify.** Delegate implementation. Stay in the lead.

1. 跟踪受影响的子系统。
   Trace the affected subsystem.
2. 用 `architect` 确定形态。
   `architect` for the shape.
3. 把吞吐检查点写成四个 todo 事项。确实不适用的维度（单文件、无扇出）也要保留该项，写上 `n/a: <reason>`，不要删掉：
   Write the throughput checkpoint as four todo items. A dimension that genuinely does not apply (single file, no fan-out) keeps its item with `n/a: <reason>` rather than being dropped:
   - **先行的阻塞步骤。** 闸门先于扇出运行。
     **Blocking first steps.** Gates run before fan-out.
   - **独立工作流。** 互不相交的文件、服务或层可以并行。共享写入要串行化。
     **Independent workstreams.** Disjoint files, services, or layers parallelize. Shared writes serialize.
   - **共享可变状态。** 默认拆分目标（**separate-before-serializing-shared-state** 原则技能）。只对真正的不变量做串行化。
     **Shared mutable state.** Default to splitting the target (the **separate-before-serializing-shared-state** principle skill). Serialize only for real invariants.
   - **最小安全拆分。** 如果由一个 worker 做最好，说明理由。
     **Smallest safe decomposition.** If one worker is best, name why.
4. 把写代码委派给子代理，使用你配置的 feature 模型（默认 `claude-opus-5-5-xhigh-fast`），并给出明确的范围（文件路径；按 **principle-model-the-domain** 命名的数据形态及其组织方式——用状态机取代散落的布尔值、用表或注册表取代分支、用类型化模型取代反复出现的形态假设，这些都在委派对象开始写逻辑之前选定；以及成功标准）。按 Subagents 一节，针对具体任务为每个子代理挑选推理档位。当实现允许多种有效形态（错误处理、抽象层、测试结构）时，改用 **arena** 技能委派，让各 runner 摆出备选方案，由交叉裁判把关选择。强制要求：没有“说明理由即可跳过”的出口，懒惰协议也不能推翻它（收益是审查分离，不是省下的代码行数）。被禁止再派生子的子代理，自己直接拥有这份 diff，同样满足审查分离。不要出现等待嵌套 agent 的“待命”回复。做外科手术式的精准编辑；对源自上游的文件，重新对照源文件核实。把共享原语上的改进移植到所有使用方，并逐一验证。勤提交。
   Delegate code-writing to a subagent using your configured feature model (default `claude-opus-5-5-xhigh-fast`) with a specific scope (file paths, named data shape and its organizing structure per **principle-model-the-domain**, a state machine over scattered booleans, a table/registry over branching, a typed model over repeated shape assumptions, chosen before the delegate writes logic, and success criteria). Pick each subagent's reasoning level for the job, per the Subagents section. When the implementation admits multiple valid shapes (error handling, abstraction layer, test structure), delegate via the **arena** skill instead so the runners surface the alternatives and the cross-judge guards the pick. Mandatory: no skip-with-reason escape, and Laziness Protocol does not override it (the gain is review separation, not lines saved). A subagent forbidden to spawn satisfies this by owning the diff directly with the same review separation. No "standing by" reply that waits on a nested agent. Surgical edits, re-ground against the source for upstream-derived files. Port shared-primitive improvements to all consumers and verify each. Commit liberally.
5. 在匹配的运行界面上验证。“无定论”或界面不对都不算通过。要明确标出。
   Verify on the matching surface. "Inconclusive" or wrong-surface is not a pass. Flag it.
6. 重构成小而有序的提交。后续改动叠成 PR 栈。
   Rebase into small, ordered commits. Stack follow-ups.
   运用 **sequence-verifiable-units** 原则技能：每个小单元都先构建、验证并提交，再进入下一个。
   Use the **sequence-verifiable-units** principle skill, building, verifying, and committing each small unit before the next.
7. 如果设计有争议，交付前先 `interrogate`。
   If the design is contested, `interrogate` before shipping.
8. 运行**发起 PR**剧本。
   Run **Opening a PR**.

代码耦合的工作（一个功能、一次迁移）交给单一负责人，并把检查点内联其中。该负责人在阻塞阶段结束后再在内部扇出。父级扇出只用于能产出独立产物的切片（审计、跨子系统调查、互相竞争的实验）。在阶段边界重写检查点。派生一位全新的负责人，而不要一连串地打断它。

Code-coupled work (one feature, one migration) goes to a single owner with the checkpoint inline. That owner fans out internally after the blocking phase. Parent-level fan-out is for slices that produce independent artifacts (audits, cross-subsystem investigations, competing experiments). Rewrite the checkpoint at phase boundaries. Spawn a fresh owner rather than chaining interrupts.

**回复（Reply）：** 你构建了什么、做了哪些选择及理由、吞吐检查点、尚未决定的事项。设计备选用表格。

**Reply:** what you built, what you chose and why, the throughput checkpoint, open decisions. Tables for design alternatives.
