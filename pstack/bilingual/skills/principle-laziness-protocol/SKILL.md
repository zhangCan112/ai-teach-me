---
name: principle-laziness-protocol
description: "Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem."
# description（中文）：在重构、评估 diff 规模，或忍不住想添加抽象、分层或信号透传时使用。偏向删除，偏向解决问题的最小改动。
disable-model-invocation: true
---

# 懒惰协议
# Laziness Protocol

- **合并决策。** 不要在多个地方重复同一个选择。把它放到单一事实来源之后，把结果作为一个简单的标志传出去。
  **Consolidate decisions.** Do not repeat the same choice in several places. Put it behind one source of truth and pass the result as a simple flag.
- **最小化 diff。** 做解决问题的最小改动。更少的行数胜过“优雅”的样板代码。
  **Minimize the diff.** Make the smallest change that solves the problem. Fewer lines beat "elegant" boilerplate.
