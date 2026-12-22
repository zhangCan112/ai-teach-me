### 自动驾驶栈
### Autopilot-stack

运行全自动驾驶（Autopilot-full）剧本，但不要合并。

Run the Autopilot-full playbook, but do not merge.

1. **取代第 5 步：停在“已验证”。** 每个 PR 都在当前 head 上验证通过且全绿时就停下，然后把 PR 交给操作者。交接之后，没有操作者的许可，谁都不推送。每次循环 tick 的提示词都会点名这个文件，所以每一次 tick 都能看到不合并规则。
   **In place of step 5, stop at verified.** Stop when each PR is verified and green at its current head, then hand the PRs to the operator. After the handoff, nobody pushes without the operator's go. Every loop tick prompt names this file, so each tick sees the no-merge rule.
2. **只有当 PR 建立在另一个 PR 之上时才堆叠。** 这是第 3 步唯一的例外。按 `playbooks/opening-a-pr.md`，把该 PR 的基分支设为另一个 PR 的分支，而不是 trunk。第 2 步是变基到 trunk；这里改为每个 PR 变基到其父 PR 的分支，栈根变基到 trunk。下层 PR 有了新 head 会重新堆叠它上方的 PR；如果重堆叠后某 PR 的 `git patch-id` 未变，它就保留原有结论。
   **Stack a PR only when it builds on another PR.** This is the one exception to step 3. Base the PR on the other PR's branch in place of trunk, per `playbooks/opening-a-pr.md`. In place of step 2's rebase onto trunk, each PR rebases onto its parent PR's branch, and the stack root rebases onto trunk. A new head on the lower PR restacks the PRs above it, and a PR whose `git patch-id` the restack leaves unchanged keeps its verdict.

**回复（Reply）：** 列出每个 PR 及其结论，取代原先的合并情况。

**Reply:** list each PR with its verdict, in place of what merged.
