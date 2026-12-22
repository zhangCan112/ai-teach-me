### 重构
### Refactoring

**契约由你负责。结构可以变，行为不能变。** 它与增加行为的“新功能”剧本、纠正行为的“修复缺陷”剧本不同。

**You own the contract. The structure changes. The behavior does not.** Distinct from Feature, which adds behavior, and Bug fix, which corrects it.

如果清理过程中发现了缺失的功能或真正的缺陷，把它拆出来，先对照锁定的契约交付结构改动。允许重新设计，但要点明它，并转给“新功能”剧本。大型或跨领域的结构工作归 **figure-it-out** 技能。本剧本负责聚焦到中等规模的改动。

If the cleanup reveals a missing feature or a real bug, split it out and ship the structural change first against the pinned contract. A redesign is allowed, but name it and route to Feature. Large or cross-cutting structural work belongs to the **figure-it-out** skill. This playbook is the focused-to-medium change.

1. 先锁定行为契约。跟踪受影响的子系统以弄清契约，然后在任何结构调整之前，写出刻画测试（characterization test）、快照或等价性测试装置，把当前行为捕获下来。如果该区域没有测试覆盖，先写锁定基准，再动结构。类型检查和 lint 不算锁定。
   Pin the behavior contract first. Trace the affected subsystem to learn the contract, then write a characterization test, snapshot, or equivalence harness that captures current behavior before any structure moves. If the area has no coverage, write the pin before touching structure. Type check and lint are not a pin.
2. 按 **principle-model-the-domain** 点明代码缺失的结构。形态已经清晰且局部时，无聊的代码就留着。重塑必须删掉分支或非法状态，而不是增加间接层。
   Name the structure the code is missing per **principle-model-the-domain**. Boring code stays when the shape is already clear and local. The reshape must delete branches or invalid states, not add indirection.
3. 点明目标形态。说清楚如果今天从零构建，模块布局、类型和调用图应该是什么样（**principle-foundational-thinking**、**principle-redesign-from-first-principles**）。如果目标跨越函数边界，在动手前先运行 **architect** 技能定形态。
   Name the target shape. State what the module layout, types, and call graph should be if built today (**principle-foundational-thinking**, **principle-redesign-from-first-principles**). If the target crosses a function boundary, run the **architect** skill for the shape before the move.
4. 先减后加。在引入新形态之前，删掉死代码、折叠只有一个调用方的包装、去掉冗余校验器、清除孤儿引用（**principle-subtract-before-you-add**）。能到达目标形态的最小改动才交付（**principle-laziness-protocol**）。那些“也许有用”的投机性清理要回滚。
   Subtract before you add. Delete dead code, collapse one-caller wrappers, drop redundant validators, and remove orphan references before introducing the new shape (**principle-subtract-before-you-add**). The smallest change that reaches the target shape ships (**principle-laziness-protocol**). A speculative cleanup that "might help" gets reverted.
5. 以小步、保持行为不变的方式推进，每一步都让锁定基准保持通过。重塑 API 时，在同一波里迁移所有调用方并删除旧 API（**principle-migrate-callers-then-delete-legacy-apis**）。不留兼容垫片，不留新旧并行的路径。每次重命名都对照实际文件抽查。重命名会悄无声息地漏掉字符串、文档文字和反向引用中的用法。把机械性编辑委派给子代理，使用你配置的 refactoring 模型（默认 `claude-opus-5-5-xhigh-fast`），并给出明确范围（文件路径、要改的名字、要保持的行为）。按 Subagents 一节，针对具体任务为每个子代理挑选推理档位。
   Move in small behavior-preserving steps, each keeping the pin green. For API reshapes, migrate every caller and delete the old API in the same wave (**principle-migrate-callers-then-delete-legacy-apis**). No compatibility shims, no parallel old-and-new paths. Spot-check every rename against the actual files. Renames silently miss usages in strings, prose, and back-references. Delegate the mechanical edits to a subagent using your configured refactoring model (default `claude-opus-5-5-xhigh-fast`) with a specific scope (file paths, the names being moved, the behavior to hold). Pick each subagent's reasoning level for the job, per the Subagents section.
6. 在真实产物上证明行为未变，而不是“能编译”（**principle-prove-it-works**）。较大规模的重塑要跑等价性检查：用脚本对比新旧输出、把录下的基线在新代码上回放，或经由相关控制技能在匹配的运行界面上做一次冒烟运行。
   Prove behavior is unchanged on the real artifact, not "it compiles" (**principle-prove-it-works**). For larger reshapes, run an equivalence check: a script that diffs old-vs-new outputs, a recorded baseline replayed against the new code, or a smoke run on the matching surface via the relevant control skill.
7. 确认这个改动值得保留。成功标准是读者负担的降低（**principle-minimize-reader-load**）。如果这份 diff 没有在某处降低读者负担，就回滚它。
   Confirm the change is worth keeping. The success measure is reduced reader load (**principle-minimize-reader-load**). If the diff does not lower reader load somewhere, revert it.
8. 重构成小而有序的提交：先一个减法提交，再重塑，然后才是后续清理。用 **sequence-verifiable-units** 原则技能来切分它们，让每个保持行为的切片在进入下一个之前都保持通过。运行**发起 PR**剧本。
   Rebase into small ordered commits. A subtraction commit, then the reshape, then any follow-on cleanup. Shape them with the **sequence-verifiable-units** principle skill, so each behavior-preserving slice stays green before the next. Run **Opening a PR**.

**回复（Reply）：** 改变了什么结构、用什么锁定基准来对照、等价性证明、读者负担的变化、哪些交付了、哪些回滚了。没有新行为。

**Reply:** the structure that changed, the pin you held it against, the equivalence proof, the reader-load delta, what shipped and what got reverted. No new behavior.
