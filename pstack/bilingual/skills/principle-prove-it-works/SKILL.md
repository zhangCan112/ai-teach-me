---
name: principle-prove-it-works
description: "Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'"
# description（中文）：在完成任务之后、宣布完成之前使用。要对照真实产物来验证（运行功能、读取实际值、检查 diff），而不是代理指标、自述或“能编译”。
disable-model-invocation: true
---

# 证明它真的能用
# Prove It Works

每一项产出都要直接检查真实的东西来验证：运行功能、读取实际值、检查 diff。代理指标（文件修改时间、自述、缓存输出、“能编译”）不算数。检查失败时，先怀疑观察方法，再怀疑系统。

Verify every output by checking the real thing directly: run the feature, read the actual value, inspect the diff. Proxies (file mtimes, self-reports, cached output, "it compiles") do not count. When a check fails, suspect the observation method before the system.

能写成脚本的检查就写成脚本。一个能反复重跑比较的确定性脚本，胜过只做一次的人工查看。把它的输出留在人能看到的地方；只有当下需要留作审计线索时，才把它提交进仓库。

Script the check when you can. A deterministic script that reruns the comparison beats a one-time look. Keep its output where the human can see it, and commit it only when the trail must be auditable later.
