---
name: principle-separate-before-serializing-shared-state
description: "Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant."
# description（中文）：当并发参与者可能写同一个文件、分支、键或状态对象时使用。先消除共享；只有当单一共享写入者确实是硬性不变量时，才从结构上串行化。
disable-model-invocation: true
---

# 先分离，再串行化共享状态
# Separate Before Serializing Shared State

当并发参与者可能写同一个文件、分支、键或对象时，先问：它们是需要一个共享对象，还是在发布相互独立的事实。默认给每个参与者自己的文件、键、分支或状态目录，只在读取状态的地方合并。两个 worker 各自往同一个 `state.json` 里写自己的字段，仍然是共享修改。

When concurrent actors might write the same file, branch, key, or object, first ask whether they need one shared object or are publishing independent facts. Default to giving each actor its own file, key, branch, or state directory, and merge only where the state is read. Two workers writing their own field into one `state.json` is still shared mutation.

只有当单一共享写入目标确实是硬性不变量时，才从结构上串行化访问（锁文件、单一写入者、顺序阶段、compare-and-swap）。指令不是并发控制，“我们需要一把锁”是一种异味，要先检查。

Only when one shared write target is a real invariant, serialize access structurally (a lockfile, a single writer, sequential phases, compare-and-swap). Instructions are not concurrency control, and "we need a lock" is a smell to check first.
