---
name: principle-guard-the-context-window
description: "Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads."
# description（中文）：当上下文快满时使用：大输出、长文件、重复读取、并行分发规划。把批量工作交给子代理；主线程里保留摘要，而不是原始负载。
disable-model-invocation: true
---

# 守住上下文窗口
# Guard the Context Window

**为什么：** 上下文溢出会降低推理质量，产生压缩伪影，并让进展停滞。

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**模式：**

**Pattern:**

- **控制阶段规模并限定范围。** 限制每个阶段的文件数，设定轮次预算，把机制成本算进去。
  **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.
