# pstack（技能包）
# pstack

我是 [poteto](https://x.com/poteto)。我不是总裁或 CEO，但我在 Meta、Netflix 和 Cursor 跟几百万行代码打过交道。我也是 React 核心团队的成员，参与构建和维护 React Compiler。

i'm [poteto](https://x.com/poteto). i'm not a president or ceo, but i've worked with millions of lines of code at Meta, Netflix, and Cursor. i'm also on the react core team where i help build and maintain react compiler.

越来越多人觉得 AI 写出的 slop（AI 味的低质产出）代码太多了。我同意。我不想弄得像一支二十人的 slop 写手团队那样去交付上线。没有质量的吞吐量不是我想追求的目标。想快，先往深里走。

there's a growing sense that ai writes too much slop code. i agree. i don't want to ship like a team of twenty slop artists. throughput without quality is not a goal i aspire to. if you want to go fast, go deep first. 

**pstack 就是我的答案。** 这些正是我每天在 Cursor 用来交付高质量代码的技能。它把 Cursor 变成一支真正的工程团队。目标不是最大化 loc（代码行数），事实上恰恰相反。pstack 帮你写得更少，但质量更高。

**pstack is my answer.** these are the same skills i use every day to ship high quality code at Cursor. this turns cursor into a real engineering team. the goal is not to maximize loc, in fact it's the opposite. pstack helps you write less, but higher quality code.

**pstack 给你无所畏惧的并行能力。** 当你能在一个 agent 上往深里做，并相信它能写出可验证的好代码时，你才真的能放心并行。用 `poteto-mode` 启动多个 agent，相信它们会对自己的工作应用严格的工程原则。

**pstack gives you fearless parallelism.** when you can go deep on one agent and trust it to write good, verifiable code, you can truly parallelize with confidence. start multiple agents up with `poteto-mode` and trust that they'll apply rigorous engineering principles to their work.

**Cursor 让你兼得各家之长。** 每个前沿模型都有长处和短板。pstack 可以用任何模型。事实上，我的许多技能都采用多模型工作流，发挥每个模型独特的优势。

**cursor gives you the best of all worlds.** every frontier model has its strengths and weaknesses. use any model with pstack. in fact, many of my skills use multi-model workflows to take advantage of each model's unique strengths.

fork 它，改进它，让它成为你自己的东西。欢迎提 PR！

fork it. improve it. make it yours. PRs are welcome! 

## 安装
## install

```bash
/add-plugin pstack
```

在 Claude Code 中：

in claude code:

```bash
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```

Claude Code 对第三方 marketplace 默认关闭自动更新，所以 pstack 会停留在你安装时的版本。要打开自动更新，运行 `/plugin`，打开 **marketplaces** 标签页，选择 `cursor-plugins`，再选择 **enable auto-update**。要手动更新一次，运行 `claude plugin update pstack@cursor-plugins`。

claude code leaves auto-update off for third-party marketplaces, so pstack stays on the version you installed. to turn it on, run `/plugin`, open the **marketplaces** tab, select `cursor-plugins`, and choose **enable auto-update**. to update once by hand, run `claude plugin update pstack@cursor-plugins`.

Claude Code 会给插件命令和 agent 加前缀，所以 `/poteto-mode` 要写成 `/pstack:poteto-mode`。[Claude Code 适配器](./docs/harness/claude-code.md) 映射了其余所有 Cursor 名称。在 Claude Code 中，`/pstack:setup-pstack` 会把你的模型选择写入 `~/.claude/rules/pstack-models.md`；某个步骤如果需要 Cursor 专有能力（比如 bugbot 或 automations），就会被跳过，并附一行说明。

claude code prefixes plugin commands and agents, so `/poteto-mode` is `/pstack:poteto-mode`. the [claude code adapter](./docs/harness/claude-code.md) maps every other cursor name. in claude code, `/pstack:setup-pstack` writes your model choices to `~/.claude/rules/pstack-models.md`, and a step that needs a cursor-only feature, such as bugbot or automations, is skipped with a one-line note.

Claude Code 安装的是 pstack 的生成副本，包含本 README 和指南，来源是仓库根目录的 [`harness/pstack/`](https://github.com/cursor/plugins/tree/main/harness/pstack)。改动 pstack 之后，在仓库根目录运行 `node scripts/generate-pstack-harness-trees.mjs` 并提交结果。生成副本过期时 CI 会失败。

claude code installs a generated copy of pstack, including this readme and the guide, from [`harness/pstack/`](https://github.com/cursor/plugins/tree/main/harness/pstack) at the repository root. after you change pstack, run `node scripts/generate-pstack-harness-trees.mjs` from the repository root and commit the result. ci fails while the generated copy is out of date.

## 快速上手
## get started

两步：

two steps:

1. 运行 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)，选一个推理预算（reasoning budget），再选你想用的模型。
   run [`/setup-pstack`](./skills/setup-pstack/SKILL.md), pick a reasoning budget, and choose which models you want.
2. 只要做任何需要严谨的事情，就用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。
   use [`/poteto-mode`](./skills/poteto-mode/SKILL.md) whenever you're doing anything that requires rigor.

第一次来？[pstack 指南](./docs/guide/README.md) 会带你走完一个真实任务：从设置、写提示词到验证和过夜运行。卡住了，或者不确定该用哪个技能？问 [`/poteto-help`](./skills/poteto-help/SKILL.md)。

new here? the [pstack guide](./docs/guide/README.md) walks you through a first real task, from setup and prompting through verification and overnight runs. stuck, or unsure which skill fits? ask [`/poteto-help`](./skills/poteto-help/SKILL.md).

就这些。其余技能按需使用，mode 技能会在需要时替你调用它们。开箱即用时，代码类委派（feature、refactoring、bug fix、perf、hillclimb）、文字表达和判断都交给 xhigh 档的 opus 5.5，任何角色都不会高于 xhigh。评审小组之外，fable 5.2 只在你点名时运行，或者在同一份任务简报跑了两轮 opus 5.5 都失败之后才运行。默认评审小组是 fable 5.2 / opus 5.5 / gemini 4 neon。[`/setup-pstack`](./skills/setup-pstack/SKILL.md) 可以改动其中任何一项。

that's it. the other skills are situational, and the mode skill uses them for you as needed. out of the box, code delegates (feature, refactoring, bug fix, perf, hillclimb), prose, and judgment go to opus 5.5 at xhigh, and no role runs above xhigh. outside a review panel, fable 5.2 runs only when you name it or after two opus 5.5 runs of the same brief fail. the default panel is fable 5.2 / opus 5.5 / gemini 4 neon. [`/setup-pstack`](./skills/setup-pstack/SKILL.md) changes any of it.

## 用法
## usage

在任务开始时使用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。它会读取你的请求，从一组剧本（playbook）中挑选一个，并在各步骤需要时运行其他技能。

use [`/poteto-mode`](./skills/poteto-mode/SKILL.md) at the start of a task. it reads your request, picks from a set of playbooks, and runs the other skills as the steps need them.

在输入任务之前，先从 `/` 菜单里选 `/poteto-mode`，这样 Cursor 会把该技能附加到消息上。

pick `/poteto-mode` from the `/` menu before you type your task, so cursor attaches the skill to the message.

### 直接用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)
### just use [`/poteto-mode`](./skills/poteto-mode/SKILL.md)

这个技能是主捷径。只要需要 agent 做严谨的工程工作，我就用它。它自带二十二个剧本：

this skill is the main shortcut. i use it whenever i need the agent to do rigorous engineering work. it comes with twenty-two playbooks:

```
/poteto-mode 这个 PR 有个隐蔽的 bug：即使空闲，滚动也会每 750ms 漂移一次。先复现，
再修复并验证。
/poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro
first, then fix and verify.
```

```
/poteto-mode 我要去睡了。就算 CI 偶发失败，也要把这个 PR 栈落地。我希望早上之前
全部合并完。
/poteto-mode i'm going to bed. land the stack even if ci flakes. i want everything merged by
morning.
```

<details>
<summary>二十二个剧本<br>the twenty-two playbooks</summary>

| 剧本<br>playbook | 适用场景<br>for |
|---|---|
| [调查](./skills/poteto-mode/playbooks/investigation.md)<br>[investigation](./skills/poteto-mode/playbooks/investigation.md) | 只读的提问。x 是怎么工作的，y 为什么这样设计，我们确定吗。<br>a read-only question. how does x work, why was y built this way, are we sure. |
| [修复缺陷](./skills/poteto-mode/playbooks/bug-fix.md)<br>[bug fix](./skills/poteto-mode/playbooks/bug-fix.md) | 复现缺陷，定位根因，并用运行时证据修复。<br>reproduce a defect, root-cause it, and fix with runtime evidence. |
| [性能问题](./skills/poteto-mode/playbooks/perf-issue.md)<br>[perf](./skills/poteto-mode/playbooks/perf-issue.md) | 追踪一处实测到的慢，并对照基线改进它。<br>trace a measured slowness and improve it against a baseline. |
| [指标爬坡](./skills/poteto-mode/playbooks/hillclimb.md)<br>[hillclimb](./skills/poteto-mode/playbooks/hillclimb.md) | 针对一个目标持续、科学地改进某一项指标：围绕假设循环，每次测量前后对比，每取得一次被认可的提升就提交一次 commit。<br>sustained, scientific improvement of one metric against a target, looping hypotheses with before/after measurement and one commit per accepted win. |
| [运行时取证](./skills/poteto-mode/playbooks/runtime-forensics.md)<br>[runtime forensics](./skills/poteto-mode/playbooks/runtime-forensics.md) | 借助插桩诊断线上症状（泄漏、空闲 CPU 空转、异常抖动）。<br>diagnose a live symptom (leak, idle-cpu spin, glitch) from instrumentation. |
| [追踪取证](./skills/poteto-mode/playbooks/trace-forensics.md)<br>[trace forensics](./skills/poteto-mode/playbooks/trace-forensics.md) | 诊断一份捕获到的性能剖析产物（cpuprofile、trace、spindump、堆快照）。<br>diagnose a captured profiling artifact (cpuprofile, trace, spindump, heap snapshot). |
| [新功能](./skills/poteto-mode/playbooks/feature.md)<br>[feature](./skills/poteto-mode/playbooks/feature.md) | 新行为或变更的行为，从具名的数据形态出发构建。<br>new or changed behavior, built from a named data shape. |
| [重构](./skills/poteto-mode/playbooks/refactoring.md)<br>[refactoring](./skills/poteto-mode/playbooks/refactoring.md) | 保持行为不变的结构或形态调整。<br>a behavior-preserving change to structure or shape. |
| [原型](./skills/poteto-mode/playbooks/prototype.md)<br>[prototype](./skills/poteto-mode/playbooks/prototype.md) | 一次性草图，用来低成本地做出设计或行为决策，或通过实际观察定夺一个靠经验才能回答的分叉。<br>a throwaway sketch to make a design or behavioral decision cheaply, or to settle an empirical fork by observing it. |
| [视觉一致性](./skills/poteto-mode/playbooks/visual-parity.md)<br>[visual parity](./skills/poteto-mode/playbooks/visual-parity.md) | 两种实现之间像素级一致的 UI 等价。<br>pixel-exact ui equivalence between two implementations. |
| [编写技能](./skills/poteto-mode/playbooks/authoring-a-skill.md)<br>[authoring a skill](./skills/poteto-mode/playbooks/authoring-a-skill.md) | 编写或编辑 SKILL.md。<br>writing or editing a SKILL.md. |
| [评测](./skills/poteto-mode/playbooks/eval.md)<br>[eval](./skills/poteto-mode/playbooks/eval.md) | 以盲评方式测试某个技能或提示词的改动如何影响 agent 行为。<br>test how a skill or prompt change affects agent behavior, blinded. |
| [看护](./skills/poteto-mode/playbooks/babysit.md)<br>[babysit](./skills/poteto-mode/playbooks/babysit.md) | 推动一个 PR 或一个 PR 栈达到可合并状态：冲突、评审讨论串、CI。<br>drive a pr or a stack to merge-ready: conflicts, review threads, ci. |
| [交付上线](./skills/poteto-mode/playbooks/shipping.md)<br>[shipping](./skills/poteto-mode/playbooks/shipping.md) | 独立验证一个全绿的 PR 栈，然后把连续验证通过的那一段自下而上落地：默认走 GitHub，或在 origin 可用时走 origin。<br>independently verify a green stack, then land the contiguous verified run bottom-up through github by default or origin when available. |
| [自主运行](./skills/poteto-mode/playbooks/autonomous-run.md)<br>[autonomous run](./skills/poteto-mode/playbooks/autonomous-run.md) | 不停下来，把一个长任务推进到完成。<br>drive a long task to completion without stopping. |
| [全自动驾驶](./skills/poteto-mode/playbooks/autopilot-full.md)<br>[autopilot-full](./skills/poteto-mode/playbooks/autopilot-full.md) | 让相互独立的 PR 一路跑到合并，每个 PR 一个负责人。一个 swarm 验证每个代码就绪的 head，之后对补丁的每次改动都重新检查。<br>run independent prs to merged with one owner per pr. a swarm verifies each code-ready head, and every later change to the patch gets a fresh check. |
| [自动驾驶栈](./skills/poteto-mode/playbooks/autopilot-stack.md)<br>[autopilot-stack](./skills/poteto-mode/playbooks/autopilot-stack.md) | 不带合并的 autopilot-full。构建并验证 PR 供操作者评审和落地，只把 PR 叠在它实际基于的 PR 之上。<br>autopilot-full without the merge. build and verify prs for the operator to review and land, stacking a pr only on a pr it builds on. |
| [会话接手](./skills/poteto-mode/playbooks/session-pickup.md)<br>[session pickup](./skills/poteto-mode/playbooks/session-pickup.md) | 恢复或接手前一个 agent 未完成的工作。<br>resume or take over a prior agent's in-flight work. |
| [安全暂停](./skills/poteto-mode/playbooks/pause-safely.md)<br>[pause safely](./skills/poteto-mode/playbooks/pause-safely.md) | 干净地挂起进行中的工作，以便之后恢复。<br>suspend in-flight work cleanly so it can be resumed later. |
| [多阶段计划](./skills/poteto-mode/playbooks/multi-phase-plan.md)<br>[multi-phase plan](./skills/poteto-mode/playbooks/multi-phase-plan.md) | 跨阶段或跨堆叠 PR 的工作。<br>work that spans phases or stacked PRs. |
| [工作树清理](./skills/poteto-mode/playbooks/worktree-cleanup.md)<br>[worktree cleanup](./skills/poteto-mode/playbooks/worktree-cleanup.md) | 通过清理已合并或已废弃的 worktree 以及过期的 iOS 模拟器来回收磁盘，带安全闸门。<br>reclaim disk by pruning merged or abandoned worktrees and stale ios simulators, safety-gated. |
| [发起 PR](./skills/poteto-mode/playbooks/opening-a-pr.md)<br>[opening a pr](./skills/poteto-mode/playbooks/opening-a-pr.md) | 用一组有序的小 commit 发起一个就绪的 PR，标题遵循 conventional commits，正文采用简报风格。在其余每个剧本的末尾调用。<br>open a ready pr from small ordered commits with a conventional commits title and a briefing-style body. invoked at the end of every other playbook. |

</details>

调用时，它会：

when invoked it:

1. 把你的任务匹配到一个[剧本](./skills/poteto-mode/playbooks/)，并打开一个 todo 列表，其开头几项就是该剧本的步骤，逐字照抄。
   matches your task to a [playbook](./skills/poteto-mode/playbooks/) and opens a todo list whose first items are its steps, copied in verbatim.
2. 步骤触发时，路由到其他技能。
   routes to the other skills as the steps fire.
3. 写出已做去 AI 腔处理、面向使用者和维护者组织的回复。
   writes unslopped replies framed for the consumer and the maintainer.

完整规则和剧本都在 [`skills/poteto-mode/SKILL.md`](./skills/poteto-mode/SKILL.md) 里。

the full rules and playbooks live in [`skills/poteto-mode/SKILL.md`](./skills/poteto-mode/SKILL.md).

想让 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 跨多轮保持启用，就在 `/` 菜单里选中它，然后按 option+enter（mac）或 alt+enter（windows）而不是 enter。这样它会成为一个[自定义模式](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，Cursor 在 agents 窗口和 CLI 中都提供这种模式。它会每轮都留在上下文中，直到你退出该模式。只按 enter 则只把它附加到一条消息上。

to keep [`/poteto-mode`](./skills/poteto-mode/SKILL.md) on across turns, pick it from the `/` menu and press option+enter (mac) or alt+enter (windows) instead of enter. that makes it a [custom mode](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode), which cursor offers in the agents window and the cli. it stays in context every turn until you exit the mode. plain enter attaches it to one message only.

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 和 Cursor 的 `/loop` 命令配合得非常好。你可以让 Cursor 连续工作好几个小时而不牺牲严谨性。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) works extremely well with cursor's `/loop` command. you can make cursor work for many hours without sacrificing rigor.

## 技能
## skills

步骤需要时，[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 会替你运行其中大多数技能（`why`、`architect`、`arena`、`swarm`、`interrogate`、`unslop`、`no-comments`、`technical-writing`、`tdd` 以及各条原则）。下面的表是给你想直接使用某个技能时看的：

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) runs most of these for you when a step needs them (`why`, `architect`, `arena`, `swarm`, `interrogate`, `unslop`, `no-comments`, `technical-writing`, `tdd`, and the principles). the table below is for when you want one directly:

```
/how 我们怎么取消运行？在查出所有要取消的运行时，会不会有一个 N+1？
/how do we cancel runs? do we have an n+1 when we look up every run to cancel?
```

```
/interrogate 审一下这个 PR。
/interrogate review this pr.
```

<details>
<summary>全部技能<br>all skills</summary>

| 技能<br>skill | 适用场景<br>use it when |
|---|---|
| [`/poteto-mode`](./skills/poteto-mode/SKILL.md)<br>[`/poteto-mode`](./skills/poteto-mode/SKILL.md) | 任何非平凡任务的默认入口。<br>default entry point for any non-trivial task. |
| [`/poteto-help`](./skills/poteto-help/SKILL.md)<br>[`/poteto-help`](./skills/poteto-help/SKILL.md) | 你是 pstack 新手，或者不确定该用哪个技能、剧本或原则。它会先弄清你想做什么，回答其中那部分，再递给你一段可以直接输入的提示词。只有你输入 `/poteto-help` 时才运行。<br>you're new to pstack, or unsure which skill, playbook, or principle fits. finds out what you're trying to do, answers that part, and hands you a prompt to type. runs only when you type `/poteto-help`. |
| [`/in-your-own-words`](./skills/in-your-own-words/SKILL.md)<br>[`/in-your-own-words`](./skills/in-your-own-words/SKILL.md) | 你想让 agent 在动手前先复述你的目标和要解决的问题。只有你输入 `/in-your-own-words` 时才运行。<br>you want the agent to play back your goal and the problem before it starts. runs only when you type `/in-your-own-words`. |
| [`/sharpen`](./skills/sharpen/SKILL.md)<br>[`/sharpen`](./skills/sharpen/SKILL.md) | 你想在发送提示词之前把它变得更深，而不是更长：一位顶尖专业人士会做哪些你没要求的事、会从什么原始材料入手、用什么方法和工具，以及怎样做外部核查来确认结果正确。它交回改写后的提示词，要求 agent 对任何能靠实验定夺的选择先做原型，而把产品与偏好类的选择留给你。它不执行任务本身。只有你输入 `/sharpen` 时才运行。<br>you want a prompt made deeper, not bigger, before you send it: what a top professional would do that you didn't ask for, the raw material they'd start from, their methods and tools, and an outside check that the result is right. hands back the rewritten prompt, which asks the agent to prototype any choice an experiment can settle and leaves product and preference choices to you. doesn't do the task. runs only when you type `/sharpen`. |
| [`/reframe`](./skills/reframe/SKILL.md)<br>[`/reframe`](./skills/reframe/SKILL.md) | 你说不清自己在构建什么，也就没法清楚地让 agent 去做。它从你的文件和你的原话出发。如果这些材料能描述不止一个问题，它会列出可能的两个或三个问题，附上区分它们的标志，并选出最可能的那一个。然后它会给出 8 到 12 个专业术语，按它们能在多大程度上改变你要构建的东西排序；每个术语都对应你描述中它所指的那部分，并附上一个它核对过链接的真实项目。它还会从两三个用别的名字解决过同一问题的邻近领域借用术语，说明每个类比在哪里失效，然后用新词改写你的描述。只有你输入 `/reframe` 时才运行。<br>you can't name what you're building, so you can't ask an agent for it clearly. starts from your files and your own words. if they could describe more than one problem, it lists the two or three it could be, with the sign that tells each apart, and picks the likeliest. then it gives 8 to 12 expert terms ranked by how much they'd change what you build, each tied to the part of your description it names and to a real project whose link it checked. borrows terms from 2 or 3 neighboring fields that solved the same problem under other names, says where each analogy breaks, then rewrites your description with the new words. runs only when you type `/reframe`. |
| [`/how`](./skills/how/SKILL.md)<br>[`/how`](./skills/how/SKILL.md) | 你想要一个子系统如何工作的讲解。<br>you want a walkthrough of how a subsystem works. |
| [`/why`](./skills/why/SKILL.md)<br>[`/why`](./skills/why/SKILL.md) | 你想知道某样东西为什么这样设计。它依据记录而不是代码来回答：引入它的 commit 和 PR 讨论，以及之后的每次改动；记录线索不足时再找其他来源。它引用作者原话，标明自己的推断，并说明记录没有回答什么。<br>you want to know why something was built this way. answers from the record, not the code: the commits and pr discussions that introduced it and each later change, and other sources when that trail is thin. cites what the authors wrote, marks its own inferences, and says what the record does not answer. |
| [`/recall`](./skills/recall/SKILL.md)<br>[`/recall`](./skills/recall/SKILL.md) | 你正要开始或恢复一项工作，想从自己的聊天记录和共享记录里重建近期关于某个主题的上下文，并以一份紧凑的当前状态简报交回。<br>you're starting or resuming work and want your recent context on a topic rebuilt from your own chat history and the shared record, handed back as a tight current-state brief. |
| [`/ketchup`](./skills/ketchup/SKILL.md)<br>[`/ketchup`](./skills/ketchup/SKILL.md) | 你想知道自上一条消息以来这次聊天里发生了什么，用大白话和小图示呈现；所有在等你处理的事项都会列出，且仅凭回复就能拍板，即使这让回复变长。<br>you want what changed in this chat since your last message, in plain words and small visuals, with every item waiting on you listed and decidable from the reply alone, even when that makes the reply long. |
| [`/ketchup-video`](./skills/ketchup-video/SKILL.md)<br>[`/ketchup-video`](./skills/ketchup-video/SKILL.md) | 你想把 `/ketchup` 的进展汇报做成带字幕的幻灯片短视频，把等你拍板的事项以文字列在下方。<br>you want the `/ketchup` catch-up as a short subtitled video of slides, with the calls waiting on you as text under it. |
| [`/blast-radius`](./skills/blast-radius/SKILL.md)<br>[`/blast-radius`](./skills/blast-radius/SKILL.md) | 你有一个看起来很小的改动，想知道它还可能弄坏什么；并且它之所以安全的那个关键事实要靠运行代码来证明，而不是口头断言。<br>you have a small-looking change and want to know what else it could break, with the one fact it's safe because of proven by running code, not asserted. |
| [`/architect`](./skills/architect/SKILL.md)<br>[`/architect`](./skills/architect/SKILL.md) | 你即将写跨越函数边界的代码，想先把调用方的用法、类型和模块形态定下来。<br>you're about to write code that crosses a function boundary and want the caller's usage, types, and module shape settled first. |
| [`/arena`](./skills/arena/SKILL.md)<br>[`/arena`](./skills/arena/SKILL.md) | 你想对同一件事并行做 N 次尝试，然后挑出每次尝试里最好的部分。<br>you want N parallel attempts at the same thing, then to grab the best parts of each. |
| [`/swarm`](./skills/swarm/SKILL.md)<br>[`/swarm`](./skills/swarm/SKILL.md) | 你想让 N 个并行 worker 分别处理不同的切片或竞速方案，然后汇总成一份报告。<br>you want N parallel workers across different slices or races, then one aggregated report. |
| [`/interrogate`](./skills/interrogate/SKILL.md)<br>[`/interrogate`](./skills/interrogate/SKILL.md) | 你有一份 diff，想让不同模型试着攻破它，只保留被某次运行证明的发现。<br>you have a diff and want different models to try to break it, keeping only findings a run proves. |
| [`/automate-me`](./skills/automate-me/SKILL.md)<br>[`/automate-me`](./skills/automate-me/SKILL.md) | 你想要一个自己的 `-mode` 技能，按你实际的工作方式草拟出来。<br>you want your own `-mode` skill, drafted from how you've actually worked. |
| [`/make-bot-ui`](./skills/make-bot-ui/SKILL.md)<br>[`/make-bot-ui`](./skills/make-bot-ui/SKILL.md) | 你想要一个页面或仪表盘，页面上的按钮能通过 webhook 唤醒 Grok Bot，包含发送方密钥的交接和 Tailscale。<br>you want a page or dashboard whose buttons wake a Grok Bot over a webhook, including the sender-key handoff and Tailscale. |
| [`/setup-pstack`](./skills/setup-pstack/SKILL.md)<br>[`/setup-pstack`](./skills/setup-pstack/SKILL.md) | 你想挑选 pstack 每个角色使用哪个模型。它会检测你可用的模型并写入一条配置规则。<br>you want to pick which models pstack uses per role. detects your models and writes a config rule. |
| [`/reflect`](./skills/reflect/SKILL.md)<br>[`/reflect`](./skills/reflect/SKILL.md) | 一个长任务落地了，你想把其中的做法沉淀为对技能的修改。<br>a long task landed and you want the recipe captured as a skill edit. |
| [`/correct`](./skills/correct/SKILL.md)<br>[`/correct`](./skills/correct/SKILL.md) | 你总在为同样的错误反复纠正 agent。它从历史记录中挖掘错误类别，并在能奏效的最高层级逐一修复（先后是架构，再是类型、lint 和 CI，然后是测试，文档最后），同时维护一张表，把每条规则与执行它的机制配对。<br>you keep correcting agents for the same mistakes. mines history for mistake classes, fixes each at the highest level that works (architecture, then types, lint, and ci, then tests, with docs last), and keeps a table pairing each rule with what enforces it. |
| [`/no-prose`](./skills/no-prose/SKILL.md)<br>[`/no-prose`](./skills/no-prose/SKILL.md) | 你想砍掉面向 agent 的 Markdown 冗余。它会盘点文档、规则和技能，把能强制执行的声明换成代码、类型、lint 或测试，删掉死文字，并去掉那些未能通过盲评消融的剩余文本。<br>you want to cut agent-facing markdown bloat. inventories docs, rules, and skills, replaces enforceable claims with code, types, lints, or tests, deletes dead prose, and drops surviving text that fails blinded ablation. |
| [`/teach`](./skills/teach/SKILL.md)<br>[`/teach`](./skills/teach/SKILL.md) | 你想真正理解一项改动或一个子系统，而不只是拿到一份摘要。它会运行 how + why，交织成一份通俗的讲解，用一张张图逐步搭起来。<br>you want to actually understand a change or subsystem, not just have it summarized. runs how + why and weaves one plain explanation, built up diagram by diagram. |
| [`/tdd`](./skills/tdd/SKILL.md)<br>[`/tdd`](./skills/tdd/SKILL.md) | 你在修一个 bug，而且有便宜的本地测试路径。先写失败的测试，再修复。<br>you're fixing a bug and there's a cheap local test path. write the failing test first, then the fix. |
| [`/benchmark-checklist`](./skills/benchmark-checklist/SKILL.md)<br>[`/benchmark-checklist`](./skills/benchmark-checklist/SKILL.md) | 你跑过基准测试，或测出了加速或回退。在你汇报或据此行动之前，先审查这个数字（限速因素、调参、误差、重复运行、与端到端的相关性）。<br>you ran a benchmark or measured a speedup or regression. vets the number (limiter, tuning, errors, repeat runs, end-to-end relevance) before you report or act on it. |
| [`/no-comments`](./skills/no-comments/SKILL.md)<br>[`/no-comments`](./skills/no-comments/SKILL.md) | 评审前删掉注释；它会启动 Comment Sicko，修复被采纳的发现，并为所声称的约束条件提供编码方式。<br>strip comments before review; spawns Comment Sicko, fixes accepted findings, offers encodings for claimed constraints. |
| [`/typescript-best-practices`](./skills/typescript-best-practices/SKILL.md)<br>[`/typescript-best-practices`](./skills/typescript-best-practices/SKILL.md) | 你在读或改 TypeScript。它把类型系统纪律这条原则落到具体语法上。<br>you're reading or editing typescript. grounds the type-system-discipline principle in syntax. |
| [`/figure-it-out`](./skills/figure-it-out/SKILL.md)<br>[`/figure-it-out`](./skills/figure-it-out/SKILL.md) | 没有现成的剧本合适。它为任务设计一套严谨、可审计的剧本。<br>no bundled playbook fits. designs a rigorous, auditable playbook for the task. |
| [`/show-me-your-work`](./skills/show-me-your-work/SKILL.md)<br>[`/show-me-your-work`](./skills/show-me-your-work/SKILL.md) | 你想要一条可供评审的决策记录。它把决策记进一个可以提交的 TSV 文件。<br>you want a reviewable decision trail. logs decisions to a tsv you can commit. |
| [`/create-verification-skill`](./skills/create-verification-skill/SKILL.md)<br>[`/create-verification-skill`](./skills/create-verification-skill/SKILL.md) | 你的项目还没有用脚本证明应用行为的方法。它会生成一个项目本地的验证技能，带一份功能地图，适用于任何语言或平台。<br>your project has no scripted way to prove app behavior. generates a project-local verify skill with a feature map, for any language or platform. |
| [`/maintain-verification-skill`](./skills/maintain-verification-skill/SKILL.md)<br>[`/maintain-verification-skill`](./skills/maintain-verification-skill/SKILL.md) | 你的验证技能的功能地图已经和应用的现状脱节。先做一波源码排查，再做一轮实地验证，最多提交一个包含已证实修正的 PR。<br>your verify skill's feature map has drifted from the app. source wave + one live pass, at most one PR of proven corrections. |
| [`/create-formal-verification-skill`](./skills/create-formal-verification-skill/SKILL.md)<br>[`/create-formal-verification-skill`](./skills/create-formal-verification-skill/SKILL.md) | 测试触及不到那些会暴露竞态、重试、状态机、解析器或不安全代码问题的情形。它用合适的工具验证一条性质，并生成项目本地的技能，在每次改动时重新检查。<br>tests can't reach the case that breaks a race, retry, state machine, parser, or unsafe code. verifies one property with the tool that fits and generates a project-local skill to recheck it on every change. |
| [`/maintain-formal-verification-skill`](./skills/maintain-formal-verification-skill/SKILL.md)<br>[`/maintain-formal-verification-skill`](./skills/maintain-formal-verification-skill/SKILL.md) | 你的形式化验证覆盖的代码自上次检查以来变了。它更新模型、harness 或性质以匹配代码，重新运行，并说明每个失败是验证本身发生了漂移，还是代码里有 bug。<br>code your formal verification covers has changed since it was last checked. updates the model, harness, or properties to match the code, reruns, and says whether each failure is drift in the verification or a bug in the code. |
| [`/statechart`](./skills/statechart/SKILL.md)<br>[`/statechart`](./skills/statechart/SKILL.md) | 负责该行为或该证明的人需要亲眼看到它，而不是去读一份规格说明。它检查一个 TLA+ 模型或一个 Lean 4 证明，画成 Mermaid 图，标出每一处违反规则或未证明的缺口，并给出到达每一处的最短路径。<br>someone who owns the behavior or proof needs to see it, not read a spec. checks a tla+ model or a lean 4 proof, draws it as mermaid, marks each rule break or unproven gap, and gives the shortest path to each one. |
| [`/unslop`](./skills/unslop/SKILL.md)<br>[`/unslop`](./skills/unslop/SKILL.md) | 你在清理文字。它去掉 AI 腔的痕迹。<br>you're cleaning up writing. removes AI tells. |
| [`/bro`](./skills/bro/SKILL.md)<br>[`/bro`](./skills/bro/SKILL.md) | 你想把上一条消息用大白话重述一遍，不带行话。<br>you want the last message restated in plain human language, no jargon. |
| [`/technical-writing`](./skills/technical-writing/SKILL.md)<br>[`/technical-writing`](./skills/technical-writing/SKILL.md) | 面向文档、RFC、README、PR 描述和 commit message 的分层写作标准（Diátaxis + Google 开发者风格 + STE + Global English）。<br>layered doc standard (Diátaxis + Google developer style + STE + Global English) for docs, RFCs, readmes, PR descriptions, commit messages. |

</details>

### 示例
### examples

大多数时候，我在任务开始时输入 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)，让它路由到一个剧本。其他技能会在步骤需要时触发。有几个我会直接拿来用。

mostly i type [`/poteto-mode`](./skills/poteto-mode/SKILL.md) at the start of a task and let it route to a playbook. the other skills fire as the steps need them. a few i reach for directly.

<details>
<summary>全部示例<br>all the examples</summary>

```
bug fix:           /poteto-mode 这个 PR 有一个隐蔽的 bug：即使空闲，滚动也会每 750ms 漂移一次。
                   先复现，再修复并验证。
bug fix:           /poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even
                   when idle. repro first, then fix and verify.
perf:              /poteto-mode 一个很大的列表即使做了虚拟化，加载也要一两秒。
                   跑一次 CPU 追踪，告诉我为什么。
perf:              /poteto-mode a big list takes a second or two to load even though we virtualize.
                   run a cpu trace and tell me why.
feature:           /poteto-mode 在一个功能开关后面做一个小功能。验证它真的能用。
feature:           /poteto-mode build a small feature behind a feature flag. verify it really works.
prototype:         /poteto-mode 为这个 Markdown 渲染器做两个原型，方便我们对比。
                   每个原型各起一个 agent。
prototype:         /poteto-mode build two prototypes of the markdown renderer so we can compare.
                   spawn an agent for each.
multi-phase:       /poteto-mode 把这些技能开源成一个插件。不能泄露任何内部信息，在临时目录里
                   干活，先给我看依赖图。
multi-phase:       /poteto-mode open source these skills as a plugin. nothing internal leaks, work
                   in a temp dir, show me the dependency graph first.
overnight run:     /poteto-mode 我要去睡了。就算 CI 偶发失败，也把这个 PR 栈落地。我希望
                   早上之前全部合并完。
overnight run:     /poteto-mode i'm going to bed. land the stack even if ci flakes. i want
                   everything merged by morning.
babysit:           /poteto-mode 看看 PR 123 的进展。还有什么没处理完的？
babysit:           /poteto-mode check on pr 123. anything outstanding?
visual parity:     /poteto-mode 这个开关打开时行距太高了。第二张图是对的。
                   复现并修复，直到一致为止。
visual parity:     /poteto-mode the row spacing is too tall when this flag is on. the second image
                   is correct. repro and fix until it matches.
figure it out:     /poteto-mode 我要离开一下。把所有调用方从同步 store 迁到新的异步 store，
                   行为保持不变。我希望回来时能放心它已经做对了。
figure it out:     /poteto-mode i'm stepping away. migrate every caller from the synchronous store
                   to the new async one, keeping behavior identical. i want to trust it was done
                   right when i'm back.
how:               /how 我们怎么取消运行？在查出所有要取消的运行时，会不会有一个 N+1？
how:               /how do we cancel runs? do we have an n+1 when we look up every run to cancel?
why:               /why 这个功能开关为什么还没打开？
why:               /why is this feature flag not on yet?
architect:         用 /architect 先把这份插桩设计成高信号、没有误报。
architect:         design this instrumentation to be high signal with no false positives. /architect
                   this first.
arena:             /arena 把我的提示词原样带进 arena。我想把它们的方案和你的对比。
arena:             /arena take my prompt to the arena verbatim. i want to compare their proposals
                   with yours.
swarm:             /swarm 对照各自的 check.sh 检查 packages/ 下的每个包。每个包一个 worker。
                   只出一份报告。
swarm:             /swarm check every package under packages/ against its check.sh. one worker per
                   package. one report.
interrogate:       /interrogate 审一下这个 PR。
interrogate:       /interrogate review this pr.
tdd:               /tdd 实现
tdd:               /tdd implement
unslop:            我们能把这批新改动去 AI 腔并收紧一下吗？
unslop:            can we unslop and tighten the new changes?
reflect:           /reflect 那次花的时间太长了。把学到的记下来，让下一次运行不再重蹈覆辙。
reflect:           /reflect that took too long. capture what we learned so the next run doesn't
                   repeat it.
correct:           /correct
no-prose:          /no-prose
show-me-your-work: /show-me-your-work 留一份决策记录，让我回来时能审阅。
show-me-your-work: /show-me-your-work keep a decision trail i can review when i'm back.
automate-me:       /automate-me
help:              /poteto-help 审这个分支该用哪个技能？
help:              /poteto-help which skill should i use to review this branch?
```

</details>

## `poteto-agent` 与 Comment Sicko 子代理
## the `poteto-agent` and Comment Sicko subagents

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 在收到它的那个聊天里运行。那个聊天拥有剧本、todo 列表以及每一次子代理派生。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) runs in the chat that receives it. that chat owns the playbook, the todo list, and every subagent spawn.

pstack 还提供 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md)，作为运行期间派生出的委派任务的包装器。它在做任何工作之前会完整阅读 `poteto-mode`，包括其内联的原则索引。换成 `generalPurpose` 会跳过这次阅读，导致跑偏。不要派生 `poteto-agent` 来运行剧本本身。

pstack also ships [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md) as the wrapper for delegates spawned during a run. it reads `poteto-mode` in full, including its inline principles index, before doing any work. substituting `generalPurpose` skips that read and drifts. do not spawn `poteto-agent` to run the playbook itself.

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 和 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md) 经由同一个包装器路由。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) and [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md) route through the same wrapper.

pstack 还提供 [Comment Sicko](./agents/comment-sicko.md)，一个只读的注释评审者，可通过 `subagent_type: "comment-sicko"` 使用。通常经由 [`/no-comments`](./skills/no-comments/SKILL.md) 调用它，而不是直接调用。

pstack also ships [Comment Sicko](./agents/comment-sicko.md), a read-only comment reviewer available as `subagent_type: "comment-sicko"`. usually invoke it through [`/no-comments`](./skills/no-comments/SKILL.md), not directly.

## 原则
## principles

二十四个短技能，每个讲一条原则。`poteto-mode` 把它们内联索引起来，并在任务开始时读取这份索引。这些独立文件的存在，是为了让其他技能能按名称引用某条原则，也让索引能指向每条原则的完整规则。

twenty-four short skills, one principle each. `poteto-mode` indexes them inline and reads that index at task start. the standalone files are there so other skills can reference a principle by name, and so the index can point at the full rule for each.

<details>
<summary>全部二十四条原则<br>all twenty-four principles</summary>

| 原则<br>principle | 分组<br>group | 规则<br>rule |
|---|---|---|
| [懒惰协议](./skills/principle-laziness-protocol/SKILL.md)<br>[laziness-protocol](./skills/principle-laziness-protocol/SKILL.md) | 核心<br>core | 倾向于删除，倾向于用最小的改动解决问题。<br>Bias toward deletion and the smallest change that solves the problem. |
| [根基思维](./skills/principle-foundational-thinking/SKILL.md)<br>[foundational-thinking](./skills/principle-foundational-thinking/SKILL.md) | 核心<br>core | 在写逻辑之前应用：挑选核心类型和数据结构，安排脚手架与功能工作的先后，追问并发参与者共享了什么。把数据结构选对，下游代码自然显而易见。<br>Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious. |
| [从第一性原理重新设计](./skills/principle-redesign-from-first-principles/SKILL.md)<br>[redesign-from-first-principles](./skills/principle-redesign-from-first-principles/SKILL.md) | 核心<br>core | 把需求当成从第一天起就存在的基础假设来重新设计，而不是事后硬装上去。<br>Redesign as if the requirement had been a foundational assumption from day one, instead of bolting it on. |
| [攻击前提](./skills/principle-attack-the-premise/SKILL.md)<br>[attack-the-premise](./skills/principle-attack-the-premise/SKILL.md) | 核心<br>core | 当两个或更多共享同一前提的修复都卡在同一道闸门时应用。先把这个前提写下来并直接验证它，再写下一个以它为假设的修复。<br>Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it. |
| [先减后加](./skills/principle-subtract-before-you-add/SKILL.md)<br>[subtract-before-you-add](./skills/principle-subtract-before-you-add/SKILL.md) | 核心<br>core | 先移除死重、冗余的校验器和桩引用，再在更简单的基础上构建。<br>Remove dead weight, redundant validators, and stub references first, then build on the simpler base. |
| [最小化读者负担](./skills/principle-minimize-reader-load/SKILL.md)<br>[minimize-reader-load](./skills/principle-minimize-reader-load/SKILL.md) | 核心<br>core | 数一数问题和答案之间隔了几层，以及读者脑子里要记多少隐藏状态；合并只有一个调用方的包装器，缩小可变作用域。<br>Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope. |
| [以终态为导向的执行](./skills/principle-outcome-oriented-execution/SKILL.md)<br>[outcome-oriented-execution](./skills/principle-outcome-oriented-execution/SKILL.md) | 核心<br>core | 在有明确阶段边界的计划性重写和迁移中应用。向目标架构收敛；不要用一次性的兼容代码去维持平滑的中间状态。<br>Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code. |
| [体验优先](./skills/principle-experience-first/SKILL.md)<br>[experience-first](./skills/principle-experience-first/SKILL.md) | 核心<br>core | 选用户体验上的愉悦，而不是实现上的便利；宁可交付更少但打磨过的功能，也不交付更多粗糙的功能。<br>Choose user delight over implementation convenience; ship fewer polished features over more rough ones. |
| [穷尽设计空间](./skills/principle-exhaust-the-design-space/SKILL.md)<br>[exhaust-the-design-space](./skills/principle-exhaust-the-design-space/SKILL.md) | 核心<br>core | 先做 2-3 个相互竞争的原型并排对比，再定案。<br>Build 2-3 competing prototypes and compare side by side before committing. |
| [造杠杆](./skills/principle-build-the-lever/SKILL.md)<br>[build-the-lever](./skills/principle-build-the-lever/SKILL.md) | 核心<br>core | 适用于任何非平凡的工作，不只是批量工作：编辑、迁移、分析、检查。去造完成它或证明它的工具（codemod、脚本、生成器，或你的子代理遵循的技能），而不是手工硬做。工具就是评审者可以重新运行的产物。<br>Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun. |
| [为领域建模](./skills/principle-model-the-domain/SKILL.md)<br>[model-the-domain](./skills/principle-model-the-domain/SKILL.md) | 架构<br>architecture | 把领域编码进结构，而不是散落各处的条件分支。<br>Encode the domain in a structure instead of scattered conditionals. |
| [边界纪律](./skills/principle-boundary-discipline/SKILL.md)<br>[boundary-discipline](./skills/principle-boundary-discipline/SKILL.md) | 架构<br>architecture | 把守卫集中在系统边界（CLI、配置、网络、外部 API）；信任内部类型，把业务逻辑留在纯函数里。<br>Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions. |
| [类型系统纪律](./skills/principle-type-system-discipline/SKILL.md)<br>[type-system-discipline](./skills/principle-type-system-discipline/SKILL.md) | 架构<br>architecture | 让非法状态无法表示，为语义原语加上品牌类型，在边界解析外部数据，穷尽所有变体，从权威 schema 派生。<br>Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas. |
| [让操作幂等](./skills/principle-make-operations-idempotent/SKILL.md)<br>[make-operations-idempotent](./skills/principle-make-operations-idempotent/SKILL.md) | 架构<br>architecture | 无论之前有没有跑过一部分，都收敛到同一个终态。<br>Converge to the same end state regardless of partial prior runs. |
| [先迁调用者，再删旧 API](./skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md)<br>[migrate-callers-then-delete-legacy-apis](./skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | 架构<br>architecture | 在同一波里迁移调用方并删除旧 API，而不是保留兼容层。<br>Migrate callers and delete the old API in the same wave instead of preserving compatibility layers. |
| [先分离，再串行化共享状态](./skills/principle-separate-before-serializing-shared-state/SKILL.md)<br>[separate-before-serializing-shared-state](./skills/principle-separate-before-serializing-shared-state/SKILL.md) | 架构<br>architecture | 先消除共享；只有当“只有一个写入者”确实是条不变式时，才从结构上串行化。<br>Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant. |
| [证明它真的能用](./skills/principle-prove-it-works/SKILL.md)<br>[prove-it-works](./skills/principle-prove-it-works/SKILL.md) | 验证<br>verification | 在完成任务之后、宣布完成之前应用。要对照真实产物来验证（运行功能、读取实际值、检查 diff），而不是代理指标、自述或“能编译”。<br>Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'. |
| [修根因](./skills/principle-fix-root-causes/SKILL.md)<br>[fix-root-causes](./skills/principle-fix-root-causes/SKILL.md) | 验证<br>verification | 把每个症状追溯回系统第一次出错的地方，并在那里修复。只有当守卫所处理的状态本身合法时，它才算修复。<br>Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate. |
| [把工作切成可验证单元](./skills/principle-sequence-verifiable-units/SKILL.md)<br>[sequence-verifiable-units](./skills/principle-sequence-verifiable-units/SKILL.md) | 验证<br>verification | 适用于多步骤工作（大扫荡、迁移、一批相似的编辑），也适用于你如何堆叠 commit 和 PR。把工作拆成小单元，每个都以可验证的状态收尾，完成一个再检查下一个；并安排好交付顺序，让这个序列本身能向评审者证明自己。<br>Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer. |
| [测行为，不测实现](./skills/principle-test-behavior-not-implementation/SKILL.md)<br>[test-behavior-not-implementation](./skills/principle-test-behavior-not-implementation/SKILL.md) | 验证<br>verification | 当你编写、修改或保留一个测试时应用。断言代码的使用者能观察到的行为，这样该行为被破坏时测试会失败，而只有内部实现变化时测试仍然通过。<br>Apply when you write, change, or keep a test. Assert what the code's users can observe, so the test fails when that behavior breaks and keeps passing when only the internals change. |
| [解释这个数字](./skills/principle-explain-the-number/SKILL.md)<br>[explain-the-number](./skills/principle-explain-the-number/SKILL.md) | 验证<br>verification | 在你信任、汇报或依据任何一个测得的数字行动之前应用：加速比、回退、吞吐量、延迟或评测（eval）结果。找出是什么在限制它，并排除它测的其实不是你以为的那项工作的可能。<br>Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think. |
| [守住上下文窗口](./skills/principle-guard-the-context-window/SKILL.md)<br>[guard-the-context-window](./skills/principle-guard-the-context-window/SKILL.md) | 委派<br>delegation | 把批量内容路由给子代理；主线程里只留摘要，不放原始负载。<br>Route bulk to subagents; keep summaries in the main thread, not raw payloads. |
| [不阻塞在人身上](./skills/principle-never-block-on-the-human/SKILL.md)<br>[never-block-on-the-human](./skills/principle-never-block-on-the-human/SKILL.md) | 委派<br>delegation | 先推进，把结果摆出来，让人事后纠偏；只有不可逆的操作才保留确认环节。<br>Proceed, present the result, let the human course-correct after the fact; reserve confirmation for irreversible actions. |
| [把教训编码进结构](./skills/principle-encode-lessons-in-structure/SKILL.md)<br>[encode-lessons-in-structure](./skills/principle-encode-lessons-in-structure/SKILL.md) | 元<br>meta | 把规则编码成 lint、元数据标记、运行时检查或脚本，而不是再多写一段文字。<br>Encode the rule as a lint, metadata flag, runtime check, or script instead of more text. |

</details>

## 这里没有附带的内容
## not shipped here

有几样东西 `poteto-mode` 会引用，但没有打包进来：

a few things `poteto-mode` references but doesn't bundle:

- `/deslop` 和 `deslop` 技能在 `cursor-team-kit` 插件里。
  `/deslop` and the `deslop` skill ship in the `cursor-team-kit` plugin.
- `control-cli`（用于 CLI 和 TUI）和 `control-ui`（用于浏览器、Electron、Web）也在 `cursor-team-kit` 里。
  `control-cli` (for CLIs and TUIs) and `control-ui` (for browser, Electron, web) ship in `cursor-team-kit` too.
- `/create-skill` 是 Cursor 的内置命令。Cursor 还内置了一个监视 PR 的 `/autopilot`。在 `poteto-mode` 里，PR 状态查询会改为走[看护剧本](./skills/poteto-mode/playbooks/babysit.md)。
  `/create-skill` is a cursor built-in. cursor also ships a built-in `/autopilot` that watches a pr. inside `poteto-mode`, pr-status requests go to the [babysit playbook](./skills/poteto-mode/playbooks/babysit.md) instead.

想要完整的一套，就把 `cursor-team-kit` 和 pstack 一起装上。

install `cursor-team-kit` alongside pstack if you want the full set.

## 为什么没有规划类技能？
## why are there no planning skills?

Cursor 已经有一个很好的 plan mode，和 pstack 配合得很好。但就我个人而言，我不信奉做计划。最好的规格说明就是代码。如果你确实想做个计划，[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 也能覆盖，但它不是默认做法。

cursor already has a great plan mode which works great with pstack. but personally, i don't believe in planning. the best spec is code. if you do want to make a plan, [`/poteto-mode`](./skills/poteto-mode/SKILL.md) covers it, but it's not a default. 

## 让它成为你自己的
## make it yours

`poteto-mode` 是我的风格。你未必想要一模一样的。

`poteto-mode` is my style. you may not want exactly that.

输入 [`/automate-me`](./skills/automate-me/SKILL.md)。它会挖掘你近期的转录本，按你实际的工作方式草拟一个 `<your-name>-mode` 技能，底层仍然经由 pstack 路由。你保留 pstack 作为基础，最终在 `poteto-mode` 之外拥有自己的路由技能。

type [`/automate-me`](./skills/automate-me/SKILL.md). it mines your recent transcripts, drafts a `<your-name>-mode` skill from how you've actually worked, and routes through pstack underneath. you keep pstack as the base and end up with your own routing skill alongside `poteto-mode`.

模型也可以配置。输入 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)。它会检测你有权限使用的模型，并写一条小的、始终生效的规则，把每个角色（代码、判断、各评审小组）映射到一个模型。每个技能都会读取这条规则，规则不存在时则回退到合理的默认值，所以你只需覆盖你想改的部分。

models are configurable too. type [`/setup-pstack`](./skills/setup-pstack/SKILL.md). it detects the models you have access to and writes a small always-applied rule mapping each role (code, judgment, the review panels) to a model. every skill reads it and falls back to sensible defaults when the rule is absent, so you override only what you want.

当某个默认值变化时，在变化之前写下的规则仍会把旧的默认值固定住，直到你再次运行 `/setup-pstack`。那次运行会替换它认得的旧默认值，并保留任何模型与默认值不同的其他角色。要移除它不认得的固定项，先删掉那个角色对应的行或整个文件。

when a default changes, a rule written before the change still pins the old default until you run `/setup-pstack` again. that run replaces the old defaults it recognizes and keeps any other role whose model differs from the default. to drop a pin it does not recognize, delete that role's line or the file first.

## 自动化
## automations

pstack 还附带一个休眠中的 [benny 自动化包](./automations/benny/)。benny 会分诊 Slack 上的问题报告，然后用真实的 UI 证据复现并修复已确认的 bug。它的文件没有注册为斜杠技能。

pstack also ships a dormant [benny automation pack](./automations/benny/). benny triages slack issue reports, then reproduces and fixes confirmed bugs with real ui evidence. its files are not registered as slash skills.

要设置它，把 Cursor 指向 [`FOR_AGENTS.md`](./automations/benny/FOR_AGENTS.md)。设置过程会把该包复制到目标仓库的 `.cursor/automations/benny/`，在那里启用 pstack 以共享技能，并把用户配置留在复制出的包之外。benny 运行在 Cursor automations 上，所以只能在 Cursor 中使用。

to set it up, point cursor at [`FOR_AGENTS.md`](./automations/benny/FOR_AGENTS.md). setup copies the pack into the target repository at `.cursor/automations/benny/`, enables pstack there for shared skills, and keeps user configuration outside the copied pack. benny runs on cursor automations, so it is cursor-only.

## 许可证
## license

MIT
