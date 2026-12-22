# 值得照抄的提示词
# Prompts worth copying

把真实的路径、技能和完成检查替换进去。口语化的说法也管用。

Swap in the real paths, skills, and done checks. Informal wording works.

## 理解
## Understand

- `/poteto-mode 阅读 <thread>。用你自己的话、用平实的英语复述底层问题。`
  `/poteto-mode read <thread>. restate the underlying issue in your own words, in plain english.`
- `/in-your-own-words <long or messy ask>`（冗长或杂乱的需求）
  `/in-your-own-words <long or messy ask>`
- `/sharpen <the prompt you're about to send>`（你即将发送的那条提示词）
  `/sharpen <the prompt you're about to send>`
- `/reframe <what you're building, in your own words>`（用你自己的话描述你正在构建的东西）
  `/reframe <what you're building, in your own words>`
- `/poteto-mode 调查为什么会出现 <symptom>。告诉我目前已知什么、用了哪些数据，以及你最好的几个假设。先不要改任何代码。`
  `/poteto-mode investigate why <symptom>. give me what we know, what data you used, and your best hypotheses. don't change any code yet.`
- `用 /how 理解 <subsystem>，然后用 /why 查明它最近为什么坏了。`
  `use /how to understand <subsystem>. then use /why to find out why it broke recently.`
- `/recall 我上周在 <topic> 上的工作，然后阅读 <issue>。`
  `/recall my work on <topic> from last week, then read <issue>.`
- `/teach 讲给我听：为什么用这种方式而不是 <other way> 来实现。你做了哪些取舍？`
  `/teach me why you implemented it this way and not <other way>. what did you trade off?`
- `/poteto-mode 接手这个分支。阅读决策日志，找出已完成的部分，然后继续。不要重做已完成的工作。`
  `/poteto-mode take over this branch. read the decision log, find what's done, and continue. don't redo finished work.`

## 构建
## Build

- 缺陷：`/poteto-mode <symptom>`，先复现，再修复并验证。
  Bug: `/poteto-mode <symptom>. repro first, then fix and verify.`
- 应用里的缺陷：`/poteto-mode` 用 `/verify-<app>` 复现这个问题。如果能在 `main` 上复现，就修复它，并给我看一段视频作为证据。
  Bug in an app: `/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.`
- 有低成本测试的缺陷：`/poteto-mode` 先复现 <bug>。如果有低成本的测试路径，就用 `/tdd` 处理它。然后修复并重跑。
  Bug with a cheap test: `/poteto-mode repro <bug> first. if there's a cheap test path, /tdd it. then fix and rerun.`
- 新功能：`/poteto-mode` 添加 <behavior>。<current output> 保持逐字节一致。两者都要验证。
  Feature: `/poteto-mode add <behavior>. <current output> stays byte-identical. verify both.`
- 重构：`/poteto-mode` 把 <code> 移进一个模块，行为零变化。先记录当前输出，并在改动后证明输出没变。
  Refactor: `/poteto-mode move <code> into one module, zero behavior change. record the current output first and prove it's unchanged after.`
- 性能：`/poteto-mode` 在 <fixture> 上 <operation> 要花 <time>。追踪它，修复实测出的原因，给我看改动前后的数据。
  Perf: `/poteto-mode <operation> takes <time> on <fixture>. trace it, fix the measured cause, show me before and after.`

## 设计与计划
## Design and plan

- `/poteto-mode 为 <feature> 做几个方案的原型。截图或录视频给我对比。`
  `/poteto-mode prototype a few options for <feature>. take screenshots or videos for me to compare.`
- `/poteto-mode 我们需要 <feature>。先用 /architect 定好架构，并用原型回答悬而未决的问题。继续之前先让我审阅。`
  `/poteto-mode we need <feature>. /architect it first, and answer open questions with prototypes. let me review before proceeding.`
- `/poteto-mode 先写一份教程，讲我会怎么使用 <new package>。然后用 /teach 讲给我听，为什么它比现在用的这个更好。`
  `/poteto-mode write a tutorial for how i would use <new package> first. then /teach me why it beats the current one.`
- 用 `/arena` 对这个对话和我们的思路征求第二意见。
  `ask /arena for a second opinion on this thread and our approach.`
- `/poteto-mode 把这个设计变成一份计划。拆成小而可验证的 PR，每个 PR 都带自己的验证步骤。`
  `/poteto-mode turn this design into a plan. small verifiable PRs, each with its own verification steps.`
- `/poteto-mode 规划把 <library> 迁移到 <target>。拆成小而可验证的 PR。结果必须与原始版本完全一致，连 bug 也一样。`
  `/poteto-mode plan the migration of <library> to <target>. small verifiable PRs. the result must match the original exactly, bugs included.`

## 审查与发布
## Review and ship

- `/interrogate 整个分支，但要带着怀疑。先不要改任何东西。除非是真的 bug 或回归，否则不要挑小毛病。` 还要读 Dropped 列表。
  `/interrogate the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's a real bug or regression.` Read the Dropped list too.
- `/no-prose <dir or repo>` 会审计面向 agent 的 Markdown，把可强制执行的规则编码进代码和 lint 检查，再用盲评消融删去其余部分。
  `/no-prose <dir or repo>` audits agent-facing markdown, encodes enforceable rules in code and lints, and prunes the rest by blinded ablation.
- `/create-formal-verification-skill` 证明 <property> 在 <module> 中成立，即使 <steps> 交错执行或重试。这段代码有合并或重构之后：`/maintain-formal-verification-skill`。
  `/create-formal-verification-skill prove <property> holds in <module>, even when <steps> interleave or retry.` After merges or refactors in that code: `/maintain-formal-verification-skill`.
- `/swarm` 用各自的检查脚本检查 <dir> 下的每个包。每个包一个 worker。只出一份报告。
  `/swarm check every package under <dir> against its check script. one worker per package. one report.`
- `/poteto-mode` 发起 PR。提交要小而有序，描述里附上证据。
  `/poteto-mode open the pr. small ordered commits, evidence in the description.`
- `/poteto-mode` 看护这个 PR，让它变绿。只问状态：`/poteto-mode check on pr <number>`，还有什么没处理完的？
  `/poteto-mode babysit this pr. get it green.` For status only: `/poteto-mode check on pr <number>. anything outstanding?`
- `/poteto-mode land the stack`（合入整个 PR 栈）。
  `/poteto-mode land the stack.`

## 离开与回来
## Away and back

- `/poteto-mode 我去睡了。在一个基于 <base> 的全新 worktree 里完成 <goal>。完成的标准是 <checks>。维护一份决策日志。提交前不要问我。用 /loop 循环到完成为止。如果几个小时后确实卡住了，就停下来，把原因写清楚。`
  `/poteto-mode im going to bed. <goal> in a fresh worktree off <base>. done means <checks>. keep a decision log. don't ask me before committing. /loop until done. if you're truly stuck after a few hours, stop and write up why.`
- `/show-me-your-work 帮我回顾你昨晚做了什么。` 先读它的 Attention 一节。
  `/show-me-your-work catch me up on what you did last night.` Read its Attention section first.
- `/ketchup` 帮你回顾本对话自你上一条消息以来的内容，并列出每个等你拍板的事项。
  `/ketchup` catches you up on this chat since your last message and lists every call that waits on you.
- `/poteto-mode` 对这个队列开启全自动驾驶。每一项彼此独立。
  `/poteto-mode full autopilot on this queue. each item is independent.`
- `/poteto-mode` 自动驾驶处理这些改动，但不要合并。我自己来合入。
  `/poteto-mode autopilot these changes, but don't merge. i'll land them.`
- `/reflect` 记下我们学到的经验，让下一次运行不再重蹈覆辙。只批准会改变未来决策的修改。
  `/reflect capture what we learned so the next run doesn't repeat it.` Approve only edits that change a future decision.
- `/bro` 用平实的话重述上一条回复。
  `/bro` restates the last reply in plain words.
