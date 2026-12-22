---
name: principle-sequence-verifiable-units
description: "Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer."
# description（中文）：适用于多步骤工作（批量清扫、迁移、一连串相似编辑），也适用于你如何堆叠提交和 PR。把工作拆成小单元，每个单元都以可验证的状态结束，进入下一个之前先检查当前这个，并安排好交付顺序，让这一串变更本身能向评审者证明自己。
disable-model-invocation: true
---

# 把工作切成可验证单元
# Sequence work into verifiable units

把工作排成一个个小单元，每个单元都以可检查的状态结束；当前单元没变绿，就不要前进。

Order work as small units that each end in a state you can check, and do not advance until the current one is green.

在批量清扫、迁移或一连串相似编辑中，每个单元都是一个括号：已知良好的状态、一次改动、运行检查、继续。即使由工具执行编辑，也要运行每个单元的检查。

In a sweep, migration, or run of similar edits, each unit is a bracket: known-good state, one change, run the check, proceed. Run the per-unit check even when a tool does the edits.

按能证明这项工作的顺序交付：先交失败的测试，再交修复。先减，再重塑。先留基线，再做处理。每个提交各自独立落地。

Deliver in the order that proves the work: the failing test first, then the fix. The subtraction before the reshape. The baseline before the treatment. Each commit lands on its own.
