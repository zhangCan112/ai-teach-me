# 构建改动并清理 diff
# Build the change and clean the diff

构建类剧本共享同一条纪律：说出你观察到的现象，让剧本去索要证据。本页展示每类常见构建任务该在提示词里写什么，然后是让 diff 保持便于评审的清理习惯。

The build playbooks share one discipline. Say what you observed, and let the playbook demand the evidence. This page shows what to put in the prompt for each common build task, then the cleanup habit that keeps diffs reviewable.

## 把你知道的写进各个构建剧本的提示词
## Prompt each build playbook with what you know

缺陷提示词要说清症状，并要求先复现：

A bug prompt states the symptom and asks for a reproduction first:

```text
/poteto-mode 这条命令重试后会输出两条记录。先复现，再修复并验证。
/poteto-mode this command emits two records after a retry. repro first, then fix and verify.
```

新功能提示词要说明行为，以及哪些东西绝不能变：

A feature prompt states the behavior and what must not change:

```text
/poteto-mode 加一个 --json 标志。文本输出保持逐字节一致。两种形式都要验证。
/poteto-mode add a --json flag. text output stays byte-identical. verify both forms.
```

重构提示词要在动结构之前把行为钉死：

A refactoring prompt pins behavior before structure moves:

```text
/poteto-mode 把解析挪进一个模块，行为零变化。先记录当前的输出，改完证明它没有变。
/poteto-mode move parsing into one module, zero behavior change. record the current output first and prove it's unchanged after.
```

性能提示词要给出测量数据，而不是印象：

A perf prompt states the measurement, not an impression:

```text
/poteto-mode 在这个 fixture 上启动要 1.8s。追踪它，修复测出来的原因，给我看修改前后。
/poteto-mode startup takes 1.8s on this fixture. trace it, fix the measured cause, show me before and after.
```

每一条都会路由到对应的剧本（[修复缺陷](../../skills/poteto-mode/playbooks/bug-fix.md)、[新功能](../../skills/poteto-mode/playbooks/feature.md)、[重构](../../skills/poteto-mode/playbooks/refactoring.md)、[性能问题](../../skills/poteto-mode/playbooks/perf-issue.md)），由剧本补上你没打出来的步骤：先复现再修复、先给数据形状命名再实现、先钉死行为再调整结构、先做性能剖析再优化。

Each of these routes to its playbook ([Bug fix](../../skills/poteto-mode/playbooks/bug-fix.md), [Feature](../../skills/poteto-mode/playbooks/feature.md), [Refactoring](../../skills/poteto-mode/playbooks/refactoring.md), [Perf issue](../../skills/poteto-mode/playbooks/perf-issue.md)), and the playbook supplies the steps you didn't type: reproduce before fixing, name the data shape before implementing, pin behavior before restructuring, profile before optimizing.

要持续改进某一个数字，用[指标爬坡剧本](../../skills/poteto-mode/playbooks/hillclimb.md)。给它指标、目标和一个尝试次数下限，它就会在冻结的测量 harness 上每次循环验证一个假设。有收益的保留，其余全部回退。

For sustained improvement of one number, there's the [Hillclimb playbook](../../skills/poteto-mode/playbooks/hillclimb.md). Give it the metric, a target, and a floor on attempts, and it loops one hypothesis at a time with a frozen measurement harness. It keeps wins and reverts everything else.

两个性能类剧本都会用 [`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 审核自己的数字。性能问题剧本会审查它的基线以及之后的每一个数字，指标爬坡剧本会在冻结之前审查它的 harness。[验证并交付上线](./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist)一节说明了什么时候该由你亲自输入这个命令。

Both perf playbooks run [`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) on their numbers. Perf issue vets its baseline and every number after it, and Hillclimb vets its harness before freezing it. [Verify and ship](./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist) shows when to type it yourself.

有时你想先拿到原因，再谈任何修复。对于正在发生的症状，比如内存泄漏、空闲 CPU 空转或视觉故障，[运行时取证剧本](../../skills/poteto-mode/playbooks/runtime-forensics.md)会给运行中的进程插桩。对于你已经抓到的性能剖析数据，[追踪取证剧本](../../skills/poteto-mode/playbooks/trace-forensics.md)会读取产物，把热点帧映射回源码。两者都只返回诊断结论，不给出修复：

Sometimes you want the cause before any fix. For a live symptom, such as a leak, an idle CPU spin, or a visual glitch, the [Runtime forensics playbook](../../skills/poteto-mode/playbooks/runtime-forensics.md) instruments the running process. For a profile you already captured, the [Trace forensics playbook](../../skills/poteto-mode/playbooks/trace-forensics.md) reads the artifact and maps the hot frame to source. Both return a diagnosis, not a fix:

```text
/poteto-mode 这是慢启动的 cpuprofile。告诉我时间花在哪，哪些源码行该负责。先不要修。
/poteto-mode here's a cpuprofile from the slow startup. tell me where the time goes and which source lines own it. no fix yet.
```

## 用 `/tdd` 先写失败的测试
## Write the failing test first with `/tdd`

当缺陷有一条便宜的本地测试路径时，整个提示词可以只有两个词：

When a bug has a cheap local test path, the whole prompt can be two words:

```text
/tdd 实现
/tdd implement
```

结合上下文，这就够了。[`/tdd`](../../skills/tdd/SKILL.md) 会先写出因预期原因而失败的最小测试，再写修复，然后重跑测试。如果写测试需要大范围搭建 harness 或脆弱的 mock，技能会说明，并改用最接近的可执行检查。一条真实命令若是更强的证据，就不要硬凑测试。

In context, that's enough. [`/tdd`](../../skills/tdd/SKILL.md) writes the smallest test that fails for the intended reason, then the fix, then reruns the test. If a test would need broad harness setup or brittle mocks, the skill says so and uses the closest executable check instead. Don't force a test where a real command is stronger evidence.

## 按名字加载 TypeScript 规则
## Load the TypeScript rules by name

[`typescript-best-practices`](../../skills/typescript-best-practices/SKILL.md) 把类型系统原则变成具体规则：可辨识联合、边界处用 `unknown`、穷尽变体、从 schema 派生类型。它不会自行加载，所以任务涉及 `.ts` 或 `.tsx` 文件时，手动输入 `/typescript-best-practices`。

[`typescript-best-practices`](../../skills/typescript-best-practices/SKILL.md) turns the type-system principles into concrete rules: discriminated unions, `unknown` at boundaries, exhaustive variants, schema-derived types. It doesn't load on its own, so type `/typescript-best-practices` when a task touches `.ts` or `.tsx` files.

## 提交之前先清理
## Clean before you commit

[发起 PR 剧本](../../skills/poteto-mode/playbooks/opening-a-pr.md)会在每次提交前对 diff 运行 `/deslop`，poteto-mode 则对 PR 描述和提交正文应用 [`/unslop`](../../skills/unslop/SKILL.md)。`/deslop` 随 `cursor-team-kit` 插件提供，不在 pstack 里。如果你没有它，就用大白话要求同样的结果：删掉叙述性注释、没有依据的守卫、已死的兼容路径以及无关改动。

The [Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) runs `/deslop` on the diff before each commit, and poteto-mode applies [`/unslop`](../../skills/unslop/SKILL.md) to the PR description and commit bodies. `/deslop` ships in the `cursor-team-kit` plugin, not in pstack. If you don't have it, ask for the same outcome in plain words: remove narrating comments, unsupported guards, dead compatibility paths, and unrelated edits.

对于文字，`/unslop` 接收一个目标和你有的任何额外规则：

For prose, `/unslop` takes a target and any extra rules you have:

```text
/unslop 处理 readme 的改动，不要用长破折号
/unslop the readme changes, no emdashes
```

你会发展出自己的简写。像 `unslop that, tighten it` 这种简短的提示词，技能也能准确读出意图。

You'll develop your own shorthand. The skill reads intent fine from terse prompts like `unslop that, tighten it`.

## 用 `/no-comments` 剥离注释
## Strip the comments with `/no-comments`

注释需要单独过一遍，而且不能交给写它的那个 agent。作者维护自己的注释，就像你会维护自己的注释一样。所以在评审之前，把它们交给一双全新的眼睛：

Comments need their own pass, and not from the agent that wrote them. An author defends its comments the way you'd defend yours. So before review, hand them to fresh eyes:

```text
/no-comments 处理这个 diff
/no-comments the diff
```

[`/no-comments`](../../skills/no-comments/SKILL.md) 会派生 [Comment Sicko](../../agents/comment-sicko.md)——一位只读评审者，它的保留清单很短：许可证头、公共 API 的文档注释、解释代码本身无法表达之事的链接、由你无法改变的外部依赖所强加的行为。其余一律删掉。你自己代码里的意外之处不会因此得到豁免。注释会以重构标记的形式返回，`/no-comments` 会把它接受的那些标记从根因上修掉。当注释宣称某项约束（比如“不要删”）时，技能会提议把这一宣称编码成类型、测试或 lint 规则。无论哪种情况，注释最终都会被拿掉。

[`/no-comments`](../../skills/no-comments/SKILL.md) spawns [Comment Sicko](../../agents/comment-sicko.md), a read-only reviewer with a short keep list: license headers, doc comments on a public API, links that explain what code can't, behavior forced by an external dependency you can't reshape. Everything else goes. A surprise in your own code gets no such pass. The comment comes back as a refactor flag, and `/no-comments` fixes the flags it accepts at the root cause. When a comment claims a constraint, "do not remove", the skill offers to encode the claim as a type, test, or lint. Either way, the comment comes out.

分工值得理清楚：`/deslop` 清掉代码里的 slop（AI 味的低质产出），`/unslop` 清掉文字里的 AI 腔，`/no-comments` 把注释交给一位不是作者的评审者。

The division of labor is worth keeping straight. `/deslop` cleans slop out of the code, `/unslop` cleans it out of prose, and `/no-comments` hands the comments to a reviewer who didn't write them.

**坑：** 清理不是可有可无的打磨。带着叙述性注释和防御性死重的 diff，在评审者读来就是没做完，而下一条 bug 正藏在多出来的代码里。如果 diff 显得注水，就在提交前说 `deslop it`，不要等评审点名了再补。

**Pitfall:** cleanup is not optional polish. A diff with narrating comments and defensive dead weight reads as unfinished to reviewers, and the extra code is where the next bug hides. If the diff feels padded, say `deslop it` before you commit, not after review calls it out.

下一章：[验证并交付上线](./06-verify-and-ship.md)。

Next: [Verify and ship](./06-verify-and-ship.md).
