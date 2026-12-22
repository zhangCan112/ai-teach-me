# 在你睡觉时跑工作
# Run work while you sleep

这是前面所有内容的回报。一个能让你信任它会验证自身工作的 agent，才是你可以把难题交给它、放心留它独自去干的 agent。让这一切安全的不是指望，而是可检查的完成条件、隔离的 worktree（工作树）或云端 agent，以及一份你早上可以审计的决策日志。

This is the payoff for everything before it. An agent you can trust to verify its own work is an agent you can leave alone with a hard task. What makes that safe isn't hope. It's a checkable finish condition, an isolated worktree or cloud agent, and a decision log you audit in the morning.

![她站在门口挥手道晚安，机器人们仍在维持工厂运转，其中一个正在“BUILD LOOP ACTIVE”标牌下更新“DECISION LOG”墙板。<br>She waves goodnight from the door while robots keep the factory running, one updating a DECISION LOG wall board under a BUILD LOOP ACTIVE sign.](./images/overnight.jpg)

## 开循环之前，先赢得信任
## Earn the trust before the loop

你不信任的循环，只会更快地制造出未经检验的工作，而且每一轮迭代都会让混乱越滚越大。在让一个循环自己跑之前，先确认它已经配得上这份信任：

A loop you don't trust just produces unchecked work faster, and the mess compounds with every iteration. Before you leave one running, check that it has earned it:

- 你已经亲手做过一次这项任务，或者看着 agent 做过一次，所以你知道“好”是什么样。
  You've done the task once by hand, or watched an agent do it, so you know what good looks like.
- agent 拥有你自己会用的工具和信号：验证技能、性能分析器、日志。
  The agent has the tools and signals you'd use yourself: the verification skill, the profiler, the logs.
- 每个阶段都证明自己的产出，并且在产出不达标时能叫停整条流水线。
  Every stage proves its work and can stop the line when the work misses the bar.
- 你读过几份转录本，并把反复出现的失败变成了工具、技能或检查。
  You've read a few transcripts and turned the repeated failures into tools, skills, or checks.

只有这四条全部成立之后，才让循环自主运行。在那之前，要一边盯着一边跑。

Make the loop autonomous only after all four hold. Until then, run it while you watch.

## 过夜契约
## The overnight contract

一份好的交接包含目标、完成条件、权限和一条逃生通道。它不必很长：

A good handoff has the goal, the finish condition, permissions, and an escape hatch. It doesn't need to be long:

```text
/poteto-mode 我要睡了。在一个基于 <base> 的新 worktree 里，把所有调用者迁移到新的 parser。
/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off <base>.
完成意味着旧调用者归零、所有 parser fixtures 通过、旧 api 已删除。
done means zero old callers, all parser fixtures pass, old api deleted.
保留一份决策日志。提交前不用问我。
keep a decision log. don't ask me before committing.
/loop 直到完成。如果几个小时后确实卡住了，就停下来，把原因写清楚。
/loop until done. if you're truly stuck after a few hours, stop and write up why.
```

逐行看看每一行带来了什么：

Walk through what each line buys you:

- “im going to bed”是一次会话级覆盖设置。agent 不再发问，持续往下干。
  "im going to bed" is a session override. The agent stops asking and keeps going.
- “done means...”把目标变成每一轮迭代都能运行的检查。
  "done means..." turns the goal into checks every iteration can run.
- “基于 `<base>` 开一个新的 worktree”让这次运行不会与你还开着的其他东西冲突。
  "fresh worktree off `<base>`" keeps the run from colliding with anything else you have open.
- “提交前别问我”预先回答了 agent 本来会卡住的权限问题。
  "don't ask me before committing" pre-answers the permission the agent would otherwise block on.
- `/loop` 是 Cursor 内置的唤醒机制，不是 pstack 的技能。[自主运行剧本](../../skills/poteto-mode/playbooks/autonomous-run.md)用它按事件或心跳重新检查完成条件。
  `/loop` is Cursor's built-in wake mechanism, not a pstack skill. The [Autonomous run playbook](../../skills/poteto-mode/playbooks/autonomous-run.md) uses it to re-check the finish condition on events or a heartbeat.
- 逃生通道让它能在真正走入死胡同时停下来并写明原因，这比花八个小时创造性地重新解释目标要强。
  The escape hatch lets it stop at a genuine dead end and write up why, which beats eight hours of creative goal reinterpretation.

由于你离开之后会审查这些工作，`/poteto-mode` 会把它路由到 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)，由它在写任何代码之前设计这次运行的各个阶段，并接入决策日志。

Because you'll review this work after stepping away, `/poteto-mode` routes it through [`/figure-it-out`](../../skills/figure-it-out/SKILL.md), which designs the run's phases before any code and wires in the decision log.

要有意停止一次运行，就告诉 agent 暂停，或者告诉它你即将离线或重启 Cursor。[安全暂停剧本](../../skills/poteto-mode/playbooks/pause-safely.md)会完成当前步骤或从中退出，提交一个进行中的检查点，并写一份恢复说明。新的对话会通过会话接手剧本，从这份说明接着干。说“继续干”绝不会触发暂停。

To stop a run on purpose, tell the agent to pause, or that you're about to go offline or restart Cursor. The [Pause safely playbook](../../skills/poteto-mode/playbooks/pause-safely.md) finishes or backs out of the current step, commits a work-in-progress checkpoint, and writes a resume note. A fresh chat picks the work up from that note through the Session pickup playbook. Saying "keep going" never triggers a pause.

## 循环整晚都在做什么
## What the loop does all night

```mermaid
flowchart TD
    A[Check the finish condition] --> B[Make the smallest justified change]
    B --> C[Verify against the real artifact]
    C --> D{Progress?}
    D -->|Yes| E[Commit]
    D -->|No| F[Discard]
    E --> G[Log one decision row]
    F --> G
    G --> A
```

每一轮迭代：一个改动、一次检查、一行日志。没有帮助的改动会被丢弃，不会留着凑数。进入平台期意味着转向，而不是停下；完成条件也绝不会悄悄放宽来宣布胜利。

One change, one check, one log row, every iteration. Changes that didn't help get discarded, not left to ride. A plateau means pivot, not stop, and the finish condition never quietly relaxes to declare victory.

## 早晨的审计
## The morning audit

[`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) 让这次运行变得可审查。每一行记录时间、阶段、决策、理由、证据指针和结果，存成 TSV，放在 `decisions.tsv`（当多次运行共用同一目录时放在 `.audit/<task-slug>.tsv`）。它默认留在本地。当工作足够大，需要审查者靠这条轨迹才能信任结果时，就把它提交进去。

[`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) is what makes the run reviewable. Each row records the time, phase, decision, reason, an evidence pointer, and the result, in a TSV at `decisions.tsv` (or `.audit/<task-slug>.tsv` when several runs share a directory). It stays local by default. Commit it when the work is ambitious enough that a reviewer needs the trail to trust the result.

回来之后，用便于审查的形式让它汇报这次运行：

When you're back, ask for the run in review form:

```text
/show-me-your-work 跟我说说昨晚你都做了什么
/show-me-your-work catch me up on what you did last night
```

在技能交出总结之前，它会启动一位属于不同模型家族的审查者来读轨迹和转录本，回复末尾会有一个 Attention 部分，列出值得你审视的内容。先读这一部分，再读它指向的日志行。你是在审计决策，不是在重读一整晚的过程。

Before the skill hands back its summary, it spawns a reviewer on a different model family to read the trail and the transcript, and the reply ends with an Attention section listing what deserves your scrutiny. Read that section first, then the log rows it points at. You're auditing decisions, not re-reading the whole night.

如果只想要快速的状态更新而不是审计，就在跑这项工作的对话里运行 [`/ketchup`](../../skills/ketchup/SKILL.md)。它只读不写，用平实的话告诉你自你上一条消息以来发生了什么变化，并附上工作产出的截图和小图。然后它会列出每一个等你拍板的决定，比如合并、批准或在选项之间做选择，附上它的建议、证据和风险，让你只看这条回复就能决定。

For a quick status instead of an audit, run [`/ketchup`](../../skills/ketchup/SKILL.md) in the chat that ran the work. It reads only, and tells you in plain words what changed since your last message, with the screenshots and small diagrams the work produced. Then it lists each call waiting on you, such as a merge, an approval, or a choice between options, with its pick, the evidence, and the risk, so you can decide from the reply alone.

## 当夜晚面对的是一个队列，而不是一项任务
## When the night holds a queue, not a task

上面的契约把一项任务推向一个完成条件。有些夜晚要承载更多：一个由相互独立的改动组成的队列，或者一整个工程。两个剧本加一个技能，把同样的信任扩展到更大规模。

The contract above drives one task to one finish condition. Some nights hold more, a queue of independent changes or a whole program. Two playbooks and one skill scale the same trust up.

[全自动驾驶](../../skills/poteto-mode/playbooks/autopilot-full.md)把一个由独立 PR 组成的队列一路推进到全部合并。每个 PR 有一位负责的 owner agent，从构建一直跟到合并，而且任何 owner 都不能凭自己的结论就合并。一群全新的验证者会检查 owner 的代码就绪 head。之后的 rebase 或小修小补只分配一位新的验证者，只有出现新行为或很大的新 diff 时，才会再次召集完整的验证群。只有对最终合入的那个补丁给出无问题的结论，才授权合并：

[Autopilot-full](../../skills/poteto-mode/playbooks/autopilot-full.md) runs a queue of independent PRs to merged. Each PR gets one owner agent that carries it from build through merge, and no owner merges on its own verdict. A swarm of fresh verifiers checks the owner's code-ready head. A later rebase or minor fix gets one fresh verifier, and only new behavior or a large new diff calls the full swarm again. Only a clean verdict on the patch that merges authorizes the merge:

```text
/poteto-mode 对这组队列跑 full autopilot。每一项都是独立的。我希望早上之前它们全部合并。
/poteto-mode full autopilot on this queue. each item is independent. i want them merged by morning.
```

[自动驾驶栈](../../skills/poteto-mode/playbooks/autopilot-stack.md)是不含合并的 Autopilot-full。你醒来时看到的是已验证的 PR，每个都带着结论，由你自己审查并合入。一个 PR 只会叠在它所基于的 PR 之上。如果你希望在任何东西合并之前亲自过目，就选它而不是 Autopilot-full：

[Autopilot-stack](../../skills/poteto-mode/playbooks/autopilot-stack.md) is Autopilot-full without the merge. You wake up to verified PRs, each with its verdict, and you review and land them yourself. A PR stacks only on a PR it builds on. Pick it over Autopilot-full when you want your own eyes on the work before anything merges:

```text
/poteto-mode 对这五个改动跑 autopilot，但不要合并。我早上去合入。
/poteto-mode autopilot these five changes, but don't merge. i'll land them in the morning.
```

一整个工程，比如横跨许多包的迁移，没有专属剧本。`/poteto-mode` 会把大型或跨领域的工作路由到 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)，由它为这项工作设计一次严谨的运行：

A whole program, such as a migration across many packages, has no playbook of its own. `/poteto-mode` routes large or cross-cutting work to [`/figure-it-out`](../../skills/figure-it-out/SKILL.md), which designs one rigorous run for it:

```text
/poteto-mode 把每个包都迁移到新的 store。一直负责到底，直到每一个都完成转换并合并。我每天会来查看两次。
/poteto-mode migrate every package to the new store. own it until each one is converted and merged. i'll check in twice a day.
```

## 并行运行多个项目
## Run many projects in parallel

一个 [Cursor Project](https://cursor.com/blog/projects) 给协调 agent 一条持久的对话线程。协调者不写代码，它指挥子代理干活；子代理默认在云端运行，所以即使你合上笔记本电脑，工作也会继续。给协调者的提示以 `/poteto-mode` 开头，它派生的子代理就会遵循剧本。它启动的每个 agent 都会先读 [`worker.md`](../../skills/poteto-mode/worker.md)，因此 worker 会守住启动指令（kickoff）的标准，对可逆的决定自行拍板而不是来问你，并开出可供审查的 PR。

A [Cursor Project](https://cursor.com/blog/projects) gives one coordinator agent a persistent thread. The coordinator doesn't write code. It directs subagents, which run in the cloud by default, so the work continues when your laptop is closed. Start your prompts to the coordinator with `/poteto-mode`, and the subagents it spawns follow the playbooks. Each agent it starts reads [`worker.md`](../../skills/poteto-mode/worker.md) first, so workers hold to the kickoff's bar, decide reversible calls instead of asking you, and open PRs ready for review.

几个有用的习惯：

A few habits help:

- 每一块工作单独建一个 Project，比如一个功能、一次迁移、一轮性能冲刺或一次技术债清理。多个 Project 可以并行推进。
  Give each body of work its own Project, such as a feature, a migration, a perf push, or a tech-debt cleanup. Several can run side by side.
- 把相关的对话拖进 Project，包括已经结束的。它们会成为其中每个 agent 的上下文。
  Drag related chats into the Project, finished ones included. They become context for every agent in it.
- 每个 PR 合并前都过一遍验证群，再让自动驾驶栈或全自动驾驶带着队列往前走。
  Give each PR a verification swarm before it merges, and let Autopilot-stack or Autopilot-full carry the queue.
- 要求协调者拿出有数据支撑的计划，并让它在来问你之前先用原型回答悬而未决的问题。
  Ask the coordinator for a plan backed by data, and have it answer open questions with prototypes before it asks you.

一条提示就能撑起一整个 Project，从调研一直到执行：

One prompt can carry a whole Project, from research through execution:

```text
/poteto-mode 重构这个仓库，让它的架构对 agent 更友好。用 /correct 和 /architect 分析过去的提交和审查意见，找出 agent 在这里最常犯的错误。用 /recall 调取过往对话里的上下文。用原型回答悬而未决的问题，不要来问我。带着有真实数据支撑的计划回来。等我批准后，用 autopilot-stack 或 autopilot-full 运行它，并问我选哪一个。
/poteto-mode refactor this repo so its architecture is more agent friendly. use /correct and /architect on past commits and review comments to find the mistakes agents make most here. use /recall for context from past chats. answer open questions with prototypes instead of asking me. come back with a plan backed by real data. once i approve it, run it with autopilot-stack or autopilot-full, and ask me which.
```

## 让循环自己启动
## Let loops start themselves

上面每一个循环都还在等你来启动。定时或事件驱动的自动化省掉了这一步。软件维护可以拆成很适合这种模式的几个阶段：分诊一份报告、复现它、修复它、验证修复。两条规则让这样一条流水线值得信任：

Every loop above still waits for you to start it. A scheduled or event-driven automation removes that step. Software maintenance splits into stages that suit this well: triage a report, reproduce it, fix it, verify the fix. Two rules keep such a line trustworthy:

- 每个阶段都能叫停流水线。分诊可以判定这份报告属于预期行为，复现环节可能无法重现它，修复者可以判断这个改动风险过高。这每一种结果都有用，因为它能阻止糟糕的工作流入下一阶段，到了那里再返工代价更大。
  Every stage can stop the line. Triage can decide the report is expected behavior, repro can fail to reproduce it, and the fixer can judge the change too risky. Each of those outcomes is useful, because it keeps bad work from reaching the next stage, where it costs more to undo.
- 每个阶段都移交证据。复现环节附上故障状态的截图和视频，修复环节附上修复前后的证明。这样人不用读一行代码，就能先确认 agent 修对了东西。
  Every stage hands over evidence. Repro attaches screenshots and video of the broken state, and the fix attaches before-and-after proof. A human can then check that the agent fixed the right thing before reading a line of code.

pstack 把这套东西作为一个休眠的[自动化包](../../automations/benny/README.md)随附发布，面向 Slack 的问题报告。其中一个自动化分诊每份报告，另一个复现已确认的缺陷，并可能准备一份小型的草稿修复。让一个 agent 去读它的 [`FOR_AGENTS.md`](../../automations/benny/FOR_AGENTS.md) 并指定目标仓库，就能把它配置好。

pstack ships this as a dormant [automation pack](../../automations/benny/README.md) for Slack issue reports. One automation triages each report. The other reproduces confirmed bugs and may prepare a small draft fix. Point an agent at its [`FOR_AGENTS.md`](../../automations/benny/FOR_AGENTS.md) and name the target repository to set it up.

**陷阱：** 时长不是完成条件。“work on this for 4 hours”没给 agent 任何可检查的东西，你醒来时得到的将是四个小时的忙活，而不是结果。给 `/loop` 一个能判定通过或失败的谓词。

**Pitfall:** a duration is not a finish condition. "work on this for 4 hours" gives the agent nothing to check, and you'll wake up to four hours of motion instead of a result. Give `/loop` a predicate that can pass or fail.

下一篇：[用原则名指引方向](./08-principles.md)。

Next: [Steer with principle names](./08-principles.md).
