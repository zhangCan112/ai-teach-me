# Bugbot 分诊
# Bugbot triage

当 **看护（Babysit）** 剧本（`../playbooks/babysit.md`）处理 Bugbot 或评审自动化意见时，使用这份参考文档。目标不是默认无视 Bugbot，而是不再把每条意见都当成必须落实的代码改动。

Use this reference when the Babysit playbook (`../playbooks/babysit.md`) handles Bugbot or review-automation comments. The goal is not to ignore Bugbot by default. The goal is to stop treating every comment as a required code change.

## 决策标准（rubric）
## Decision rubric

动手之前，先给每个 Bugbot 讨论线程分类：

Classify each Bugbot thread before acting:

- `fix`：意见指出一个可信的正确性、安全、隐私、数据丢失、鉴权、计费、迁移、幂等性、竞态或已上线行为问题。在拥有该代码的最底层 PR 中修复，然后回复提交 SHA 并解决该线程。
  `fix`: The comment identifies a plausible correctness, security, privacy, data loss, auth, billing, migration, idempotency, race, or shipped-behavior issue. Fix it in the lowest owning PR, then reply with the commit SHA and resolve the thread.
- `dismiss`：意见符合某个已记录的低风险噪声模式，并且当前代码或上下文证明该顾虑无需改动代码。简短回复理由并解决该线程。
  `dismiss`: The comment matches a documented low-risk noisy pattern, and the current code/context proves the concern does not need a code change. Reply with a short reason and resolve the thread.
- `ask`：意见是新的、高严重度的、涉及安全/隐私/数据的，或者含糊不清。去问用户，不要猜测。
  `ask`: The comment is novel, high-severity, security/privacy/data-related, or ambiguous. Ask the user instead of guessing.

拿不准就问。跳过一条噪声大的代码质量意见代价很小；跳过真实的数据或安全 bug 代价可不小。

When in doubt, ask. Skipping a noisy code-quality comment is cheap; skipping a real data or security bug is not.

## 已学模式格式
## Learned pattern format

以后新增模式都采用这种格式：

Add future patterns in this shape:

```markdown
### <short pattern name>

- Confidence: candidate | recurring | strong
- Skip when: <conditions that must be true>
- Do not skip when: <risk boundaries>
- Example signal: <phrases or code context that identify the pattern>
- Source: <PR/comment URL or short historical note>
```

只有一个或两个例子时用 `candidate`。经过多次真实驳回后再用 `recurring`。只有当模式范围窄、经过反复验证且风险低时，才用 `strong`。

Use `candidate` for one or two examples. Use `recurring` after multiple real dismissals. Use `strong` only when the pattern is narrow, repeatedly verified, and low-risk.

## 反复出现的可跳过候选模式
## Recurring skip candidates

### 有意为之的 UI 或设计系统视觉变更
### Intentional UI or design-system visual changes

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：PR 描述、截图、设计评审或邻近代码明确说明了这项视觉变更，而 Bugbot 的意见只是在重复说某个共享的视觉默认值变了。
  Skip when: The PR description, screenshots, design review, or nearby code makes the visual change explicit, and the Bugbot comment is only restating that a shared visual default changed.
- 不跳过条件（Do not skip when）：意见指出的是可访问性、焦点可见性、键盘导航、颜色对比度，或 PR 并未有意改动的组件 API 契约。
  Do not skip when: The comment points to accessibility, focus visibility, keyboard navigation, color contrast, or a component API contract that the PR did not intentionally change.
- 示例信号（Example signal）：关于焦点轮廓、按钮尺寸、间距或共享组件视觉默认值的意见，且负责人回复“有意为之”或“本来就这样设计”。
  Example signal: Comments about focus outlines, button sizes, spacing, or shared component visual defaults where the owner replies "intentional" or "intended".

### Bugbot 看不到的 upstack 或栈内局部用法
### Upstack or stack-local usage Bugbot cannot see

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：Bugbot 把某个导出、组件、辅助函数或文件标为未使用，而当前代码托管平台（forge）的 PR 列表与 diff、上层栈（upstack）的 diff 或 PR 上下文表明，PR 栈里更靠后的 PR 会用到它。
  Skip when: Bugbot flags an export, component, helper, or file as unused, and the active forge's PR list and diffs, upper-stack diffs, or PR context show it is used by a later PR in the stack.
- 不跳过条件（Do not skip when）：当前 PR 不属于任何 PR 栈、该符号是公共 API，或所谓的 upstack 用法无法核实。
  Do not skip when: The current PR is not part of a stack, the symbol is public API, or the supposed upstack use cannot be verified.
- 示例信号（Example signal）：意见说“导出的组件从未被使用”，而人工回复类似“上层栈里在用”。
  Example signal: "Exported component is never used" with a human reply like "used upstack".

### 并行实现期间的临时重复
### Temporary duplication during parallel implementation

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：PR 有意重复少量代码，让新路径与一条正在被删除、替换或验证中的旧路径并行存在。
  Skip when: The PR intentionally duplicates a small amount of code to keep a new path parallel to an old path that is being deleted, replaced, or proven out.
- 不跳过条件（Do not skip when）：重复的代码会改变安全、计费、数据访问或 API 行为，或者一个长期存在的共享抽象明显能降低风险。
  Do not skip when: The duplicated code changes security, billing, data access, API behavior, or a long-lived shared abstraction would clearly reduce risk.
- 示例信号（Example signal）：意见说“大量重复”或“重复的校验逻辑”，而负责人解释旧路径将被删除，或重复逻辑是有意保持局部的。
  Example signal: "Significant duplication" or "duplicated validation logic" where the owner explains the old path will be deleted or the duplicate logic is intentionally local.

### 现有框架或组件不变量已覆盖该警告
### Existing framework or component invariant covers the warning

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：该顾虑已由共享组件、框架契约、类型不变量或单一事实来源保证，且能在当前 diff 或邻近代码中看到。
  Skip when: The concern is already guaranteed by a shared component, framework contract, type invariant, or single source of truth visible in the current diff or nearby code.
- 不跳过条件（Do not skip when）：该不变量只是假定而未被强制执行、依赖时序，或跨越了值可能发生分歧的异步/状态边界。
  Do not skip when: The invariant is assumed but not enforced, depends on timing, or crosses async/state boundaries where values can diverge.
- 示例信号（Example signal）：意见指出内层 popover 缺少 max-height，而共享 popover 已经强制约束视口边界；或者指出可空值问题，但本地检查的值与传入的值来自同一来源。
  Example signal: Comments about missing max-height on an inner popover when the shared popover enforces viewport bounds, or nullable values where the local checked value and passed value share the same source.

### 负责人声明的后续事项或延后清理
### Owner-declared follow-up or deferred cleanup

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：PR 负责人明确表示该问题是已知的后续事项，当前 PR 没有让该行为变差，且意见不涉及高风险领域。
  Skip when: The PR owner explicitly says the issue is a known follow-up, the behavior is not made worse by the current PR, and the comment is not about a high-risk area.
- 不跳过条件（Do not skip when）：agent 是在没有负责人参与的情况下行事、问题属于中/高严重度的产品行为，或者延后处理会合入一个新的回归。
  Do not skip when: The agent is acting without owner input, the issue is medium/high severity product behavior, or deferring would merge a new regression.
- 示例信号（Example signal）：“这个我以后再操心”或“我们最终会把它删掉”。
  Example signal: "I'll worry about that later" or "we'll delete this eventually".

### 自行撤回或明确为误报的规则意见
### Self-withdrawn or explicit false-positive rule comments

- 置信度（Confidence）：recurring
  Confidence: recurring
- 跳过条件（Skip when）：意见正文或 Bugbot 之后的回复明确表示该发现已撤回、符合规则或属于误报，并且 agent 能在本地核实相关规则。
  Skip when: The comment body or a later Bugbot reply explicitly says the finding is withdrawn, compliant, or a false positive, and the agent can verify the relevant rule locally.
- 不跳过条件（Do not skip when）：唯一的证据只是有人在未作解释的情况下对高风险问题说“误报”。
  Do not skip when: The only evidence is a human saying "false positive" on a high-risk issue without explanation.
- 示例信号（Example signal）：关于文件命名规则的意见，其正文自己说该文件已经合规。
  Example signal: A file-naming rule comment whose body says the file is already compliant.

## 默认先问
## Ask by default

不要自动跳过以下类别，即使之前的某个 PR 驳回过类似意见：

Do not auto-skip these categories, even if a previous PR dismissed something similar:

- 安全、隐私、鉴权、计费、数据保留、训练数据和权限边界方面的发现。
  Security, privacy, auth, billing, data retention, training-data, and permission-boundary findings.
- 高严重度的发现。
  High-severity findings.
- 迁移、schema、幂等性、并发和跨系统行为方面的发现。
  Migration, schema, idempotency, concurrency, and cross-system behavior findings.
- 建议的修复很小、能明显降低风险且不改变产品意图的意见。
  Comments where the suggested fix is small and clearly reduces risk without changing product intent.

历史数据表明，人类有时也会驳回安全/数据流方面的意见。要把这些当作负责人的个案判断，而不是全团队通用的跳过规则。

Historical data showed humans sometimes dismiss security/data-flow comments. Treat those as owner judgment calls, not team-wide skip rules.

## 近期看护中得到的候选经验
## Candidate learnings from recent babysits

在看护过程中或结束后，如果新的经验看起来对团队有用但还不成熟，就作为候选经验追加到这里。一旦多个 PR 证实了某个模式，优先把其中反复出现的候选提升到上一节。

Append new candidate learnings here during or after babysitting when they look team-useful but not yet mature. Prefer promoting recurring candidates into the section above once several PRs confirm the pattern.

### 手工重新实现浏览器原生行为
### Manual reimplementations of native browser behavior

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：几乎从不跳过。当 diff 用人工实现替换浏览器原生行为（原生 sticky → JS 定位克隆，原生滚动定位 → 转发 wheel/touch 事件，paint-order 遮挡 → mask/clip-path）时，Bugbot 针对这类代码提出的逻辑 bug 发现一直是合理的。
  Skip when: Practically never. When a diff replaces native browser behavior with a manual equivalent (native sticky → JS-positioned clones, native scroll targeting → forwarded wheel/touch events, paint-order occlusion → masks/clip-path), Bugbot's logic-bug findings against that code have been consistently legitimate.
- 不跳过条件（Do not skip when）：发现涉及此类代码中的事件转发缺口（wheel deltaMode、触摸平移、边缘滚动链、点击容差 tap slop）、mask/clip 命中测试分歧，或 observer 与 React 状态之间的时序竞态。默认修复。
  Do not skip when: The finding concerns event-forwarding gaps (wheel deltaMode, touch pans, scroll-chaining at edges, tap slop), mask/clip hit-testing divergence, or observer-vs-React state timing races in such code. Default to fix.
- 示例信号（Example signal）：“mask 不影响命中测试”、“overlay 阻挡滚轮滚动”、“忽略 deltaMode”、“在 React 应用状态之前就在 IntersectionObserver 回调里运行”。
  Example signal: "masks do not affect hit-testing", "overlay blocks wheel scroll", "ignores deltaMode", "runs in the IntersectionObserver callback before React applies state".
- 来源（Source）：一个 sticky 遮挡 PR：Bugbot 跑了六轮，提出大约十八条发现，每一条都修复了，没有驳回。
  Source: one sticky-occlusion PR: six Bugbot passes, roughly eighteen findings, every one fixed rather than dismissed.

### 契约测试漂移的说法很容易验证——先跑测试
### Contract-test drift claims are cheaply verifiable — run the test first

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：验证本身绝不能跳过，它只花一条命令。当某个 PR 带有一个锁定协议或文档措辞的契约测试（对 SKILL.md 做正则匹配、对文档措辞做快照），而 Bugbot 声称“测试与文档不再一致”（或反过来）时，先在 PR tip 上运行那个测试，再分类。跑出红色结果就能实证该说法；跑出绿色结果就是驳回回复的具体反证。
  Skip when: Never skip the verification itself; it costs one command. When a PR ships a contract test that pins protocol or documentation prose (regexes over a SKILL.md, snapshot of doc wording), and Bugbot claims "the test no longer matches the doc" (or vice versa), run that test on the PR tip before classifying. A red run confirms the claim empirically; a green run is a concrete disproof for the dismissal reply.
- 不跳过条件（Do not skip when）：不适用——这是一个验证捷径，不是驳回模式。注意，重复轮次中“倾向驳回”的启发式在这里会误判：锁定措辞的测试之所以漂移，恰恰是因为之前的修复轮次改了措辞。
  Do not skip when: n/a — this is a verification shortcut, not a dismissal pattern. Note that repeat-pass lean-dismiss heuristics would misfire here: prose-pinning tests drift precisely BECAUSE earlier fix rounds edit the prose.
- 示例信号（Example signal）：某个 PR 的前几个修复提交改写了被锁定的段落，Bugbot 便声称“契约测试漏掉了修复前的等待”；在 tip 上运行该测试，失败的恰好就是被引用的那条断言。
  Example signal: "Contract test omits the pre-fix wait" on a PR whose earlier fix commits reworded the pinned passage; the test run on the tip failed on exactly the cited assertion.
- 来源（Source）：一个锁定措辞的 PR，Bugbot 跑了八轮；尽管之前每一轮都已修复并解决，第七轮的说法却是真的。
  Source: one prose-pinning PR with eight Bugbot passes; the claim was real on pass 7 despite every earlier pass being fixed-and-resolved.

### 同一 PR 后续已修复的过时安全评审发现
### Stale security-review finding already fixed later in the same PR

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：某次 agentic 安全评审（或类似评审）声称缺少某个授权/校验调用，而当前 PR tip 明确包含那道一模一样的闸门（并带测试），通常是在评审运行之后某个后续加固提交里加上的。
  Skip when: An agentic security review (or similar) claims a missing authz/validation call, and the current PR tip clearly includes that exact gate (with tests), typically added in a later hardening commit after the review ran.
- 不跳过条件（Do not skip when）：所引用的辅助函数对讨论中的主体（principal）是空操作、检查运行在它所守卫的副作用之后，或缺少针对所称主体的覆盖。
  Do not skip when: The cited helper is a no-op for the principal under discussion, the check runs after the side effect it guards, or coverage for the claimed principal is missing.
- 示例信号（Example signal）：一条 HIGH 级别的“缺少授权检查”发现，而在 tip 上那个确切的守卫已经在该副作用之前被调用。
  Example signal: A HIGH "missing authorization check" finding while the exact guard is already called before the side effect on the tip.
- 来源（Source）：一个 webhook 端点 PR，其加固提交晚于评审运行。
  Source: one webhook-endpoint PR whose hardening commit postdated the review run.

### 放宽刻意收窄的错误条件会掩盖真正的错误
### Widening a deliberately narrow error condition would mask the real error

- 置信度（Confidence）：candidate
  Confidence: candidate
- 跳过条件（Skip when）：发现要求把一个收窄的错误条件（特定的 `errno`、错误码或状态类别）放宽成笼统捕获，而这种收窄编码了真实的区分。典型形态是以 `ENOENT` 为条件的依赖回退：“二进制未安装”与“命令运行了但失败了”是两种不同情况。只要退出码非零就重试，会让本来合理的失败（未找到、鉴权过期、网络）再去跑一遍回退，然后汇报回退的错误，把真正的错误藏起来。
  Skip when: The finding asks to broaden a narrow error condition (a specific `errno`, error code, or status class) into a catch-all, and that narrowness encodes a real distinction. The canonical shape is a dependency fallback gated on `ENOENT`: "binary is not installed" is a different situation from "the command ran and failed". Retrying on any non-zero exit would re-run a legitimate failure (not found, expired auth, network) against the fallback and then report the fallback's error, hiding the true one.
- 不跳过条件（Do not skip when）：收窄的条件漏掉了同一类别中的另一种情况（另一个“二进制不可用”的 errno，如 `EACCES`，或另一种传输层失败）、未处理的路径会丢失数据或留下部分状态，或者重试是幂等的且原始错误仍会被暴露出来。
  Do not skip when: The narrow condition misses a case in the SAME category (another "binary unusable" errno such as `EACCES`, another transport-level failure), the unhandled path loses data or leaves partial state, or the retry is idempotent AND the original error is still surfaced.
- 示例信号（Example signal）：“只在 X 因 ENOENT 失败时才重试……即使存在可用的 Y 也从不尝试回退”，指向的代码里，回退是为缺少依赖而准备的，而不是为操作失败准备的。
  Example signal: "only retries when X fails with ENOENT … never tries the fallback even when a working Y exists", pointing at code whose fallback exists for a missing dependency rather than a failed operation.
- 来源（Source）：一个 CLI 改名 PR，其回退是为缺少二进制而存在，而非为命令失败而存在。
  Source: one CLI-rename PR whose fallback existed for a missing binary rather than a failed command.
