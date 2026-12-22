---
name: triage-issue-reports
description: Triage Slack issue reports with one thread-only verdict, evidence review, cause-aware routing, tracker dedupe, and fail-closed ticket creation. Use only from the configured Benny triage automation.
# description（中文）：分诊 Slack 问题报告：只在原线程内发一条结论，审查证据，按成因路由，在追踪器里查重，并以失败即关闭（fail-closed）的方式创建工单。仅限从配置好的 Benny 分诊自动化中使用。
disable-model-invocation: true
---

# 分诊问题报告
# Triage issue reports

对一条 Slack 报告进行分类，并在其来源线程中发布一条有用的结论。只为明确、全新的缺陷创建追踪器 issue。不要在这里复现或修复它。

Classify one Slack report and post one useful verdict in its source thread. Create a tracker issue only for a clear, new bug. Do not reproduce or fix it here.

加载自动化提供的外部 Benny 配置。如果配置缺失、格式错误或不完整，立即停止，不发布任何内容，也不向追踪器写入。

Load the external Benny configuration supplied by the automation. If the config is missing, malformed, or incomplete, stop without posting or writing to the tracker.

## 硬性安全规则
## Hard safety rules

- 来源频道与根线程坐标不可变。
  The source channel and root thread coordinates are immutable.
- 绝不在来源频道发布根消息。
  Never post a root message in the source channel.
- 绝不向其他频道发布、广播回复、发送私信，或另起替代线程。
  Never post to another channel, broadcast a reply, send a DM, or start a replacement thread.
- 在任何追踪器写入之前，以及发布结论的前一刻，都要对来源父消息做预检。
  Preflight the source parent before any tracker write and immediately before the verdict post.
- 如果父消息缺失、已删除、无法访问或无法确定，立即停止，不做任何写入。
  If the parent is missing, deleted, inaccessible, or uncertain, stop with no writes.
- 只发布一条实质性结论。不要播报进度。
  Post one substantive verdict. Do not narrate progress.
- 协调者是唯一向 Slack 发布消息的角色。
  The coordinator is the only Slack poster.
- 受委派的 worker 只返回发现。它们必须只读，不得获得 Slack 凭据或写入操作权限。
  Delegated workers return findings only. They must be read-only and receive no Slack credentials or write actions.
- 每条子提示词都必须禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 及任何其他 Slack 写入。
  Every child prompt must forbid `SendSlackMessage`, `PostToSlack`, `chat.postMessage`, and every other Slack write.
- 如果 worker 隔离无法强制执行这些限制，就在协调者里完成工作。
  If worker isolation cannot enforce those limits, do the work in the coordinator.
- 绝不创建无法链接回来源线程的 issue。
  Never create an issue that cannot link back to the source thread.
- 宁可不建工单，也不要建猜测的或重复的工单。
  Prefer no ticket over a guessed or duplicate ticket.
- 把 pstack 的 `principle-separate-before-serializing-shared-state` 应用于来源坐标。
  Apply pstack's `principle-separate-before-serializing-shared-state` to source coordinates.
- 把 pstack 的 `principle-minimize-reader-load` 和 `unslop` 技能应用于最终结论。
  Apply pstack's `principle-minimize-reader-load` and `unslop` skills to the final verdict.

## 1. 冻结来源坐标
## 1. Freeze source coordinates

在列工作清单或委派之前：

Before making a work list or delegating:

1. 从触发器读取 `source_channel_id`。
   Read `source_channel_id` from the trigger.
2. 要求它等于配置的来源频道。
   Require it to equal the configured source channel.
3. 若 `trigger.thread_ts` 存在，就把 `SOURCE_THREAD_TS` 设为它；否则使用 `trigger.ts`。
   Set `SOURCE_THREAD_TS` to `trigger.thread_ts` when present. Otherwise use `trigger.ts`.
4. 要求 `SOURCE_THREAD_TS` 非空。
   Require a nonempty `SOURCE_THREAD_TS`.
5. 将 `SOURCE_CHANNEL_ID` 和 `SOURCE_THREAD_TS` 存为不可变值。
   Store `SOURCE_CHANNEL_ID` and `SOURCE_THREAD_TS` as immutable values.
6. 读取该线程，核实其根消息的坐标恰好是这些值。
   Read the thread and verify that its root has exactly those coordinates.
7. 获取一个稳定的来源永久链接。
   Fetch a stable source permalink.

之后每一次来源读取和发布都必须使用这些存储的值。绝不能用回复时间戳或运营线程时间戳替换它们。

Every later source read and post must use those stored values. Never replace them with a reply timestamp or an operations-thread timestamp.

## 2. 通读整条报告
## 2. Read the whole report

做决定之前，先读根消息和当前的回复。

Read the root and current replies before deciding.

记录：

Capture:

- 报告者的原话
  Reporter wording
- 产品版本、应用构建号、环境和平台（如有）
  Product version, app build, environment, and platform when present
- 预期行为
  Expected behavior
- 观察到的行为
  Observed behavior
- 频率与触发条件
  Frequency and trigger
- 错误文本或堆栈特征
  Error text or stack signature
- 已有的 issue、commit 或 pull request 链接
  Existing issue, commit, or pull request links
- 任何明确说明已有人在修复的陈述
  Any explicit statement that someone is already fixing it

检查每一份相关附件。

Inspect every relevant attachment.

- 以有用的最高分辨率查看截图。
  Read screenshots at full useful resolution.
- 查看视频，找出分隔正常行为与异常行为的状态转换。
  Review video for the state transition that separates correct and broken behavior.
- 阅读日志、追踪记录和崩溃文本，寻找具体特征。
  Read logs, traces, and crash text for concrete signatures.
- 如果媒体需要专业审查，使用只读的媒体 worker，并提出一个范围很窄的问题。worker 只返回发现。
  If media needs specialist review, use a read-only media worker and ask a narrow question. The worker returns findings only.
- 如果某个附件无法读取，在结论中说明。不要编造它展示的内容。
  If an attachment cannot be read, say so in the verdict. Do not invent what it shows.

先使用线程中已有的证据，再向报告者索要更多信息。

Use evidence already in the thread before asking the reporter for more.

## 3. 先追因，再路由
## 3. Trace cause before routing

选择负责人或目标去向之前，先对源码和历史做一轮有边界的排查。追踪从报告所述操作到观察到的结果的路径。当报告看起来像回归或触及防御性代码时，使用 pstack 的 `why` 技能。

Do a bounded source and history pass before choosing an owner or destination. Trace the path from the reported action to the observed result. Use pstack's `why` skill when the report looks like a regression or touches defensive code.

1. 找出从报告所述操作到观察到的结果之间可能的代码路径。
   Identify the likely code path from the reported action to the observed result.
2. 检查可见症状属于这条代码路径，还是属于它下方的某个依赖。
   Check whether the visible symptom belongs to that code path or a dependency below it.
3. 当报告看起来像回归时，检查最近的改动。
   Check recent changes when the report looks like a regression.
4. 检查是否已有合并的 commit 或打开的 pull request 处理了同一症状。
   Check whether a merged commit or open pull request already addresses the same symptom.
5. 把已确认的事实与假设分开。
   Separate confirmed facts from hypotheses.

这一轮排查不需要完整的根因。但它的力度必须足以避免把可见症状路由给错误的负责人。

This pass does not need a complete root cause. It must be strong enough to avoid routing a visible symptom to the wrong owner.

如果无法读取仓库，不要猜代码负责人。继续做保守分类，并说明追因不可用。

If the repository cannot be read, do not guess a code owner. Continue with a conservative classification and say that cause tracing was unavailable.

## 4. 分类
## 4. Classify

选择一个类别。

Choose one category.

### 缺陷
### Bug

某处违背了预期行为。例如输出错误、状态损坏、报错、崩溃、卡死、静默无操作，或回归。

Something violates intended behavior. Examples include wrong output, broken state, an error, a crash, a hang, a silent no-op, or a regression.

### 性能
### Performance

报告描述了可测量的变慢、内存过高、耗电、卡顿，或其他资源问题。把它当作缺陷处理，但要保留测量数据和 profile（剖析数据）。

The report describes measurable slowness, excess memory, battery drain, jank, or another resource problem. Treat it as a bug, but preserve measurements and profiles.

### 功能请求
### Feature request

当前行为看起来是有意为之，而报告者希望得到另一种行为或交互方式。

The current behavior appears intentional and the reporter wants a different behavior or affordance.

### 问题或反馈
### Question or feedback

报告询问某事如何运作、表达没有具体缺陷的偏好，或给出一般性反馈。

The report asks how something works, expresses a preference without a concrete defect, or gives general feedback.

### 转路由
### Reroute

追因表明该 issue 归另一个已配置的目标去向负责。

Cause tracing shows that another configured destination owns the issue.

当缺陷与功能请求的界线不清晰时，不要建 issue。这条唯一的结论可以提出一个聚焦的问题，并使用 `other` 标记。

When the bug versus feature line is unclear, do not file. The one verdict may ask one focused question and use the `other` marker.

## 5. 应用已配置的路由
## 5. Apply configured routing

从 `routing.map_path` 读取可选的路由表。

Read the optional routing map from `routing.map_path`.

- 按已确认的产品领域、代码路径或错误特征进行匹配。
  Match on confirmed product area, code path, or error signature.
- 当追因指向别处时，仅凭可见症状不足以匹配。
  A visible symptom alone is not enough when cause tracing points elsewhere.
- 如果没有任何路由匹配，就说明负责人不明确。不要猜。
  If no route matches, say the owner is unclear. Do not guess.
- 不要跨频道转发。在来源线程里告诉报告者该把 issue 带到哪里。
  Do not cross-post. Tell the reporter where to take the issue in the source thread.

负责人提醒（ping）默认关闭。只有以下条件全部成立时才允许提醒：

Owner pings are off by default. A ping is allowed only when all of these hold:

1. 路由表明确写出了该负责人。
   The routing map explicitly names the owner.
2. 配置允许该类型的提醒。
   The config allows that ping type.
3. 该条目是需要负责人输入的功能请求，或者近期历史以有力证据指出了可能的回归引入者。
   The item is a feature request that needs owner input, or recent history identifies a likely regression author with strong evidence.
4. 负责人不是宽泛的值班组。
   The owner is not a broad on-call group.

其他任何情况都不会触发提醒。

No other case gets a ping.

## 6. 使用 issue 追踪器适配器
## 6. Use the issue-tracker adapter

追踪器只是适配器，不是必须指定的供应商。Linear 适配器是一个有效示例。GitHub Issues 适配器或其他追踪器也可以实现同一契约。

The tracker is an adapter, not a required vendor. A Linear adapter is one valid example. A GitHub Issues adapter or another tracker may implement the same contract.

配置好的适配器必须提供：

The configured adapter must provide:

- 按文本、状态、标签、来源 URL 和日期范围搜索 issue
  Search issues by text, state, label, source URL, and date range
- 读取单个 issue 及其链接
  Read one issue and its links
- 创建 issue，包含标题、正文、状态、标签和来源 URL
  Create an issue with title, body, status, labels, and source URL
- 更新已有 issue，且不替换无关字段
  Update an existing issue without replacing unrelated fields
- 添加来源链接和复发说明
  Add a source link and recurrence note
- 如果 Slack 交接失败，取消、关闭或删除本次运行创建的 issue
  Cancel, close, or delete an issue created by this run if the Slack handoff fails

如果某项必需的操作不可用，该项写入按失败即关闭处理。

If a required operation is unavailable, fail closed for that write.

在运行时解析配置中的团队、项目、状态和标签。除非配置明确要求，否则不要编造 ID、创建标签、指派负责人或设置优先级。

Resolve configured team, project, status, and labels at runtime. Do not invent IDs, create labels, assign owners, or set priority unless the config explicitly requires it.

## 7. 查重
## 7. Dedupe

始终检查该来源永久链接是否已经链接到某个追踪器 issue 或先前的分诊回复。如果是，不要发布或创建重复内容。

Always check whether this source permalink is already linked to a tracker issue or a prior triage reply. If so, do not post or create a duplicate.

对于缺陷和性能报告，使用以下条件搜索追踪器：

For bugs and performance reports, search the tracker using:

- 确切的错误或崩溃特征
  Exact error or crash signature
- 产品领域
  Product area
- 触发条件
  Trigger
- 症状
  Symptom
- 版本或日期窗口
  Version or date window
- 疑似的回归 commit
  Suspected regression commit
- 来源永久链接
  Source permalink

选择一个结果：

Choose one outcome:

- 确信重复：特征相同，或领域、触发条件和症状相同，或已确认共同根因。
  Confident duplicate: same signature, or the same area, trigger, and symptom, or a confirmed shared cause.
- 可能相关：共同根因看似合理但未证实。
  Possibly related: a shared cause is plausible but not proven.
- 弱相似：相似性流于表面。
  Weak resemblance: similarity is superficial.
- 无匹配。
  No match.

对于确信重复的情况，用来源永久链接和一条简短的复发说明更新已有 issue。除非配置要求，否则不要重新打开、重打标签或重新指派它。

For a confident duplicate, update the existing issue with the source permalink and one short recurrence note. Do not reopen, relabel, or reassign it unless the config says to.

对于可能匹配的情况，在结论中把它作为不确定项链接出来，不创建任何东西。

For a possible match, link it in the verdict as uncertain and create nothing.

长期已关闭的 issue 是回归线索，不自动视为当前的重复项。

A long-closed issue is a regression lead, not automatically a live duplicate.

## 8. 决定是否创建
## 8. Decide whether to create

只有以下条件全部为真时才创建：

Create only when all of these are true:

1. 分类是缺陷或性能。
   The classification is bug or performance.
2. 该行为明显是坏的。
   The behavior is clearly broken.
3. 该问题仍然存在，或尚不知已修复。
   The issue is still live or not known to be fixed.
4. 查重没有找到确信或可能的现存匹配项。
   Dedupe found no confident or plausible live match.
5. 来源父消息和来源永久链接通过了预检。
   The source parent and permalink passed preflight.
6. 追踪器的目标字段已解析。
   The tracker target fields resolved.
7. 如果结论发布失败，适配器能够补偿。
   The adapter can compensate if the verdict post fails.

绝不为功能请求、问题、反馈项、转路由、可能重复、确信重复或已修复的 issue 创建。

Never create for a feature request, question, feedback item, reroute, possible duplicate, confident duplicate, or already-fixed issue.

新 issue 必须自包含：

The new issue must be self-contained:

- 指明领域和症状的平实标题
  Plain title that names the area and symptom
- 报告者原话引用
  Reporter quote
- 预期行为与观察到的行为
  Expected and observed behavior
- 版本与环境，未知则写 `unknown`
  Version and environment, or `unknown`
- 触发条件与频率
  Trigger and frequency
- 来源线程永久链接
  Source thread permalink
- 简短的追因发现，并把假设标注为假设
  Short cause-tracing findings with hypotheses labeled as hypotheses
- 在支持的情况下内嵌截图或代表性视频帧
  Inline screenshot or representative video frame when supported
- 其余附件的链接
  Links to remaining artifacts
- 配置好的接收状态与标签
  Configured intake status and labels

不要把猜测的根因写进标题。

Do not put a guessed root cause in the title.

## 9. 发布一条结论
## 9. Post one verdict

重新对来源父消息做一次预检。然后用 `channel=SOURCE_CHANNEL_ID` 和 `thread_ts=SOURCE_THREAD_TS` 只发布一条回复。

Run a fresh source-parent preflight. Then post exactly one reply with `channel=SOURCE_CHANNEL_ID` and `thread_ts=SOURCE_THREAD_TS`.

绝不在 `thread_ts` 为空的情况下调用来源频道发布操作。

Never call a source-channel posting action without a nonempty `thread_ts`.

回复保持简短：

Keep the reply short:

- 开头先给结论。
  Lead with the outcome.
- 如果有现存的或新建的追踪器 issue，附上链接。
  Link the existing or new tracker issue when there is one.
- 必要时提一下转路由或一项缺失的事实。
  Mention a reroute or one missing fact when needed.
- 最多包含一个允许的负责人提醒。
  Include at most one allowed owner ping.
- 以恰好一行标记行结尾。
  End with exactly one marker line.

标记契约：

Marker contract:

```text
[benny:bug]
[benny:bug] tracker=https://tracker.example/issue/123
[benny:performance]
[benny:performance] tracker=https://tracker.example/issue/123
[benny:other]
```

只使用配置好的标记字符串。只有当标记来自该来源线程中配置的分诊身份时，复现自动化才会信任它。

Use only the configured marker strings. The repro automation trusts the marker only when it comes from the configured triage identity in this source thread.

发布之后，读取同一来源线程，核实结论出现在 `SOURCE_THREAD_TS` 之下。如果没有出现，绝不在根消息处重试。

After posting, read the same source thread and verify the verdict appears under `SOURCE_THREAD_TS`. If it does not, never retry at the root.

如果本次运行创建了追踪器 issue 而结论没有落地，就使用适配器的补偿操作。核实该 issue 已被取消、关闭或删除。如果无法核实补偿已完成，只在自动化运行输出中报告这次失败。

If this run created a tracker issue and the verdict did not land, use the adapter's compensation action. Verify that the issue is canceled, closed, or deleted. If compensation cannot be verified, report the failure only in the automation run output.

## 10. 观察一个跟进窗口
## 10. Watch one follow-up window

观察来源线程一个配置好的跟进窗口，然后停止。

Watch the source thread for the configured follow-up window, then stop.

- 只回答直接向分诊身份提出的问题。
  Answer only a direct question to the triage identity.
- 在安全时，对追踪器 issue 做出具体的更正。
  Apply a concrete correction to the tracker issue when safe.
- 同一次运行中不要发出第二个标记。
  Do not emit a second marker in the same run.
- 不要介入人类的协调和旁支闲聊。
  Stay out of human coordination and side chatter.
- 如果有人要求自动化停止，就提前停止。
  Stop early if someone asks the automation to stop.

窗口最多延长一次。新的报告应开启一次新的运行。

Do not extend the window more than once. A new report should start a new run.
