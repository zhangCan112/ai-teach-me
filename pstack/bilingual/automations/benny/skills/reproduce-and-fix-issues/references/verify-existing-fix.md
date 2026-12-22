# 验证已有修复
# Verify an existing fix

当某个打开的 PR 或已合并的提交看起来能修复这份报告时，使用本模式。

Use this mode when an open pull request or merged commit plausibly fixes the report.

已有产物拥有这次修复。验证它。不要编辑它、编写竞争性补丁，或发起另一个 PR。

The existing artifact owns the fix. Verify it. Do not edit it, author a competing patch, or open another pull request.

## 核定产物
## Qualify the artifact

要求存在一个具体产物：

Require one concrete artifact:

- 一个包含针对该症状的代码改动的打开的 PR
  An open pull request with code changes that address the symptom
- 一个已合并的 PR
  A merged pull request
- 一个代码和意图匹配的已合并提交
  A merged commit with matching code and intent

没有 PR 或提交的线程说法、tracker 状态、分支名或成因假设都不够。

A thread claim, tracker status, branch name, or cause hypothesis without a pull request or commit is not enough.

存在多个产物时，选择源线程或 tracker 中链接的那个。否则选择与受影响代码最匹配的那个，并说明理由。

When several artifacts exist, choose the one linked from the source thread or tracker. Otherwise choose the closest match to the affected code and state why.

## 保护工作区
## Protect the working tree

仓库支持时，使用隔离的 worktree（工作树）或另一个干净的 checkout（工作副本）。不要覆盖用户的改动。

Use an isolated worktree or another clean checkout when the repository supports it. Do not overwrite user changes.

记录：

Record:

- 基线修订版本
  Baseline revision
- 补丁修订版本
  Patched revision
- PR 或提交的 URL
  Pull request or commit URL
- 两次运行共用的构建与环境输入
  Build and environment inputs shared by both runs

使用常规的 `github.com` PR 链接。

Use regular `github.com` pull request links.

## 测量基线
## Measure the baseline

对于打开的 PR，用它的基础分支作为基线。

For an open pull request, use its base branch as the baseline.

对于已合并的修复，如果紧邻修复之前的修订版本能够构建且代表旧行为，就用它作为基线。

For a merged fix, use the revision immediately before the fix when that revision builds and represents the old behavior.

通过配置的控制适配器：

Through the configured control adapter:

1. 启动基线应用。
   Bring up the baseline app.
2. 确认应用与环境正确。
   Confirm the correct app and environment.
3. 通过真实 UI 动作运行所报告的路径。
   Run the reported path through real UI actions.
4. 观察区分性症状。
   Observe the discriminating symptom.
5. 重置并重复。
   Reset and repeat it.
6. 采集基线录屏、截图和状态检查。
   Capture baseline recording, screenshot, and state check.

如果症状没有在基线上出现两次，就不存在基线。不要声称修复有效。

If the symptom does not appear twice on the baseline, there is no baseline. Do not claim that the fix works.

## 测量补丁构建
## Measure the patched build

用相同的环境和数据构建并运行该 PR 或修复提交。

Build and run the pull request or fix commit with the same environment and data.

1. 运行同一条 UI 路径。
   Run the same UI path.
2. 重复两次。
   Repeat it twice.
3. 确认损坏状态已消失。
   Confirm that the broken state is gone.
4. 确认预期状态出现。
   Confirm the expected state appears.
5. 采集修复后的录屏、截图和同样的状态检查。
   Capture after recording, screenshot, and the same state check.

不要止步于编译或测试。修复后的结果必须来自运行中的补丁应用。

Do not stop at compilation or tests. The after result must come from a running patched app.

## 结果
## Outcomes

### 已确认
### Confirmed

基线复现两次，补丁构建解决两次。

The baseline reproduces twice and the patched build resolves it twice.

- 把运维状态标记为已验证。
  Mark operations status as verified.
- 附上产物链接。
  Link the artifact.
- 执行源线程预检后，发布一条简洁的源线程回复。
  Post one concise source-thread reply after the source preflight.
- 包含修复前后的结果。
  Include the before and after result.
- 不发起 PR。
  Open no pull request.

### 修复不充分
### Insufficient fix

基线构建和补丁构建上都出现该症状。

The symptom appears on both baseline and patched builds.

- 把运维状态标记为已复现但未修复。
  Mark operations status as reproduced but not fixed.
- 附上产物链接，并说明它没有解决该症状。
  Link the artifact and say it did not resolve the symptom.
- 如果本次运行还未发过常规的已确认复现源线程更新，就发布它。
  Post the normal confirmed-repro source update if the run has not already used it.
- 不发起竞争性 PR。
  Open no competing pull request.

### 无定论
### Inconclusive

基线无法复现、补丁应用无法运行，或证据未显示区分性状态。

The baseline does not reproduce, the patched app cannot run, or the evidence does not show the discriminating state.

- 不要声称成功。
  Do not claim success.
- 说明哪一半无法测量。
  State which half could not be measured.
- 把结果留在运维线程或运行输出中。
  Keep the result in the operations thread or run output.
- 除非有直接提问需要回答，否则不在源线程发任何内容。
  Post nothing in the source thread unless a direct question requires an answer.

## 清理
## Cleanup

停止两个构建，按保留策略移除临时配置文件和采集文件，并在不丢弃用户工作成果的前提下把仓库恢复到之前的状态。

Stop both builds, remove temporary profiles and captures according to retention policy, and return the repository to its prior state without discarding user work.
