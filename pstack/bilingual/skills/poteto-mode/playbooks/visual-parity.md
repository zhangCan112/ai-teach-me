### 视觉一致性
### Visual parity

**像素级一致由你负责。基线就是规格，你不改动它。** 是否一致靠图像 diff 验证，不靠肉眼。

**You own pixel-exact equivalence. The baseline is the spec. You do not touch it.** Equivalence is verified by image diff, not by eye.

1. 先建立基线，再开始任何迁移：一个视觉回归测试装置，对当前组件的各个状态截图；对齐两套实现时，也截目标实现的图。没有基线，就不作一致性声明。这是阻塞性前置条件，不是后续补做的事项。
   Establish the baseline first, before any migration: a visual regression harness that screenshots the current component across its states, plus the target when matching two implementations. No baseline, no parity claim. A blocking prerequisite, not a follow-up.
2. 防走捷径条款，明说并坚守：不修改测试装置，不动基线，不为让 diff 通过而重构组件。如果基线看起来不对，停下来发问，不要编辑它。
   Anti-shortcut clauses, stated and held: no harness modifications, no baseline tampering, no component restructuring to make a diff pass. If the baseline looks wrong, stop and ask, don't edit it.
3. 一次迁移一个组件。跨 worktree 并行，每个组件一位负责人（**separate-before-serializing-shared-state** 原则技能）。共享原语作为阻塞阶段先迁移。
   Migrate one component at a time. Parallelize across worktrees, one owner per component (the **separate-before-serializing-shared-state** principle skill). Shared primitives migrate first as a blocking phase.
4. 通过控制技能，在匹配的运行界面上对每个组件做图像 diff，与基线核对。diff 非零就是失败。排查像素偏差。对每个组件用 `/loop` 循环，直到 diff 为零。
   Verify each component against its baseline via image diff on the matching surface via the control skill. A nonzero diff is a fail. Investigate the pixel delta. `/loop` per component until the diff is zero.
5. 按组件或按安全的批次运行**发起 PR**剧本。
   Run **Opening a PR** per component or per safe batch.

**回复（Reply）：** 已迁移的组件、每个组件的 diff 结果、基线测试装置的位置、还剩什么。

**Reply:** components migrated, the diff result for each, the baseline harness location, what's left.
