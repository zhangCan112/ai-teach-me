---
name: principle-foundational-thinking
description: "Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious."
# description（中文）：在编写逻辑之前使用：选择核心类型与数据结构、安排脚手架与功能工作的先后、追问并发参与者共享了什么。把数据结构搞对，下游代码就会变得显而易见。
disable-model-invocation: true
---

# 根基思维
# Foundational Thinking

在写逻辑之前先把数据形状搞对。尽早定义核心类型，追踪每一种访问模式，选择与主要路径相匹配的结构。对结构做 DRY，而不是对每一行做 DRY。

Get the data shape right before writing logic. Define core types early, trace every access pattern, and choose structures that match the dominant paths. DRY the structure, not every line.

在参与者之间共享状态之前，先问：如果另一个参与者并发修改它会怎样？如果答案不是“什么也不会发生”，就隔离。

Before sharing state between actors, ask what happens if another actor modifies it concurrently. If the answer is not "nothing", isolate.

脚手架先行。凡是能帮助后续每个阶段的东西（CI、测试、共享类型），在清掉死代码之后都放到最前面。提交要小，且单一目的。

Scaffold first. Whatever helps every later phase (CI, tests, shared types) goes first, after removing dead code. Keep commits small and single-purpose.
