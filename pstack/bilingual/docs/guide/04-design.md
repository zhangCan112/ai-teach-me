# 先设计，再写代码
# Design before you write code

棘手的设计只尝试一次，就会把模型最先想到的形状锁死。`/architect` 在动手实现之前先敲定类型和边界。`/arena` 针对同一份任务简报跑出多个尝试，再合并其中最好的部分。`/interrogate` 让其他模型设法攻破结果。任务要的是覆盖面而不是设计综合时，`/swarm` 会把切片或竞速分发出去并汇总结果。

One attempt at a hard design locks in the first shape the model thought of. `/architect` settles types and boundaries before implementation. `/arena` runs several attempts at the same brief and merges the best parts. `/interrogate` has other models try to break the result. When the job is coverage rather than design synthesis, `/swarm` fans out slices or races and aggregates their results.

最常见的两个设计错误：直接采用 agent 的第一个设计；以及打磨一份没有任何代码验证过的计划。本页把这两个问题一起解决。你要通过代码来做计划：原型回答未决问题，README 或教程设定目标，书面计划放到最后。

The two most common design mistakes are taking the agent's first design and polishing a plan that no code has tested. This page fixes both. You plan through code. Prototypes answer the open questions, a README or tutorial sets the target, and the written plan comes last.

![三台机器人在各自桌前，围绕 /architect、/arena 和 /interrogate 面板绘制相互竞争的桥梁模型；一位拿着写字板的裁判机器人正怀疑地审视。<br>Three robots draft competing bridge models at their own tables under /architect, /arena, and /interrogate panels, while a judge robot with a clipboard inspects skeptically.](./images/design.jpg)

## 用 `/architect` 敲定整体形态
## Settle the shape with `/architect`

```text
/architect 先设计导入流水线，再写任何代码。我最关心调用方怎么用它。
/architect design the import pipeline before writing any code. i care most about how callers use it.
```

[`/architect`](../../skills/architect/SKILL.md) 会先追踪这次改动触及的每一个系统，然后勾画两种不同的形态，每种都给出类型、签名和模块边界，再选出满足以下条件的那一种：每份状态只有一个所有者，每项任务只有一种做法，调用方需要知道的东西最少。设计规模大或有争议时，它会运行 `/arena`，而不是独自勾画。如果你想在写任何代码之前先看到设计，就在提示词里说清楚。

[`/architect`](../../skills/architect/SKILL.md) traces every system the change touches first. Then it sketches two different shapes, each with types, signatures, and module boundaries, and picks the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. For a large or contested design, it runs `/arena` instead of sketching alone. If you want to see the design before any code, say so in the prompt.

代码一开工，设计就不再神圣。如果同一个变通做法反复冒出来，`/architect` 会重新设计，而不是绕着它打补丁。

The design isn't sacred once code starts. If the same workaround keeps coming back, `/architect` redesigns instead of patching around it.

## 用 `/arena` 分发多个尝试
## Fan out attempts with `/arena`

```text
/arena 把我的提示词原样送进竞技场。我想把他们的方案和你的对比。
/arena take my prompt to the arena verbatim. i want to compare their proposals with yours.
```

[`/arena`](../../skills/arena/SKILL.md) 是底下更通用的那个工具。N 个子代理并行尝试同一份设计或编码任务简报（brief），各自写入自己的 worktree（工作树）或目录。一位来自其他模型厂商的只读裁判对照评分标准（rubric）给每个候选方案打分。当其他厂商的模型都无法运行时，协调者跳过裁判，自己挑选底座。协调者从头到尾读完每个候选方案，选出底座，把落选方案里最好的想法嫁接进来，并验证结果。

[`/arena`](../../skills/arena/SKILL.md) is the general tool underneath. N subagents attempt the same design or code brief in parallel, each writing to its own worktree or directory. A read-only judge from a different model vendor scores every candidate against a rubric. When no model from another vendor can run, the coordinator skips the judge and picks the base itself. The coordinator reads each candidate end to end, picks a base, grafts in the best ideas from the losers, and verifies the result.

```mermaid
flowchart LR
    A[One task] --> B[Configured panel]
    B --> C[Candidate 1]
    B --> D[Candidate 2]
    B --> E[Candidate N]
    C --> F[Cross-judge]
    D --> F
    E --> F
    F --> G[Pick a base]
    G --> H[Graft the best parts]
    H --> I[Verify]
```

评审面板来自你的 [`/setup-pstack`](../../skills/setup-pstack/SKILL.md) 配置，也可以按任务调整。决定越重要，越要多要几个候选方案；不重要，就少要几个：

The panel comes from your [`/setup-pstack`](../../skills/setup-pstack/SKILL.md) configuration, and you can adjust it per task. Ask for more candidates when the decision matters, fewer when it doesn't:

```text
/arena 就这个方案来 5 个候选。缓存键格式以后再改代价很高。
/arena this, 5 candidates. the cache key format is expensive to change later.
```

## 用 `/swarm` 覆盖切片与竞速
## Cover slices and races with `/swarm`

```text
/swarm 用各自的 check.sh 检查 packages/ 下的每一个包。每个包一个 worker。只交一份报告。
/swarm check every package under packages/ against its check.sh. one worker per package. one report.
```

[`/swarm`](../../skills/swarm/SKILL.md) 把 N 个 worker 分发到相互独立的切片、覆盖矩阵、gauntlet 赛道、探索分区或事先声明的竞速分支上。每个 worker 拿到自己的范围和检查项，然后报告 `PASS`、`ISSUES` 或 `BLOCKED`。父代理等待各个 worker，返回一份紧凑的报告，并列出任何缺口或掉队者。

[`/swarm`](../../skills/swarm/SKILL.md) fans N workers across independent slices, coverage matrices, gauntlet lanes, exploration partitions, or declared race arms. Each worker gets its own scope and check, then reports `PASS`, `ISSUES`, or `BLOCKED`. The parent waits for the workers and returns one compact report with any gaps or dropouts.

当并行能换来覆盖面，或能让独立检查互相比拼时，就选它。`/arena` 给每个 worker 同一份设计或编码任务简报，然后选出底座并嫁接最好的部分。`/swarm` 要么覆盖不同切片，要么按事先声明的选择规则跑一场竞速。它不搞选底座、嫁接拼接那套仪式。

Reach for it when parallelism buys coverage or lets independent checks race. `/arena` gives every worker the same design or code brief, then picks a base and grafts the best parts. `/swarm` covers slices or runs a race with a selection rule declared up front. It does not use the base-selection and grafting ceremony.

## 用 `/interrogate` 攻破它
## Break it with `/interrogate`

```text
/interrogate 审查整个分支，但带着怀疑。除非是真正的 bug 或回归，否则不要挑刺。
/interrogate the whole branch, but skeptically. no nitpicks unless it's an actual bug or regression.
```

[`/interrogate`](../../skills/interrogate/SKILL.md) 把改动及其意图交给运行在已配置模型上的对手，每个对手都对着真实代码跑一遍，设法把它弄坏。不同的对手会发现不同的失败。一条发现只有在重跑它的命令能复现一个破坏意图的失败时才能留下。报告列出每条经过核实的发现以及发现它的对手，然后列出每个对手放弃了什么、为什么放弃，并且不做任何改动。

[`/interrogate`](../../skills/interrogate/SKILL.md) gives the change and its intent to adversaries on the configured models, and each tries to break it with a run against the real code. Adversaries find different failures. A finding survives only when rerunning its command shows a failure that breaks the intent. The report lists every verified finding with the adversaries that found it, then what each adversary dropped and why, and applies nothing.

也要读“已放弃”（Dropped）列表。你可以推翻裁定。

Read the Dropped list too. You can override the verdict.

## 用原型代替争论
## Prototype instead of debating

绝不要接受第一个设计。多要几个，再根据看得见的证据来挑：

Never take the first design. Ask for a few, and pick from evidence you can see:

```text
/poteto-mode 为新的下拉菜单做几个原型方案。截图或录视频给我对比。
/poteto-mode prototype a few options for the new dropdown menu. take screenshots or videos for me to compare.
```

[原型剧本](../../skills/poteto-mode/playbooks/prototype.md)会在临时目录里做一次性的草图，把各个变体挂在同一个切换开关后面，逐个驱动，并截取截图或记录耗时。它同样适用于行为和算法，不只是 UI。原型就是用代码做计划。它们让 agent 靠跑点东西来回答自己的未决问题，而不必来问你；也为你想不到的方案留出空间。

The [Prototype playbook](../../skills/poteto-mode/playbooks/prototype.md) builds throwaway sketches in a scratch directory, puts the variants behind one switcher, drives each one, and captures screenshots or timings. It also works for behavior and algorithms, not just UI. Prototypes are planning with code. They let the agent answer its own open questions by running something instead of asking you, and they leave room for an option you wouldn't have thought of.

同样的思路可以放大到真实设计。把 `/architect` 和原型搭配起来，并设一道评审闸门：

The same idea scales up to a real design. Pair `/architect` with prototypes and keep a review gate:

```text
/poteto-mode 我们需要给外部 webhook 做限流。先用 /architect 设计，用原型回答未决问题。继续之前让我评审。
/poteto-mode we need rate limiting for external webhooks. /architect it first, and answer open questions with prototypes. let me review before proceeding.
```

不要把对手浪费在抽象的计划上。`/interrogate` 会丢掉每条没有经过运行证明的发现，所以没有代码撑腰的计划，对手没多少可攻破的。先让原型把问题定下来，再去评审实际做出来的东西。

Don't spend adversaries on an abstract plan. `/interrogate` drops every finding a run does not prove, so a plan with no code behind it gives them little to break. Let prototypes settle the questions, then review what got built.

## 共享代码先写 README
## Write the README first for shared code

对于会被其他代码使用的包或 API，先从用户会读的文档写起：

For a package or API that other code will use, start with the doc a user would read:

```text
/poteto-mode 先写一篇教程，讲我会怎么用新的 config 包。然后 /teach me 为什么它比现在这个好。
/poteto-mode write a tutorial for how i would use the new config package first. then /teach me why it beats the current one.
```

先写教程会迫使你站在调用方的视角。你向一个假想的用户描述 API，再倒推回实现。这份文档还成为一个具体的目标，agent 可以拿它来对照检查自己的工作。文档本身很重要时，就点名使用 [`/technical-writing`](../../skills/technical-writing/SKILL.md)，让教程保持是教程，而不会写着写着同时变成参考手册和解释。

Writing the tutorial first forces the caller's view. You describe the API to a hypothetical user and work back to the implementation. The doc also becomes a concrete target the agent checks its own work against. Name [`/technical-writing`](../../skills/technical-writing/SKILL.md) when the doc itself matters, so a tutorial stays a tutorial instead of drifting into reference and explanation at once.

## 等设计定下来再写计划
## Plan after the design settles

pstack 故意不提供规划技能。如果你确实想要一份书面计划，等设计定下来之后再提：

pstack has no planning skill, on purpose. When you do want a written plan, ask for it once the design is settled:

```text
/poteto-mode 把这个设计变成一份计划。拆成小的、可验证的 PR，每个都自带验证步骤。
/poteto-mode turn this design into a plan. small verifiable PRs, each with its own verification steps.
```

[多阶段计划剧本](../../skills/poteto-mode/playbooks/multi-phase-plan.md)会先用原型敲定所有剩余的未决问题，然后每个 PR 写一节，每节都以证明该改动有效的证据结尾。光有一组通过的测试不算这种证明。交付物是计划本身。剧本不会去实现计划，只有你说开始，执行才会启动。

The [Multi-phase plan playbook](../../skills/poteto-mode/playbooks/multi-phase-plan.md) settles any remaining open questions by prototype, then writes one section per PR, each ending in proof that the change works. A passing test suite alone doesn't count as that proof. The plan is the deliverable. The playbook doesn't implement it, and execution starts only when you say go.

做迁移时，要在提示词里把标准说清楚：

For a migration, state the bar in the prompt:

```text
/poteto-mode 规划把我们的 UI 库迁移到新的样式系统。拆成小的、可验证的 PR，每个都带视觉回归检查。结果必须和原版完全一致，连 bug 也一并保留。
/poteto-mode plan the migration of our ui library to the new styling system. small verifiable PRs, each with visual regression checks. the result must match the original exactly, bugs included.
```

“连 bug 也一并保留”能防止迁移途中顺手悄悄修掉东西——那会让新旧输出无法比较。对于持续多天的项目，可以暂时把计划提交进仓库，让其他 agent 看到进展；等工作落地后再删掉计划。

"bugs included" keeps the migration from quietly fixing things on the way, which would make the old and new output impossible to compare. For a project that spans many days, you can commit the plan to the repo for a while so other agents see the work in progress. Delete it when the work lands.

## 一项任务值得花多少设计功夫？
## How much design work does a task deserve?

你可能会想，是不是每个改动都需要这一套。不。大多数改动完全不需要。下面是一把粗略的梯子：

You might be wondering whether every change needs this. No. Most changes need none of it. A rough ladder:

- 一个已经做完、但你拿不准的小改动，只需要 `/interrogate`。
  A small, finished change you're unsure about needs `/interrogate` alone.
- 跨越函数边界或转移所有权的改动，值得用 `/architect`；设计规模大或有争议时，它还会带上 `/arena`。
  A change that crosses function boundaries or moves ownership earns `/architect`, which brings `/arena` with it when the design is large or contested.
- 独立尝试会有帮助的独立决策，比如命名、格式或算法，直接用 `/arena`。
  A standalone decision where independent attempts would help, like naming, formats, or an algorithm, is `/arena` directly.
- 覆盖矩阵、一组并行检查，或带事先声明分支的竞速，用 `/swarm`。
  A coverage matrix, set of parallel checks, or race with declared arms is `/swarm`.
- 靠跑点东西就能回答的未决问题，比如布局、耗时或某种做法，就做原型，不要争论。
  An open question you could answer by running something, like a layout, a timing, or an approach, gets a prototype, not a debate.
- 有争议、且反悔代价高的设计，用 `/architect`，交付上线前再用 `/interrogate`。
  A contested design that's expensive to reverse gets `/architect`, then `/interrogate` before shipping.
- 跨越多个 PR 的工作，配一份计划，在设计定下来之后写。
  Work that spans several PRs gets a plan, written after the design settles.

`/poteto-mode` 已经在应用这套梯子。跨边界的工作会自动触发 `/architect`，所以你直接去用这些技能，主要是想要比默认更多或更少的审视。

`/poteto-mode` already applies this ladder. Boundary-crossing work triggers `/architect` on its own, so you reach for these directly mainly when you want more or less scrutiny than the default.

下一章：[构建改动并清理 diff](./05-build-and-clean.md)。

Next: [Build and clean the change](./05-build-and-clean.md).
