---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
# description（中文）：并行扇出 N 个 worker，等它们全部跑完，再返回一份报告。用于 /swarm、“swarm this”，以及并行覆盖、竞赛、连环考验（gauntlets）和探索。
disable-model-invocation: true
---

# 蜂群并行
# Swarm

## 启动
## Start

启动任何东西之前，先打开一个 todo 列表，每个阶段占一项。

Open a todolist with one entry per phase before launching anything.

1. 框定
   Frame
2. 扇出
   Fan out
3. 汇总
   Aggregate
4. 汇报
   Report

## 阶段 A：框定
## Phase A: Frame

1. 说明完成谓词，以及 swarm 必须返回的产物或报告。
   State the done predicate and the artifact or report the swarm must return.
2. 选择形态：切成切片分区，让 N 个 worker 用相同的任务简报赛跑，或两者混合。对于竞赛或混合形态，在派出之前先声明采用 `first pass`、`rank all` 还是 `best-of`。
   Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `swarm workers` 行挑选 worker 模型。如果该规则文件或这一行缺失，就用 `claude-opus-5-5-high-fast`。遇到 `auto` 或 `inherit-parent`，省略 `model`，让 worker 使用父级模型运行。如果 Task 工具拒绝某个 slug，就改用默认模型并说明这一点。如果它连默认模型也拒绝，就从错误信息里选同一家族中最接近的有效 slug。对于模型竞赛，要事先写明每个赛道所用的模型。按 **poteto-mode** 技能的“子代理”一节，为每个子代理挑选适合这项工作的推理档位。
   Pick the worker model from the `swarm workers` line in `~/.cursor/rules/pstack-models.mdc`. If the rule or that line is missing, use `claude-opus-5-5-high-fast`. For `auto` or `inherit-parent`, omit `model` so the workers run on the parent model. If the Task tool rejects a slug, use the default and say so. If it rejects the default, use the closest valid slug of the same family from its error message. For a model race, name each arm's model up front. Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill.
4. 如果 worker 需要写入，就给每个 worker 各自可写的输出位置。当 worker 要验证或度量提交时，每份任务简报都要写明确切的 SHA。度量类的任务简报还要写明方法（样本数、单个样本是什么、顺序）。worker 要在结果中同时记录这两项。
   Give each worker its own writable output when it writes. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## 阶段 B：扇出
## Phase B: Fan out

在一条消息里派出全部 N 个 worker，参数为 `subagent_type: generalPurpose`、`environment: "cloud"`、`run_in_background: true`，以及第 3 步选定的模型（`auto` 或 `inherit-parent` 时留空不设）。只有当 worker 需要访问用户电脑上的某些东西时，才使用 `environment: "local"`。

Spawn all N workers in one message with `subagent_type: generalPurpose`, `environment: "cloud"`, `run_in_background: true`, and the step 3 model, left unset for `auto` or `inherit-parent`. Use `environment: "local"` only when the worker needs access to something on the user's computer.

当 worker 必须从某个非默认的已推送分支开始时，传入 `cloud_base_branch`。

When a worker must start from a non-default pushed branch, pass `cloud_base_branch`.

每份任务简报都要自成一体。必须包含目标、范围、确切的切片或竞赛赛道、如何验证，以及要汇报什么。报告使用 `PASS`、`ISSUES` 或 `BLOCKED`，并附证据。能证明存在缺陷的 worker 要报 `ISSUES`，并列出它能证明的每一个问题，而不只是第一个。

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

如果有 worker 掉队，就以 N-1 继续，并注明这一点。

If a worker drops out, proceed with N-1 and note it.

## 阶段 C：汇总
## Phase C: Aggregate

读取各 worker 的最终结果。如果某份结果没有记录其简报要求写明的 SHA 和方法，就丢弃该结果，并让那个 worker 重跑一次。第二次仍未记录时，记为一个缺口。缺口不能算通过。对于覆盖型任务，每个必需的切片都需要有结果。对于竞赛，套用事先声明的选择规则：先通者胜（first pass）、全量排名（rank all）或择优（best-of）。不要粘贴 worker 的原始输出堆。

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and respawn that worker once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## 阶段 D：汇报
## Phase D: Report

返回一份整合的对话内报告，包含结果表、问题的一句话摘要、缺口或掉队情况，以及使用竞赛时采用的规则。

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
