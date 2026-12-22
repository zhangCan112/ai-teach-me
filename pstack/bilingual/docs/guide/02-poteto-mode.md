# 用 `/poteto-mode` 路由工作
# Route work through `/poteto-mode`

`/poteto-mode` 就是正门。你给它一个目标，它匹配二十二个剧本中的一个，把该剧本的步骤复制进 todo 列表，并按步骤需要调用其他技能。本页讲一条好的提示词长什么样，以及你实际需要的提示词可以少到什么程度。

`/poteto-mode` is the front door. You give it a goal, it matches one of twenty-two playbooks, copies that playbook's steps into the todo list, and calls the other skills as the steps need them. In this page you learn what a good prompt looks like, and how little of one you actually need.

![调度员扳动开关拉杆，把乘坐轨道手摇车的机器人引向亮着灯的闸门，上方是一块 /poteto-mode 出发指示牌，列着 BUG FIX、FEATURE 和 INVESTIGATION。<br>A dispatcher pulls a switch lever to route robots on rail handcars toward lit gates, under a /poteto-mode departure board listing BUG FIX, FEATURE, and INVESTIGATION.](./images/router.jpg)

## 你的提示词会经历什么
## What happens to your prompt

```mermaid
flowchart TD
    A[Your prompt] --> B[poteto-mode]
    B --> C[Read the Principles section]
    C --> D{Match the task}
    D -->|Read-only question| E[Investigation]
    D -->|Defect| F[Bug fix]
    D -->|New behavior| G[Feature]
    D -->|Structure only| H[Refactoring]
    D -->|Measured slowness| I[Perf issue]
    D -->|Large work or no match| J[figure-it-out]
    E --> K[Verify and report]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
```

这张图画的是常见路线。此外还有这些剧本：围绕指标做爬坡、诊断运行时症状与已抓取的追踪、原型、视觉一致性、编写与评测技能、自主运行、发起 PR、看护 PR 或 PR 栈直到可合并、交付上线已验证的 PR 栈、以自动驾驶方式运行 PR 队列或 PR 栈、会话接手、安全暂停、多阶段计划，以及工作树清理。[剧本目录](../../skills/poteto-mode/playbooks/)收录了全部剧本。

The diagram shows the common routes. There are also playbooks for hillclimbing a metric, diagnosing runtime symptoms and captured traces, prototypes, visual parity, authoring and evaluating skills, autonomous runs, opening a PR, babysitting a PR or stack to merge-ready, shipping a verified stack, running a PR queue or a stack on autopilot, session pickup, pausing safely, multi-phase plans, and worktree cleanup. The [playbook directory](../../skills/poteto-mode/playbooks/) has the full set.

## 说目标，不要繁文缛节
## Say the goal, not the ceremony

你不用写规格说明。说出哪里不对或者你想要什么，再加上你已知、能帮 agent 省时间的信息：

You don't write a spec. You say what's wrong or what you want, plus anything you already know that saves the agent time:

```text
/poteto-mode 用户在重试后会收到两条通知。先复现，再修复并验证。
/poteto-mode users get two notifications after a retry. repro first, then fix and verify.
```

这是一条修复缺陷（Bug fix）提示词。“repro first”是真实的约束，不是客套，剧本会遵守它。看着 todo 列表被修复缺陷剧本的步骤填满。

That's a Bug fix prompt. "repro first" is a real constraint, not politeness, and the playbook honors it. Watch the todo list fill with the Bug fix steps.

## 提示词里放什么
## What goes in a prompt

一条有用的提示词最多包含五样东西，每样都能用一句话说完：

A useful prompt carries up to five things, and each one fits in a sentence:

- **目标。** 说清哪里不对，或者你想要什么。
  **The goal.** Say what's wrong, or what you want.
- **完成检查。** 它必须能通过或失败。“把它做好一点”和“做上一个小时”不算检查。
  **The done check.** It must be able to pass or fail. "Make it better" and "work on it for an hour" aren't checks.
- **你想看到的证据。** 要求给出真实的命令输出、流程录像、存储下来的值，或改动前后的数字。
  **The proof you want to see.** Ask for the real command output, a video of the flow, the stored value, or a before-and-after number.
- **你已经知道的信息。** 一个症状、一个复现步骤、一行日志或一个链接，都能让 agent 少搜一次。
  **What you already know.** A symptom, a repro step, a log line, or a link saves the agent a search.
- **真正的约束。** “先复现”“先别改任何代码”“行为零变化”“继续之前让我审一下”，每一条都会改变 agent 的做法。
  **The real constraints.** "repro first", "don't change any code yet", "zero behavior change", and "let me review before proceeding" each change what the agent does.

下面这条提示词五样俱全：

Here's one prompt with all five:

```text
/poteto-mode 自昨天部署之后，csv 导出会丢掉最后一行。出错的作业 id 是 4812。先复现，再修复。完成的标准是 60k 行的夹具（fixture）能导出每一行。把改动前后的行数给我看。
/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.
```

有两样东西值得省略：

Two things are worth leaving out:

- **怎么做。** 说清要达成什么，给 agent 留出空间，去找一条比你选的更好的路径。列一串技能也是同样的问题，下面“坑”一节会讲。
  **The how.** Say what to achieve, and leave the agent room to find a better path than the one you'd pick. The same goes for a list of skills, covered in the pitfall below.
- **一开始就说出你的成因推测。** 一旦说出猜测，搜索范围就会被限定在你指的地方。先让 agent 复述问题，再分享你的直觉。
  **Your theory of the cause, at first.** A stated guess narrows the search to wherever you pointed. Let the agent restate the problem before you share your hunch.

面对信息嘈杂的报告，比如一条很长的讨论串或一个含糊的 bug，把复述作为第一步：

For a noisy report, such as a long thread or a vague bug, make the restatement the first step:

```text
/poteto-mode 读一下这条讨论串。用你自己的话、大白话复述底层问题。先别改任何代码。
/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.
```

一旦理解有偏差，还没写出任何代码，它就会在复述里暴露出来。在那里纠正，代价只是一条消息，而不是一次错误的修复。如果只要复述、不要剧本，就运行 [`/in-your-own-words`](../../skills/in-your-own-words/SKILL.md)。它会复述 agent 认为你的目标是什么、你想解决什么问题。

A misreading shows up in the restatement, before any code exists. Correct it there, and it costs you one message instead of one wrong fix. For the restatement alone, with no playbook, run [`/in-your-own-words`](../../skills/in-your-own-words/SKILL.md). It restates what the agent thinks your goals are and what problem you're trying to solve.

如果你拿不准一条提示词方向对不对，发送前先对它运行 [`/sharpen`](../../skills/sharpen/SKILL.md)：

When you're unsure whether a prompt is aimed right, run [`/sharpen`](../../skills/sharpen/SKILL.md) on it before you send it:

```text
/sharpen 为 v2 配置格式写一份迁移指南。
/sharpen write a migration guide for the v2 config format.
```

agent 会说出：一位顶尖专业人士会做哪些你没要求的事、他们会从什么最原始的材料入手、会用哪些方法和工具，以及除了你或 agent 之外，还有什么能证明结果是对的。然后它重写你的提示词，恰好去要求这些——更深，但不更大。重写后的提示词要求 agent 对任何能靠实验定夺的选择先做原型，并根据观察结果推荐一个选项；产品和偏好层面的选择则留给你。它不会替你做这个任务。读一遍重写结果，再把它发出去，例如配合 `/poteto-mode` 使用。

The agent says what a top professional would do that you didn't ask for, the rawest material they would start from, the methods and tools they would use, and what other than you or the agent would show the result is right. Then it rewrites your prompt to ask for exactly that, deeper but not bigger. The rewrite asks the agent to prototype any choice an experiment can settle and to recommend an option from what it observed, and it leaves product and preference choices to you. It doesn't do the task. Read the rewrite, then send it, for example with `/poteto-mode`.

当你说不出自己想要什么时，先对自己的描述和文件运行 [`/reframe`](../../skills/reframe/SKILL.md)：

When you can't name what you're after, run [`/reframe`](../../skills/reframe/SKILL.md) on your own description and files first:

```text
/reframe 设置页有些字段会立刻保存，另一些要等提交才保存，用户会丢失编辑内容。
/reframe the settings page saves some fields right away and others only on submit, and people lose edits.
```

agent 会给出 8 到 12 个专业术语，按每个术语能多大程度改变你要构建的东西排序。每个术语都附有：它指称你描述中的哪一部分、一个使用它的真实项目（链接已核对），以及有了它你可以让 agent 做什么。它还会从两三个邻近领域借用那些以别的名字解决过同一问题的术语，并说明每个类比在哪里不成立。然后用这些新词重写你的描述。把重写结果发出去，或者对它运行 `/sharpen`。

The agent gives 8 to 12 expert terms, ranked by how much each would change what you build. Each comes with the part of your description it names, a real project that uses it, with the link checked, and what it lets you ask an agent for. It also borrows terms from 2 or 3 neighboring fields that solved the same problem under other names, and says where each analogy breaks. Then it rewrites your description with the new words. Send the rewrite, or run `/sharpen` on it.

## 跟进要短
## Follow up short

当对话本身已经带着上下文时，提示词可以缩到几乎为零。下面这些都够用：

When the conversation already carries the context, the prompt shrinks to almost nothing. All of these are enough:

```text
/poteto-mode 动手吧
/poteto-mode do it
```

```text
继续
continue
```

```text
一直做到完成
keep going until done
```

短之所以管用，是因为结构由剧本撑着，而自定义模式让 `/poteto-mode` 每一轮都留在上下文中。[配置 pstack](./01-setup.md#run-your-first-task)介绍了怎样开启自定义模式。你的话承载意图，技能承载严谨。

Short works because the playbook holds the structure, and a Custom Mode keeps `/poteto-mode` in context on every turn. [Set up pstack](./01-setup.md#run-your-first-task) shows how to start one. Your words carry the intent, and the skill carries the rigor.

## 用“new task”切换任务
## Switch tasks with "new task"

长聊会累积上一个任务的上下文。换话题时，要明说：

A long chat accumulates context from the last task. When you change subjects, say so:

```text
/poteto-mode 新任务。查清楚为什么登出后缓存条目还在。先别改任何代码。
/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.
```

“new task”让 `/poteto-mode` 重新匹配，而不是接着上一个剧本往下走。“don't change any code yet”则把这次任务固定在调查（Investigation）上。少了这两句，正处在新功能（Feature）流程中途的模式往往会把你的问题当成新功能的下一个步骤。

"new task" tells `/poteto-mode` to re-match rather than continue the prior playbook. "don't change any code yet" pins this one to Investigation. Without those two phrases, a mode mid-Feature tends to treat your question as the next feature step.

## 给并行工作各自一台机器
## Give parallel work its own machine

如果在同一台电脑上对同一个仓库运行多个 agent，它们会争抢工作树、端口和构建输出。最干净利落的隔离方式是[云端子代理（cloud subagent）](https://cursor.com/docs/subagents#cloud-subagents)。每个云端子代理都有自己的虚拟机和分支，可以安装依赖、运行你的应用、录下结果视频，全程不碰你的机器。在任务前输入 `/in-cloud`，或者让父聊天把工作交给云端子代理。

If you run several agents against one repository on one computer, they will fight over the working tree, the ports, and the build output. The cleanest isolation is a [cloud subagent](https://cursor.com/docs/subagents#cloud-subagents). Each one gets its own VM and branch, so it can install dependencies, run your app, and record video of the result without touching your machine. Type `/in-cloud` before the task, or ask the parent chat to hand work to cloud subagents.

如果工作必须留在本地，事先就要一个 worktree（工作树）：

When the work has to stay local, ask for a worktree up front:

```text
/poteto-mode 新任务。在一个新的 worktree 里从 <base> 拉分支，然后把解析器的改动移植过去。
/poteto-mode new task. branch off <base> in a fresh worktree, then port the parser change there.
```

每个任务各有自己的分支和 worktree，就不会有 agent 踩到别的 agent 的文件。worktree 要占用磁盘和机器资源，所以一台笔记本同时只能跑少数几个。[发起 PR 剧本](../../skills/poteto-mode/playbooks/opening-a-pr.md)处理代码改动时本来就在 worktree 里工作，所以多数情况下，只有特定的基线或位置有要求时你才需要说这句。

Each task in its own branch and worktree means no agent stomps another's files. Worktrees cost disk and machine resources, so a laptop runs only a handful at once. The [Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) already works from a worktree for code changes, so mostly you only say this when a specific base or location matters.

worktree 会越积越多。磁盘紧张时，可以问：

Worktrees accumulate. When disk gets tight, ask:

```text
/poteto-mode 我的磁盘被什么占满了？把可以安全清理的 worktree 清理掉。
/poteto-mode what's eating my disk? prune the worktrees that are safe to prune.
```

[工作树清理剧本](../../skills/poteto-mode/playbooks/worktree-cleanup.md)会按合并状态、未提交的工作以及还有哪些聊天在接触它，对每个 worktree 分类。它只删除这些证据放行的部分；凡是还留有未提交工作的，都会暂停下来等你定夺。

The [Worktree cleanup playbook](../../skills/poteto-mode/playbooks/worktree-cleanup.md) classifies every worktree by merge state, uncommitted work, and which chats still touch it. It deletes only what that evidence clears and pauses for your call on anything holding uncommitted work.

## 让它自己跑着
## Leave it running

离开时，说清什么算完成，然后尽管走开：

When you step away, say what done means and go:

```text
/poteto-mode 我要离开一下。一直做到迁移检查报告旧调用者为零。把你的决策记下来。
/poteto-mode im stepping away. keep going until the migration check reports zero old callers. log your decisions.
```

你打算事后审阅的工作会走 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)：它设计这次运行的各个阶段，并保留一份 [`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) 决策日志。[趁你睡觉时跑工作](./07-overnight.md)介绍了完整的过夜契约。

Work you'll review later routes through [`/figure-it-out`](../../skills/figure-it-out/SKILL.md), which designs the run's phases and keeps a [`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) decision log. [Run work while you sleep](./07-overnight.md) covers the full overnight contract.

**坑：** 不要在提示词里逐个列出技能（“先用 /architect，再用 /arena，再用 /interrogate……”）。剧本已经排好了它们的顺序，手写的顺序往往会重排或漏掉剧本本会保留的步骤。只有想覆盖某个具体选择时，才点名技能。

**Pitfall:** don't enumerate skills in your prompt ("use /architect, then /arena, then /interrogate..."). The playbook already sequences them, and a hand-written sequence usually reorders or drops steps the playbook would have kept. Name a skill only when you want to override a specific choice.

完整路由规则请阅读 [`poteto-mode`](../../skills/poteto-mode/SKILL.md) 本身。

Read [`poteto-mode`](../../skills/poteto-mode/SKILL.md) itself for the full routing rules.

下一步：[理解代码](./03-understand.md)。

Next: [Understand the code](./03-understand.md).
