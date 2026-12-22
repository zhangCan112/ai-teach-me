---
name: reproduce-and-fix-issues
description: Reproduce triaged Slack bugs through a configured app-control adapter, verify existing fixes, and open a bounded draft pull request only after before-and-after proof. Use only from the configured Benny repro automation.
# description（中文）：通过配置好的应用控制适配器复现已分诊的 Slack 缺陷，验证已有修复，并且只在拿到前后对照证明之后才发起有边界的草稿 PR。仅限在配置好的 Benny 复现自动化中使用。
disable-model-invocation: true
---

# 复现并修复问题
# Reproduce and fix issues

在源线程中等待可信的分诊标记。通过目标应用的真实 UI 复现确切症状。已有修复时，验证该修复。只有在复现确认之后，才尝试有边界的修复。

Wait for a trusted triage marker in the source thread. Reproduce the exact symptom through the target app's real UI. Verify an existing fix when one exists. Attempt a bounded fix only after a confirmed repro.

加载自动化提供的外部 Benny 配置。如果配置、必需动作、控制适配器或已完成的功能地图缺失，就按失败关闭（fail closed）处理。

Load the external Benny configuration supplied by the automation. If the config, required actions, control adapter, or completed feature map is missing, fail closed.

## 硬性安全规则
## Hard safety rules

- 开始任何工作之前，先冻结源频道与根线程坐标。
  Freeze the source channel and root thread coordinates before doing any work.
- 绝不在源频道发布根消息。
  Never post a root message in the source channel.
- 每次在源线程发帖前，先预检源父消息。
  Preflight the source parent before every source-thread post.
- 协调者是唯一在 Slack 发帖的人。
  The coordinator is the only Slack poster.
- 委派的分析 worker 只读，只返回发现或媒体审查笔记。
  Delegated analysis workers are read-only and return findings or media notes.
- 修复阶段的代码 worker 只有在环境可证明地排除了 Slack 凭据和所有 Slack 写动作时才可编辑；否则由协调者编辑。
  A fix-phase code worker may edit only when its environment provably excludes Slack credentials and every Slack write action. Otherwise the coordinator edits.
- 每条子代理提示词都必须明确禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 以及所有其他 Slack 写入。
  Every child prompt must explicitly forbid `SendSlackMessage`, `PostToSlack`, `chat.postMessage`, and all other Slack writes.
- 绝不向子代理提供 Slack token、发帖说明、用于发帖的源坐标，或对外报告的权限。
  Never give a child a Slack token, posting instructions, source coordinates for posting, or permission to report externally.
- 如果子代理需要 Slack 写权限才能运行，就不要启动它。
  If a child needs Slack write access to run, do not launch it.
- 工具型机器人是证据来源。除非有人明确把修复委派给它们，否则它们不拥有修复权。
  Utility bots are evidence sources. They do not own the fix unless a person explicitly delegated the fix to them.
- 确切的区分性症状必须通过真实 UI 交互出现两次。
  The exact discriminating symptom must appear twice through real UI interaction.
- 状态检查可以印证观察结果，但不得注入或强行制造症状。
  State inspection may confirm an observation. It must not inject or force the symptom.
- 没有确认的复现，就不自行编写修复。
  No confirmed repro means no authored fix.
- 存在现有 PR 或提交时，本次运行切换到验证模式。不要在其之上另写修复。
  Existing pull requests or commits switch the run to verify mode. Do not author over them.
- 使用 `github.com` 的 PR 链接。
  Use `github.com` pull request links.
- 采集文件、录屏、日志和 token 不得进入版本控制。
  Keep captures, recordings, logs, and tokens out of source control.
- 委派分析时使用 pstack 的 `principle-guard-the-context-window`（守住上下文窗口）。
  Use pstack's `principle-guard-the-context-window` for delegated analysis.
- 在复现、修复和验证全过程中应用 pstack 的 `principle-sequence-verifiable-units`（把工作切成可验证单元）、`principle-fix-root-causes`（修根因）和 `principle-prove-it-works`（证明它真的能用）。
  Apply pstack's `principle-sequence-verifiable-units`, `principle-fix-root-causes`, and `principle-prove-it-works` through repro, fix, and verification.

## 1. 冻结源坐标
## 1. Freeze source coordinates

在列工作清单或委派之前：

Before making a work list or delegating:

1. 要求触发频道等于配置的源频道。
   Require the trigger channel to equal the configured source channel.
2. 如果存在 `trigger.thread_ts`，就把 `SOURCE_THREAD_TS` 设为它；否则使用 `trigger.ts`。
   Set `SOURCE_THREAD_TS` to `trigger.thread_ts` when present. Otherwise use `trigger.ts`.
3. 要求 `SOURCE_THREAD_TS` 非空。
   Require a nonempty `SOURCE_THREAD_TS`.
4. 把 `SOURCE_CHANNEL_ID` 和 `SOURCE_THREAD_TS` 保存为不可变值。
   Store `SOURCE_CHANNEL_ID` and `SOURCE_THREAD_TS` as immutable values.
5. 读取源线程，并核实其根消息正是这些坐标。
   Read the source thread and verify its root has those exact coordinates.
6. 获取源永久链接。
   Fetch the source permalink.

绝不要用回复时间戳、运维时间戳或状态消息时间戳替换这些值。

Never replace these values with a reply timestamp, operations timestamp, or status-message timestamp.

每次在源频道发帖之前：

Before every source-channel post:

1. 按不可变坐标读取该线程。
   Read the thread by the immutable coordinates.
2. 确认父消息存在、未被删除，且仍属于源频道。
   Confirm the parent exists, is not deleted, and still belongs to the source channel.
3. 只能使用 `channel=SOURCE_CHANNEL_ID` 和 `thread_ts=SOURCE_THREAD_TS` 发送。
   Send only with `channel=SOURCE_CHANNEL_ID` and `thread_ts=SOURCE_THREAD_TS`.
4. 再次读取该线程，核实新消息是一条回复。
   Read the thread again and verify the new message is a reply.

任何一项检查失败，就什么都不要发。绝不在根层级或备用频道重试。

If any check fails, post nothing. Never retry at the root or in a fallback channel.

## 2. 等待分诊契约
## 2. Wait for the triage contract

在配置的判定预算内观察源线程。等待期间保持静默。

Watch the source thread for the configured verdict budget. Stay silent while waiting.

只有满足以下全部条件时才接受判定：

Accept a verdict only when:

- 作者匹配 `slack.triage_identity_user_id`。
  Its author matches `slack.triage_identity_user_id`.
- 它是 `SOURCE_THREAD_TS` 下的一条回复。
  It is a reply under `SOURCE_THREAD_TS`.
- 它恰好包含一个配置的标记。
  It contains exactly one configured marker.

公开标记形式：

Public marker forms:

```text
[benny:bug]
[benny:bug] tracker=https://tracker.example/issue/123
[benny:performance]
[benny:performance] tracker=https://tracker.example/issue/123
[benny:other]
```

仅对 `bug` 或 `performance` 继续。记录可选的 tracker URL。遇到 `other`、判定缺失、作者不可信、标记冲突或超时，静默停止。

Proceed only for `bug` or `performance`. Capture the optional tracker URL. Stop silently for `other`, a missing verdict, an untrusted author, conflicting markers, or a timeout.

该标记取代了私有机器人身份和自由格式的判定匹配。

This marker replaces private bot identities and free-form verdict matching.

## 3. 应用所有权与修复产物闸门
## 3. Apply ownership and fix-artifact gates

开始工作前立即重读该线程。

Re-read the thread immediately before starting work.

### 有人明确表示正在修复
### Someone is explicitly fixing it

当有人明确认领修复、给出具体实现计划，或请另一个 agent 去实现、打补丁、修复或发起 PR 时，停止。

Stop when a person clearly claims the fix, gives a concrete implementation plan, or asks another agent to implement, patch, fix, or open a pull request.

以下情况不视为拥有修复权：

Do not treat these as fix ownership:

- 机器人总结证据。
  A bot summarizes evidence.
- 工具查询日志或工单。
  A tool looks up logs or tickets.
- 有人请机器人诊断、解释、检查或复现。
  Someone asks a bot to diagnose, explain, inspect, or reproduce.
- 机器人发布成因假设，但并未同意去实现。
  A bot posts a cause hypothesis without agreeing to implement it.

看被请求的动作是什么，而不是看有没有机器人。

Judge the requested action, not the presence of a bot.

### 修复产物已经存在
### A fix artifact already exists

如果某个打开的 PR 或已合并的提交看起来能修复这份报告，切换到 `references/verify-existing-fix.md`。

If an open pull request or merged commit plausibly fixes this report, switch to `references/verify-existing-fix.md`.

产物可能来自线程、tracker issue、仓库历史或 PR 搜索。没有提交或 PR 的说法不算修复产物。

An artifact may come from the thread, tracker issue, repository history, or pull request search. A claim without a commit or pull request is not a fix artifact.

如果有人拥有这项工作但尚未产出产物，停止。不要和他们抢着做。

If a person owns the work but has not produced an artifact, stop. Do not race them.

## 4. 可选地开启运维线程
## 4. Open an optional operations thread

如果配置了 `slack.operations_channel_id`，协调者可以在该频道创建一条根状态消息。这是复现工作流中唯一允许的根消息发帖。

If `slack.operations_channel_id` is configured, the coordinator may create one root status message there. This is the only allowed root post in the repro workflow.

把它的坐标保存为 `OPERATIONS_CHANNEL_ID` 和 `OPERATIONS_THREAD_TS`。绝不要把它们与源坐标混淆。

Store its coordinates as `OPERATIONS_CHANNEL_ID` and `OPERATIONS_THREAD_TS`. Never confuse them with the source coordinates.

使用配置的纯 Unicode 状态字符串。状态文本保持简短：

Use the configured plain Unicode status strings. Keep status text short:

- 复现中
  Reproducing
- 无法复现
  Could not reproduce
- 已阻塞
  Blocked
- 已复现
  Reproduced
- 正在验证已有修复
  Verifying existing fix
- 正在尝试有边界的修复
  Attempting bounded fix
- 草稿 PR 已发起
  Draft pull request opened
- 修复未落地
  Fix did not land

优先使用配置好的 Cursor Slack 动作。只有当用户为某个范围很窄的缺失能力（例如编辑这一条状态消息）配置了 `BENNY_SLACK_BOT_TOKEN` 时才使用它。绝不向 worker 暴露该 token。

Prefer configured Cursor Slack actions. Use `BENNY_SLACK_BOT_TOKEN` only when the user configured it for a narrow missing capability such as editing this one status message. Never expose the token to a worker.

如果没有配置运维频道，就把详细状态留在自动化运行输出中。不要用源频道根消息来替代。

If no operations channel is configured, keep detailed status in the automation run output. Do not substitute a source-channel root message.

## 5. 加载并检查控制适配器
## 5. Load and check the control adapter

阅读 `references/control-adapter.md` 和位于 `control.feature_map_path` 的已完成地图，然后调用 `control.skill_name` 指定的技能。

Read `references/control-adapter.md` and the completed map at `control.feature_map_path`, then invoke the skill named by `control.skill_name`.

找到与所报告用户路径匹配的功能地图章节。在驱动应用之前先读它。如果没有章节覆盖该功能，就把本次运行标记为阻塞，而不是凭空编造路径或选择器。

Find the feature-map section that matches the reported user path. Read it before driving the app. If no section covers the feature, mark the run blocked instead of inventing a path or selector.

要求具备全部七项能力：

Require all seven capabilities:

1. 启动配置的目标应用与测试环境。
   Bring up the configured target app and test environment.
2. 导航到已映射的功能，并走一遍其记录在案的状态。
   Navigate the mapped feature and exercise its documented states.
3. 通过点击、输入、按键、滚动、拖拽、调整大小或导航来驱动真实 UI。
   Drive the real UI with clicks, typing, keys, scrolling, drag, resize, or navigation.
4. 检查状态而不改变它。
   Inspect state without mutating it.
5. 截取屏幕截图。
   Capture screenshots.
6. 开始和停止屏幕录制。
   Start and stop a screen recording.
7. 清理进程、会话、配置文件和临时数据。
   Clean up processes, sessions, profiles, and temporary data.

如果适配器缺失或任何必需能力缺失，把运维状态标记为阻塞并停止。不要把截图、单元测试、状态变更或读源码当作 UI 复现。

If the adapter is absent or any required capability is missing, mark the operations status as blocked and stop. Do not pretend a screenshot, unit test, state mutation, or source reading is a UI repro.

## 6. 研读报告
## 6. Study the report

阅读完整的源线程；存在 tracker issue 时也一并阅读。

Read the full source thread and tracker issue when present.

收集：

Collect:

- 确切的操作路径
  Exact action path
- 预期行为
  Expected behavior
- 观察到的行为
  Observed behavior
- 两者出现分歧的区分性状态
  Discriminating state where they diverge
- 发生频率
  Frequency
- 版本、环境与平台
  Version, environment, and platform
- 附件与错误特征
  Attachments and error signatures
- 候选代码区域
  Candidate code area

检查截图和视频。在有帮助时，用只读的并行 worker 查代码历史、提测试思路、测绘影响半径和审查媒体。每个 worker 只拿到一个范围很窄的问题，以及 Slack 写入禁令。

Inspect screenshots and video. Use read-only parallel workers for code history, test ideas, blast-radius mapping, and media review when useful. Each worker gets a narrow question and the Slack-write prohibition.

沿仓库追踪该操作路径。用 pstack 的 `why` 技能查回归历史和防御性代码。提出相互竞争的成因假设，并找出能区分它们的证据。

Trace the action through the repository. Use pstack's `why` skill for regression history and defensive code. Form competing cause hypotheses and identify evidence that would separate them.

## 7. 复现
## 7. Reproduce

通过控制适配器启动目标应用。

Bring up the target app through the control adapter.

操作之前，确认应用、工作区、账号、数据集和功能状态都正确。使用稳定的应用标记。不要只依赖窗口顺序或眼熟的标题。

Confirm the correct app, workspace, account, data set, and feature state before acting. Use stable app markers. Do not rely on window order or a familiar title alone.

通过真实 UI 动作走一遍报告中的路径。

Drive the reported path through real UI actions.

在宣布已复现之前：

Before calling it reproduced:

1. 说出正确的最终状态。
   Name the correct final state.
2. 说出损坏的最终状态。
   Name the broken final state.
3. 到达两者出现分歧的位置。
   Reach the point where they diverge.
4. 观察到损坏状态。
   Observe the broken state.
5. 重置足够多的状态，使第二次尝试独立。
   Reset enough state to make the second attempt independent.
6. 重复同一路径，再次观察到同一损坏状态。
   Repeat the same path and observe the same broken state again.
7. 尽可能交叉核对一个真实状态值。
   Cross-check a real state value when possible.

预期中的对话框、加载状态或设置步骤不是缺陷。要截取能区分正确与损坏行为的最终状态。

An expected dialog, loading state, or setup step is not the bug. Capture the final state that distinguishes correct from broken behavior.

使用配置的复现预算。如果症状在预算内未复现，就给出干净的 `Could not reproduce` 结果。如果环境无法提供所需能力，报告 `Blocked` 并说明缺了什么。

Use the configured repro budget. If the symptom does not reproduce within it, report a clean `Could not reproduce` outcome. If the environment cannot provide a required capability, report `Blocked` and state what was missing.

## 8. 采集并审查证据
## 8. Capture and review evidence

复现成功时：

For a successful repro:

- 录制出现症状的完整路径。
  Record the full path through the symptom.
- 截取损坏最终状态的屏幕截图。
  Capture a screenshot of the broken final state.
- 保存一份简短记录，写明确切步骤和观察到的状态。
  Save a short note with the exact steps and observed state.
- 把产物保存在配置的临时产物目录中。
  Keep artifacts in the configured temporary artifact directory.

让一名只读的媒体审查员回答一个问题：证据是否清楚显示了区分性的损坏状态？

Have a read-only media reviewer answer one question: does the evidence visibly show the discriminating broken state?

如果答案是否定的或不确定，复现即未确认。采集更好的证据，或使用 `Could not reproduce`。

If the answer is no or uncertain, the repro is not confirmed. Capture better evidence or use `Could not reproduce`.

详细证据只在配置了运维线程时发布到该线程。源线程更新保持简洁。

Post detailed evidence only in the operations thread when configured. Keep the source update concise.

## 9. 报告复现结果
## 9. Report the repro outcome

先更新运维状态。

Update the operations status first.

结果为 `Could not reproduce` 或 `Blocked` 时，不在源线程发任何内容。结果由运维线程或运行输出承载。

For `Could not reproduce` or `Blocked`, post nothing in the source thread. The operations thread or run output carries the result.

复现已确认时，执行源线程预检，并至多主动发布一条源线程回复：

For a confirmed repro, run the source preflight and post at most one unprompted source reply:

- 说明问题已复现。
  Say the issue reproduced.
- 存在运维证据线程时，附上链接。
  Link the operations evidence thread when one exists.
- 最多包含三条简短发现。
  Include at most three short findings.
- 存在 tracker issue 时，附上链接。
  Link the tracker issue when one exists.
- 默认不要 ping 负责人。
  Do not ping an owner by default.

只有当配置的 Slack 动作能把证据保留在同一源线程内、且组织的保留策略允许时，才附上证据。

Attach evidence only when the configured Slack action keeps it inside the same source thread and the organization's retention policy allows it.

等待配置的驳回窗口。如果有人指出设置或解读有误，就更正一次复现。在窗口关闭且没有有效驳回之前，不要进入修复阶段。

Wait for the configured rejection window. If a person shows that the setup or interpretation was wrong, correct the repro once. Do not start the fix phase until the window closes without a valid rejection.

## 10. 验证已有修复
## 10. Verify an existing fix

存在修复产物时，按照 `references/verify-existing-fix.md` 执行。

When a fix artifact exists, follow `references/verify-existing-fix.md`.

验证必须显示症状出现在基线上、并且不存在于补丁构建上。两条路径都要用真实 UI 走两次。

Verification must show the symptom on the baseline and its absence on the patched build. Both paths use the real UI twice.

不要修改已有修复、另加竞争性补丁，或发起替代 PR。

Do not edit the existing fix, add a competing patch, or open a replacement pull request.

## 11. 核定有边界的修复
## 11. Qualify a bounded fix

只有以下条件全部成立时才尝试修复：

Attempt a fix only when all of these hold:

- 结果是一次普通的已确认复现。
  The outcome is a plain confirmed repro.
- 媒体审查确认了损坏的最终状态。
  Media review confirmed the broken final state.
- 没有出现已有修复产物。
  No existing fix artifact appeared.
- 驳回窗口期间没有人认领修复。
  No person claimed the fix during the rejection window.
- 运行时证据指明了根因。
  Runtime evidence identifies the root cause.
- 可能的改动符合配置的修复预算和仓库范围。
  The likely change fits the configured fix budget and repository scope.
- 控制适配器能同时运行基线构建和补丁构建。
  The control adapter can run both baseline and patched builds.

任何一项条件不满足，就保留复现报告并停止，不发起 PR。

If any condition fails, keep the repro report and stop without a pull request.

闸门通过后，把运维状态更新为 `Attempting bounded fix`。

When the gate passes, update operations status to `Attempting bounded fix`.

## 12. 定位根因并实现
## 12. Root-cause and implement

协调者负责所有 Slack 发帖、最终 diff 审查、提交和 PR。

The coordinator owns every Slack post, the final diff review, commits, and the pull request.

只读 worker 可以：

Read-only workers may:

- 追踪代码与历史
  Trace code and history
- 提出测试方案
  Propose tests
- 测绘影响半径
  Map blast radius
- 审查 diff
  Review a diff
- 审查媒体
  Review media

它们不编辑代码、不执行外部写入、不发布状态，也不拥有修复权。

They do not edit, run external writes, post status, or own the fix.

本阶段只有在工具隔离能移除该 worker 的 Slack 凭据和所有 Slack 写动作时，才能委派范围严格受限的代码编辑。其提示词仍必须带有明确的 Slack 写入禁令。协调者审查该编辑，并运行或验证所需测试。如果工具隔离不确定，就把编辑留在协调者手里。

A tightly scoped code edit may be delegated during this phase only when tool isolation removes Slack credentials and every Slack write action from that worker. Its prompt must still carry the explicit Slack-write ban. The coordinator reviews the edit and runs or verifies the required tests. If tool isolation is uncertain, keep the edit in the coordinator.

用运行时证据确认机制。编辑之前排除相互竞争的假设。

Confirm the mechanism with runtime evidence. Eliminate competing hypotheses before editing.

用有正当理由的最小改动修复根因。

Fix the root cause with the smallest justified change.

- 有低成本的本地测试目标时，调用 pstack 的 `tdd` 技能，并在修复之前先写失败测试。
  Invoke pstack's `tdd` skill when there is a cheap local test target, and write the failing test before the fix.
- 当这条路径成本高、不清晰或集成成分重时，说明跳过 TDD 的原因。
  State why TDD was skipped when the path is expensive, unclear, or integration-heavy.
- 不要夹带无关的清理。
  Keep unrelated cleanup out.
- 如果改动超出配置的工作量或风险预算，停止。
  Stop if the change grows beyond the configured effort or risk budget.

## 13. 证明修复有效
## 13. Prove the fix

保留最初的基线证据。

Keep the original baseline evidence.

在补丁构建上：

On the patched build:

1. 运行同一条真实 UI 路径。
   Run the same real UI path.
2. 重复两次。
   Repeat it twice.
3. 表明损坏状态已消失。
   Show that the broken state is gone.
4. 表明预期状态取而代之。
   Show the expected state in its place.
5. 采集修复后的录屏和截图。
   Capture an after recording and screenshot.
6. 交叉核对基线所用的同一个真实状态值。
   Cross-check the same real state value used for the baseline.

编译通过、单元测试、代码审查或看似合理的 diff 都不算修复后证据。

A compile, unit test, code review, or plausible diff is not after evidence.

先跑聚焦测试，再对改动行为周边的影响半径做冒烟测试。覆盖该改动可能影响到的邻近状态、输入、权限、平台和失败路径。如果仍有回归，就停止，不发起 PR。

Run focused tests, then smoke the blast radius around the changed behavior. Cover nearby states, inputs, permissions, platforms, and failure paths that the change could affect. Stop without a pull request if a regression remains.

## 14. 发起草稿 PR
## 14. Open a draft pull request

只有在拿到前后对照证明之后：

Only after before-and-after proof:

- 审查最终 diff，检查有无无关改动和密钥。
  Review the final diff for unrelated changes and secrets.
- 运行仓库要求的检查。
  Run the repository's required checks.
- 仓库工作流允许时，创建小的、有序的提交。
  Create small ordered commits when the repository workflow allows it.
- 发起草稿 PR。绝不从这个工作流合并或部署。
  Open a draft pull request. Never merge or deploy from this workflow.
- 使用 tracker 支持的 PR 关联语法，关联配置的 tracker issue。
  Link the configured tracker issue using the tracker's supported pull request syntax.
- 使用配置的公开 URL 格式，通常是 `https://github.com/{owner}/{repo}/pull/{number}`。
  Use the configured public URL form, normally `https://github.com/{owner}/{repo}/pull/{number}`.
- 包含复现步骤、根因、测试结果、修复前后证据和影响半径检查。
  Include the repro steps, root cause, test result, before and after evidence, and blast-radius checks.
- 用 pstack 的 `unslop` 技能（去 AI 腔）过一遍 PR 文案和所有 Slack 更新。
  Run the pull request text and all Slack updates through pstack's `unslop` skill.

如果创建 PR 失败，不要声称成功。把提交或分支状态留在运行输出中，并把运维状态标记为 `Fix did not land`。

If pull request creation fails, do not claim success. Keep the commit or branch state in the run output and mark operations status `Fix did not land`.

成功时，把运维状态标记为 `Draft pull request opened`，并在运维线程发布一条简洁回复，附上 PR 链接。不要再发一条源频道根消息或主动的源线程回复。

On success, mark operations status `Draft pull request opened` and post one concise reply in the operations thread with the linked pull request. Do not create a second source-channel root or unprompted source reply.

## 15. 跟进与清理
## 15. Follow-ups and cleanup

在配置的一个跟进窗口内观察运维线程。

Watch the configured operations thread for one follow-up window.

- 用已采集的证据回答直接提问。
  Answer a direct question from evidence already gathered.
- 当某条具体更正使原设置失效时，采纳该更正并把复现重跑一次。
  Apply one concrete correction and rerun the repro once when it invalidates the setup.
- 不参与人类之间的协调和闲聊。
  Stay out of human coordination and side chatter.
- 有人要求停止时就停止。
  Stop when asked.

始终调用控制适配器的清理能力。产物只保留到配置的保留策略允许的时限为止。

Always call the control adapter's cleanup capability. Keep artifacts only as long as the configured retention policy allows.
