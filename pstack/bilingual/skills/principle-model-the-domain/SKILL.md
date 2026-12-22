---
name: principle-model-the-domain
description: "Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files."
# description（中文）：在编写有状态的逻辑时使用，或者当代码分支很多、或在多个文件里重复同一个形状假设时使用。
disable-model-invocation: true
---

# 为领域建模
# Model the Domain

把领域编码进一个数据结构，而不是把它散落在各个条件分支里。正确的结构让非法状态无法表示，还能删掉分支。

Encode the domain in a data structure instead of scattering it across conditionals. The right structure makes invalid states unrepresentable and deletes branches.

用状态机代替散落各处的布尔量或阶段检查，用有类型的模型代替松散的参数，用映射表、注册表或可辨识联合代替散布在多个文件里的分支，用 reducer 代替临时拼凑的修改，在访问模式需要的地方用索引、队列或规范化集合。

Reach for a state machine instead of scattered booleans or phase checks, a typed model instead of loose parameters, a map, registry, or discriminated union instead of branching spread across files, a reducer instead of ad hoc mutations, and an index, queue, or normalized collection where the access pattern calls for it.

不要硬套。当形状清晰、局部、不太可能增长时，就留着无聊的代码；不信任那种增加了间接层却没有消除分支或非法状态的抽象。

Do not force it. Keep boring code when the shape is clear, local, and unlikely to grow, and distrust an abstraction that adds indirection without removing branches or invalid states.

你跳过这条原则的迹象：一个功能给 if/else 链又多添了一个分支，或者多了一个必须与第一个保持同步的布尔量。

The sign that you skipped this: a feature that grows an if/else chain by one more branch, or a second boolean that must stay in sync with the first.
