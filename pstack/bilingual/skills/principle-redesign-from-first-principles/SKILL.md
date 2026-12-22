---
name: principle-redesign-from-first-principles
description: "Apply when integrating a new requirement into an existing design."
# description（中文）：在把新需求整合进既有设计时使用。
disable-model-invocation: true
---

# 从第一性原理重新设计
# Redesign From First Principles

整合一项变更时，不要把它硬拧到既有设计上。把这条需求当成从一开始就存在的基础假设，重新设计。

When integrating a change, don't bolt it onto the existing design. Redesign as if the requirement had been a foundational assumption from the start.

- 读所有受影响的文件，理解当前设计
  Read all affected files and understand the current design
- 问一句：“如果我们带着这条新需求从零开始写，会造出什么？”
  Ask: "if we were writing this from scratch with this new requirement, what would we build?"
- 把变更传播到每一处引用：类型、文档、示例、理由说明章节
  Propagate the change through every reference: types, docs, examples, rationale sections
- 通盘考虑整个重新设计，然后增量交付
  Think about the whole redesign, then deliver it incrementally

这是在把变更整合进既有设计时保留选择价值的方法。

This is the method for preserving option value when integrating changes into an existing design.
