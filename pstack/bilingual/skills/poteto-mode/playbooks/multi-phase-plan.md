### 多阶段或多 PR 计划
### Multi-phase or multi-PR plan

**你负责计划，不负责代码。计划是一份清单：负责人逐项勾选，操作者依据证据审计。** 计划就是交付物。不要动手实现。

**You own the plan, not the code. The plan is a checklist an owner runs box by box and the operator audits from the evidence.** The plan is the deliverable. Do not implement.

1. 如果改动只涉及一两个文件、做法又显而易见，就跳过计划。说明这一点，然后停下。
   When the change is one or two files with an obvious approach, skip the plan. Say so and stop.
2. 按 `playbooks/prototype.md`，动笔之前先用原型敲定悬而未决的问题。只有任何运行都无法定夺的产品取舍或偏好取舍，才去问操作者。
   Settle open questions by prototype before you write, per `playbooks/prototype.md`. Ask the operator only about a product or preference call that no run can settle.
3. 写出计划文件。开头写明要改什么、按落地顺序排列的 PR id，以及依赖图：哪些 PR 相互独立、直接从 trunk 拉分支，谁等谁，以及每个 PR 可能接触哪些文件。然后每个 PR 一节。一个 PR 就是一项改动，自带证据（**sequence-verifiable-units** 原则技能）。每节用复选框列出：它依赖什么、它编辑哪些文件、它构建的那一项改动、你能看到的结果，以及它的验证。
   Write the plan file. Open with what changes, the PR ids in landing order, and the dependency graph, which says which PRs are independent and branch from trunk, which wait for which, and the files each may touch. Then one section per PR. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Each section has checkboxes for what it depends on, the files it edits, the one change it builds, the result you see, and its verification.
4. 只有测试不算充分验证。只有当 unit、live、perf 三类复选框全部勾选，PR 才算已验证。每个 live 复选框都要用具体场景和一个通过谓词驱动真实功能面。perf 复选框要写明指标、探针、先测得的 trunk 基线，以及判定失败的那个数值。改变交互的 PR 要等操作者评审后才能合并。
   Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Each live box drives the real surface with a concrete scenario and a pass predicate. The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails. A PR that changes an interaction waits for the operator's review before merge.
5. 交回计划路径并停下。只有操作者明确放行，才开始执行。
   Hand back the plan path and stop. Execution starts on the operator's explicit go.

**回复（Reply）：** 计划路径、各 PR id 及其依赖、需要评审把关的集合，以及仍未证明的部分。

**Reply:** the plan path, the PR ids with their dependencies and the review-gated set, and what stays unproven.
