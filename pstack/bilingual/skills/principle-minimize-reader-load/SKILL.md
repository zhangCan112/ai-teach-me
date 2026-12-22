---
name: principle-minimize-reader-load
description: "Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope."
# description（中文）：在评审或塑造难以追踪的代码时使用。数一数从问题到答案之间隔了几层，以及读者脑子里要装多少隐藏状态；折叠只有一个调用者的包装器，缩小可变作用域。
disable-model-invocation: true
---

# 最小化读者负担
# Minimize Reader Load

读者负担是读者理解代码时必须付出的劳动。它有两条相互独立的轴：从问题追踪到答案所需的层数，以及要记在脑子里的隐藏状态或可变状态。两者都要守住。

Reader load is the work a reader must do to understand code. It has two independent axes: layers to trace between the question and the answer, and hidden or mutable state to hold in their head. Guard both.

- 折叠只负责转发的层：只有一个调用者的包装器、没有第二个实现的适配器、透传方法。把它们内联掉。
  Collapse layers that only forward: wrappers with one caller, adapters with no second implementation, pass-through methods. Inline them.
- 缩小状态作用域：返回值优先于可变修改，局部变量优先于字段，字段优先于模块状态，模块状态优先于全局变量。用推导代替同步。
  Shrink state scope: returns over mutations, locals over fields, fields over module state, module state over globals. Derive instead of sync.
- 不变量只在边界处命名一次，不要在每个消费者那里重复。
  Name an invariant once at the boundary, not in every consumer.

检验方法：一个新读者能在 30 秒内回答“X 从哪来？”和“什么能改 X？”吗？如果不能，就砍层或砍状态。

The test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? If not, cut layers or cut state.
