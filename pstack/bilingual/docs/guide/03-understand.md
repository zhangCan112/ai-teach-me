# 先理解代码，再动手改
# Understand the code before changing it

改动自己没看懂的代码，就是细微回归问题溜进线上的方式；这一点对 agent 和对你自己同样成立。agent 出错通常不出两种情况：要么误读了你的意图，要么没有把活干对的上下文。[提示词里放什么](./02-poteto-mode.md#what-goes-in-a-prompt)解决第一种，本页解决第二种。

Editing code you don't understand is how subtle regressions ship, and that's as true for the agent as for you. Agents usually fail in one of two ways. They misread what you want, or they don't have the context to do the work right. [What goes in a prompt](./02-poteto-mode.md#what-goes-in-a-prompt) handles the first. This page handles the second.

pstack 给你四种切入方式。`/how` 解释代码现在做什么。`/why` 挖出它为什么长成这样的原因。`/teach` 把两者融合成一份讲解。`/recall` 重建你自己在某个主题上的近期上下文。每一种也都会让 agent 用你能核查的语言把事情讲清楚。借助它们，你才能监督一个可能比你更懂这份代码的 agent。

pstack gives you four ways in. `/how` explains what the code does now. `/why` digs up the reasons it's shaped that way. `/teach` blends both into one explanation. `/recall` rebuilds your own recent context on a topic. Each one also makes the agent explain itself in words you can check. That's how you supervise an agent that may know the code better than you do.

![一位侦探拿着放大镜研究机器蓝图，机器人忙着取来案卷；她身后的证据板上在 /how 和 /why 之下串联起线索。<br>A detective studies a machine blueprint with a magnifying glass while robots fetch case files; the evidence board behind her links clues under /how and /why.](./images/understanding.jpg)

## 从只读调查开始
## Start with a read-only investigation

原因不明时，要的是调查发现，而不是修复：

When the cause is unclear, ask for findings, not a fix:

```text
/poteto-mode 调查一下为什么后台任务每隔几小时就超时。告诉我目前已知什么、你用了哪些数据，以及你最可能的几个假设。先别改任何代码。
/poteto-mode investigate why background jobs time out every few hours. give me what we know, what data you used, and your best hypotheses. don't change any code yet.
```

“don't change any code yet”会把这条请求路由到[调查剧本](../../skills/poteto-mode/playbooks/investigation.md)。它会追踪代码，遇到涉及动机的问题会加上 `/why`，最后返回一份带引用的解释。如果要在多个选项间做选择，它会返回一份附带权衡表的建议。要求说清“用了哪些数据”，会让 agent 把证据和猜测分开。当调查发现指向某个修复时，把修复作为一个新任务开始。

"don't change any code yet" routes this to the [Investigation playbook](../../skills/poteto-mode/playbooks/investigation.md). It traces the code, adds `/why` for questions about motivation, and returns a cited explanation. For a choice between options, it returns a recommendation with a trade-offs table. Asking "what data you used" makes the agent separate its evidence from its guesses. When the findings point at a fix, start the fix as a new task.

## 用 `/how` 追踪行为
## Trace behavior with `/how`

```text
/how 我们是怎么对通知去重的？查订阅者的时候有没有 n+1？
/how do we dedupe notifications? is there an n+1 when we look up subscribers?
```

问你真正想问的问题。[`/how`](../../skills/how/SKILL.md) 会阅读代码，以资深工程师带你上手该子系统的水准来回答，讲清运行时流程、关键类型和不那么显而易见的部分。它会启动一个只读子代理来探索代码并撰写解释。

Ask the question you actually have. [`/how`](../../skills/how/SKILL.md) reads the code and answers at the level of a senior engineer onboarding you onto the subsystem, with the runtime flow, the key types, and the non-obvious parts. It starts one read-only subagent that explores the code and writes the explanation.

## 用 `/why` 挖掘历史
## Dig up history with `/why`

```text
/why 为什么重试上限设为五？这个理由现在还成立吗？
/why was the retry limit set to five? does the reason still hold?
```

[`/why`](../../skills/why/SKILL.md) 依据记录回答，而不是代码。它会阅读引入这段代码的提交和 PR 讨论以及之后的每一次改动；当这条线索单薄时，还会查阅其他来源。答案会引用作者写下的内容，把 agent 自己的推断标明为推断，并说出记录没有回答的部分——因为“没人写下原因”本身也是一个答案。

[`/why`](../../skills/why/SKILL.md) answers from the record, not the code. It reads the commits and PR discussions that introduced the code and each later change, and looks at other sources when that trail is thin. The answer cites what the authors wrote, marks the agent's own inferences as inferences, and says what the record does not answer, because "nobody wrote down why" is itself an answer.

两者组合起来很自然。当你怀疑历史能解释这团乱麻时，`do why first then how` 是个好提示词。

The two compose naturally. `do why first then how` is a good prompt when you suspect the history explains the mess.

## 用 `/teach` 真正弄懂
## Actually understand it with `/teach`

```text
/teach 给我讲讲这个 PR 如何改变重试。说服我它修的是根因而非症状。
/teach me how this PR changes retries. convince me it fixes the cause and not the symptom.
```

[`/teach`](../../skills/teach/SKILL.md) 适用于概要不够用的时候。它会运行 `/how` 和 `/why`（改动较小时也许只运行其中一个），并把发现编织成一份平实的讲解，逐张图地搭建起来。“说服我”这个框架值得复用。它把讲解变成一场你可以检验的论证，而不是一次参观。

[`/teach`](../../skills/teach/SKILL.md) is for when a summary isn't enough. It runs `/how` and `/why`, for a small change maybe just one of them, and weaves the findings into a plain explanation that builds up diagram by diagram. The "convince me" framing is worth reusing. It turns the explanation into an argument you can test instead of a tour.

它也能用来审视 agent 自己的选择：

It works on the agent's own choices too:

```text
/teach 给我讲讲你为什么这样实现，而不是用队列。你做了哪些取舍，为什么？
/teach me why you implemented it this way and not with a queue. what did you trade off, and why?
```

教的过程对 agent 的帮助不亚于对你。一个必须解释自己工作的 agent，必须去读代码、用证据支撑每一个论断，而不是自信地断言一句就往下走。

Teaching helps the agent as much as you. An agent that has to explain its work must read the code and back each claim with evidence, instead of stating it confidently and moving on.

## 用 `/recall` 重建你自己的上下文
## Rebuild your own context with `/recall`

```text
/recall 帮我补一下上周导出工作的进展
/recall catch me up on the export work from last week
```

[`/recall`](../../skills/recall/SKILL.md) 会挖掘你自己近期的聊天以及共享记录（issue、先前的修复、仍在报的错误），交回一份说明现状与下一步的简报。你的旧聊天里存着新 agent 缺少的上下文，所以在旧主题上开新工作时，先把它加载进来，再交给 agent 新的输入：

[`/recall`](../../skills/recall/SKILL.md) mines your own recent chats plus the shared record (issues, prior fixes, errors still firing) and hands back a brief on where things stand and what's next. Your old chats hold context that a fresh agent lacks, so start new work on an old topic by loading it first, then hand over the new input:

```text
/recall 我昨天在虚拟化列表上的工作，然后读一下这份 bug 报告。
/recall my work on the virtualized list from yesterday, then read this bug report.
```

如果你想接着某一个具体聊天继续，那靠的是下面的会话接手（Session pickup）剧本，而不是 `/recall`。

If you want to resume one specific chat, that's the Session pickup playbook below, not `/recall`.

## 用会话接手（Session pickup）接管先前的工作
## Take over prior work with Session pickup

当另一个 agent（或者上周的你自己）把一个分支做到一半就搁下了：

When another agent (or you, last week) left a branch mid-flight:

```text
/poteto-mode 接管这个分支。读决策日志，弄清哪些已经做完，然后从那里继续。别重做已完成的工作。
/poteto-mode take over this branch. read the decision log, figure out what's done, and continue from there. don't redo finished work.
```

[会话接手剧本](../../skills/poteto-mode/playbooks/session-pickup.md)把先前的痕迹当作权威依据。它会重建分支状态与各项决策，指出从哪里接着做，并对照原始目标核实继承来的说法，而不是从头把一切重新推导一遍。

The [Session pickup playbook](../../skills/poteto-mode/playbooks/session-pickup.md) treats the prior trail as authoritative. It reconstructs the branch state and decisions, names the resume point, and verifies inherited claims against the original goal instead of re-deriving everything from scratch.

**坑：** 不要因为“反正 agent 会读代码”就跳过本页的技能。还没先追踪清楚代码模型就动手改的 agent，往往会在第一个看起来合理的地方把症状修掉。先跑 `/how`，比之后再来修第二个 bug 划算。

**Pitfall:** don't skip this page's skills because "the agent will read the code anyway." An agent that starts editing without a traced model tends to fix the symptom at the first plausible spot. `/how` first is cheaper than the second bug.

下一步：[设计改动](./04-design.md)。

Next: [Design the change](./04-design.md).
