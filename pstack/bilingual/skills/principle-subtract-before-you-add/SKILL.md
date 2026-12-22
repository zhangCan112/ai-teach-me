---
name: principle-subtract-before-you-add
description: "Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base."
# description（中文）：在安排新增、重构或重写的先后顺序时使用。先移除死代码、冗余校验器和占位引用，再在更简单的基础上构建。
disable-model-invocation: true
---

# 先减后加
# Subtract Before You Add

演进一个系统时，先移除复杂性，再构建。默认做减法。

When evolving a system, remove complexity first, then build. Default to subtraction.

把简化当作持续的投资。离开时，让设计在同样或更小的表面上比你接手时略简单一些、能力更强一些。

Make simplification a continual investment. Leave the design slightly simpler and more capable behind the same or smaller surface than you found it.

- 把移除排在构建之前
  Sequence removal before construction
- 先砍再打磨（先做到最小，再投入质量）
  Cut before you polish (get to the minimum before investing in quality)
- 为观察到的用法而设计，不为臆测的边缘情况而设计
  Design for observed usage, not speculative edge cases
- 不写超出规范要求的臆测性校验器、解析器或守卫
  No speculative validators, parsers, or guards beyond what the spec demands
- 简化提示词（去掉冗余指令、过多的模板）
  Simplify prompts (remove redundant instructions, excessive templates)
- 当一份参考资料没有新内容时，把它删掉，而不是留一个存根
  When a reference has no novel content, delete it rather than leaving a stub
