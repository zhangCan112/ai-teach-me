---
name: no-comments
description: "Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints."
# description（中文）：派出 Comment Sicko，修复被采纳的发现，并为所声称的约束提供编码方案。
disable-model-invocation: true
---

# 清除注释
# No comments

派出 Comment Sicko，并对被采纳的发现采取行动。

Spawn Comment Sicko. Act on accepted findings.

尊重 Comment Sicko 的新鲜视角。

Defer to Comment Sicko's fresh perspective.

## 范围
## Scope

使用调用方给出的文件或 diff（差异）。否则使用当前相对基础分支（默认 `main`）的 diff，包含工作树。

Use the caller's files or diff. Otherwise use the current diff against the base branch, default `main`, including the working tree.

## 步骤
## Steps

1. 用 `subagent_type: "comment-sicko"` 派出 `Task`。把范围传给它。按 **poteto-mode** 技能的“子代理”一节，为每个子代理挑选适合这项工作的推理档位。不要重述它的规则。
   Spawn `Task` with `subagent_type: "comment-sicko"`. Pass the scope. Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill. Do not restate its rules.
2. 检查它的报告和 diff。拒绝以下情况：修改应用代码、越出范围、删除受例外保护的注释、`MUST KILL` 理由陈述不实，以及把保留下来的有意为之的代码当成有罪的标记。针对自有代码中意外行为的“重塑”（reshape）标记仍然必须执行。不要恢复那些注释。只有证明保留项涉及我们无法改变的东西，它才能留下。审计被漏掉的、范围内的 lint 抑制注释与 TypeScript 抑制注释。与正确性或安全性相关的抑制注释仍应标为须执行的 `MUST KILL`。在接受依据单薄的 `IMPORTANT` 或 `do not remove` 击杀或保留判定之前，追踪其符号，或对其运行 `/why`。如果击杀有歧义，不要恢复。如果保留被驳倒或仍有歧义，就删除它。回滚并重跑一次被拒绝的报告，同时指明失败原因。第二份报告仍被拒绝时，拒绝它，把它作为未决项报告，并判定 `/no-comments` 失败。
   Inspect its report and diff. Reject application-code edits, scope escapes, exception-protected deletions, misstated `MUST KILL` reasons, and flags that treat kept intentional code as guilty. Reshape flags on our-code surprises stay actionable. Do not restore those comments. A keep survives only with proof it is about something we cannot change. Audit missed scoped lint and TypeScript suppressions. Correctness or safety suppressions stay actionable `MUST KILL`s. Restore deletions only with exact exceptions and scoped proof. Before accepting thin `IMPORTANT` or `do not remove` kills or keeps, trace their symbol or run `/why` on it. If a kill is ambiguous, do not restore. If a keep is refuted or still ambiguous, delete it. Revert and rerun one rejected report with the failure named. Reject a second, report it open, and fail `/no-comments`.
3. 简单的已采纳标记直接修：删掉死路径、去掉参数，或改用真正的 API。如果任何一项修复需要先定形状，就针对被采纳的整组问题及周边代码运行一次 `/architect`。停在草图阶段。`/architect` 负责定形状，第 4 步负责实现。
   Fix trivial accepted flags directly by deleting a dead path, dropping a parameter, or using the real API. If any fix needs a shape, run `/architect` once for the accepted set and surrounding code. Stop at the sketch. Architect shapes. Step 4 implements.
4. 在范围内实施最小的根因修复。移除每一处被点名的变通代码。如果根因在范围之外，就落地范围内最小的修复，其余作为未决项报告。**principle-fix-root-causes**（修根因）和 **principle-redesign-from-first-principles**（从第一性原理重新设计）技能只用于指引意图。两者都不授权扩大围栏，也不授权修复围栏之外的实例。绝不外挂症状防护。
   Implement the smallest root-cause fix in scope. Remove every named workaround. If the root cause is out of scope, land the smallest in-scope fix and report the rest open. The **principle-fix-root-causes** and **principle-redesign-from-first-principles** skills guide intent only. Neither authorizes widening the fence nor fixing instances outside it. Never bolt on symptom guards.
5. 约束型注释会写 `do not remove`、`do not change wording` 或 `talk to X before changing`。保留项只留给涉及我们无法改变之事的注释。给出最便宜的范围内的编码方式：类型、运行时检查、测试或 CI lint。等待交互式批准。无人值守和评测（eval）场景需要调用方预先批准。获批后，先编码再删除。否则删除注释，把该约束作为未决项报告，并勾勒范围外的工作。
   Constraint comments say `do not remove`, `do not change wording`, or `talk to X before changing`. Leave keeps about things we cannot change. Offer the cheapest in-scope type, runtime, test, or CI lint. Wait for interactive approval. Unattended and eval require caller pre-approval. If approved, encode then delete. Otherwise delete, report the constraint open, and sketch out-of-scope work.
6. 汇报删除数量、恢复的注释、重跑情况、architect 草图、修复内容、编码提议、已编码的约束、尚未强制执行的约束，以及其他未决工作。
   Report the deletion count, restored comments, reruns, architect sketch, fixes, encoding offers, encodings, unenforced constraints, and other open work.
