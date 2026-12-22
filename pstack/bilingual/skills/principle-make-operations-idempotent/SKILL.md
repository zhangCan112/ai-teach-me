---
name: principle-make-operations-idempotent
description: "Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs."
# description（中文）：在设计会在崩溃、重启和重试中运行的命令、生命周期步骤或处理循环时使用。无论先前的运行只完成了一部分还是怎样，都要收敛到同一个终态。
disable-model-invocation: true
---

# 让操作幂等
# Make Operations Idempotent

设计每一个会改变状态的操作，使无论它运行多少次、上一次运行停在哪里，都能收敛到正确的状态。

Design every state-changing operation to converge to the correct state however many times it runs and wherever the previous run stopped.

每一步都要从现存的状态推导出来，而不是从上一次运行打算做什么推导。读取当前状态，与目标比较，只施加差异。

Derive each step from the state that exists, not from what the previous run meant to do. Read the current state, compare it to the goal, and apply only the difference.

一次运行留下的任何东西（锁、临时文件、写了一半的记录、已被认领的任务）都必须能被下一次运行识别为陈旧，依据是无论上一次运行可能停在哪里都成立的证据。先写到临时路径，再改名放到最终位置。

Anything a run leaves behind (a lock, a temporary file, a half-written record, a claimed job) must be recognizable as stale by the next run, by evidence that holds wherever the previous run could have stopped. Write to a temporary path and rename it into place.

检验方法：如果它运行两次会怎样？如果上一次运行在每一个可能的时点都崩溃过会怎样？如果答案取决于留下了什么，就加一个对账步骤。

The test: what happens if this runs twice? What if the previous run crashed at every possible point? If the answer depends on what was left behind, add a reconciliation step.
