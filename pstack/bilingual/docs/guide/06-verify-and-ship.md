# 验证结果并发起 PR
# Verify the result and open a PR

“能编译”不是证据。[证明它真的能用原则](../../skills/principle-prove-it-works/SKILL.md)要求 agent 在汇报成功之前检查真实产物，而你的任务就是让“真实产物”变得可以检查。本页涵盖：事先写明完成条件、核验实测数字、为你的应用生成验证技能、对测试很少触及的性质做形式化验证、发起 PR，以及推动它一路走到合入。

"It compiles" is not evidence. The [Prove It Works principle](../../skills/principle-prove-it-works/SKILL.md) makes the agent check the real artifact before it reports success, and your job is to make "the real artifact" checkable. This page covers stating a finish condition, vetting a measured number, generating a verification skill for your app, formally verifying a property tests rarely reach, opening the PR, and driving it to merged.

在大多数 agent 工作里，验证是最慢的一步，因为它通常要等人来做。让 agent 有能力自己做验证，你就不再是瓶颈。跳过验证，多跑几个 agent 只会给你带来更多未经检查、等着你审阅的工作。

Verification is the slowest step in most agent work, because it's the step that usually waits on a human. Make the agent able to do it, and you stop being the bottleneck. Skip it, and running more agents only gets you more unchecked work to review.

![一架原型飞机飞过真实的测试航线，她拿着秒表计时，机器人在一旁拍摄并按清单记录这次飞行；终端上显示 verify: pass, evidence: captured。<br>A prototype plane flies a real test course while she times it with a stopwatch and robots film and checklist the run; the terminal reads verify: pass, evidence: captured.](./images/verification.jpg)

## 事先写明完成条件
## State the finish condition up front

在第一条提示词里写清“完成”指什么，用什么说法都行：

Put what done means in the first prompt, in whatever words fit:

```text
/poteto-mode 给这个命令加上 json 输出。文本输出保持逐字节一致，json 能解析，两者都在示例项目上跑过。把证据给我看。
/poteto-mode add json output to this command. text output stays byte-identical, the json parses, both run against the sample project. show me the evidence.
```

这样一来，agent 拿到的是三项可以运行的检查，而不是一种要去满足的心情。回复回来时，应当带着确切的命令和输出。某项检查没能跑成，好的回复会写“inconclusive（无定论）”。没有证据却信心十足的回复，是一个警报信号。

Now the agent has three checks it can run, not a mood to satisfy. When the reply comes back, it should carry the exact commands and outputs. If a check couldn't run, a good reply says "inconclusive". A confident reply without evidence is a warning sign.

让检查匹配改动：

Match the check to the change:

- 改动 CLI，就运行真实命令。
  A CLI change runs the real command.
- 改动 UI，就在运行中的应用里走一遍改动涉及的流程。当它必须与参照物逐像素一致时，[视觉一致性剧本](../../skills/poteto-mode/playbooks/visual-parity.md)会把截图与冻结的基线做 diff 对比，而不是靠肉眼判断。
  A UI change walks the changed flow in the running app. When it must match a reference pixel for pixel, the [Visual parity playbook](../../skills/poteto-mode/playbooks/visual-parity.md) diffs screenshots against a frozen baseline instead of judging by eye.
- 改动解析器或迁移，就回放一份保存的输入。
  A parser or migration replays a saved input.
- 改动性能，就对比改动前后的 profile。
  A perf change compares before and after profiles.
- 改动存储，就回读写入的值。
  A storage change reads back the written value.

要求把证明作为你能亲自检查的产物交上来：先失败后通过的测试、改动前后的视频、追踪记录、截图。如果修复已经合入，就让对方在 main 上把同样的检查再跑一次。产物胜过听起来合理的解释，因为你可以直接质疑产物，不必把整轮运行重放一遍。

Ask for the proof as an artifact you can inspect yourself: the failing test and then the passing one, a before-and-after video, the trace, the screenshot. If the fix already merged, ask for the same check again on main. An artifact beats a plausible explanation, because you can challenge it without replaying the whole run.

对一份你不太放心的小 diff，[`/blast-radius`](../../skills/blast-radius/SKILL.md) 会找出它可能在别处弄坏什么。它会找出让这次改动安全的那个关键事实，并靠运行代码来证明这个事实，而不是靠嘴上论证。

For a small diff you don't fully trust, [`/blast-radius`](../../skills/blast-radius/SKILL.md) finds what it could break elsewhere. It finds the one fact that makes the change safe and proves that fact by running code, not by arguing for it.

## 用 `/benchmark-checklist` 核验实测数字
## Vet a measured number with `/benchmark-checklist`

前后对比的数字是最容易无心弄错的证据。热缓存、一侧用了 debug 构建，或者测量工作根本没发生在计时区间内，任何一条都能制造出看似可信的提速。在汇报或依据某个数字行动之前，先输入：

A before-and-after number is the easiest evidence to get wrong by accident. A warm cache, a debug build on one side, or work that never ran inside the timed region can each produce a convincing speedup. Before you report or act on a number, type:

```text
/benchmark-checklist 在把导出提速写进 pr 之前，先核验一下这个提速数字
/benchmark-checklist vet the export speedup before it goes in the pr
```

[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 会问七个问题，每个问题都要求拿出某次运行得到的证据：

[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) asks seven questions and wants evidence from a run for each:

1. 限制这个数字的是什么，为什么不是两倍？
   What limits the number, and why isn't it double?
2. 每一侧都是按生产环境的配置调优运行的吗？
   Did every side run tuned the way production runs?
3. 这个结果是否突破了物理极限，比如磁盘带宽或核心数？
   Does the result break a physical limit, like disk bandwidth or core count?
4. 有没有任何东西报错或返回错误输出？
   Did anything error or return wrong output?
5. 交替多次运行后结果能复现吗？有没有给出中位数和范围？
   Does it reproduce over alternating runs, with a median and a range?
6. 它在端到端上、在用户需要等待的那条路径上真的有影响吗？
   Does it matter end to end, on the path a user waits on?
7. 工作真的发生在计时区间内吗？
   Did the work actually happen inside the timed region?

结论会是四种之一：更快、更慢、没有可测量的差异、inconclusive（无定论），并附上运行次数、范围和限制因素。如果它说不出限制因素，或者有一侧没按调优配置运行，就会给出 inconclusive。`/poteto-mode` 在性能问题剧本和指标爬坡剧本里已经会跑这份清单，所以只有在你测量了这两个剧本之外的东西时，或者别人的数字好看得可疑时，才需要自己输入。它就是[解释这个数字原则](../../skills/principle-explain-the-number/SKILL.md)的实操形式。

The verdict comes back as faster, slower, no measurable difference, or inconclusive, with the run count, range, and limiter. It says inconclusive when it can't name the limiter or a side ran untuned. `/poteto-mode` already runs the checklist inside the Perf issue and Hillclimb playbooks, so you type it yourself when you measured something outside them, or when someone else's number looks too good. It's the working form of the [Explain the Number principle](../../skills/principle-explain-the-number/SKILL.md).

## 为项目创建验证技能
## Create a project verification skill

上面 UI 那一条里藏着一个实打实的要求：agent 需要一种脚本化的方式来驱动你的应用。你的项目已经有，那最好。没有，就运行：

The UI bullet above hides a real requirement. The agent needs a scripted way to drive your app. If your project has one, great. If not, run:

```text
/create-verification-skill
```

[`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 访谈的对象是仓库，不是你。它会弄清楚：用户会接触到什么、应用在本地如何启动、什么东西能驱动它（优先用现有的 harness，否则用浏览器加 CDP、PTY 或纯 HTTP）、什么证据能证明行为，以及两个实例能否并排运行。只有代码回答不了的问题，它才会来问你。

[`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) interviews the repository, not you. It works out what a user touches, how the app launches locally, what can drive it (an existing harness first, otherwise browser and CDP, a PTY, or plain HTTP), what evidence proves behavior, and whether two instances can run side by side. It asks you only what the code can't answer.

它会写出 `.cursor/skills/verify-<app>/`，其中是面向 agent 的说明，包含确切的 Launch、Doctor、Drive、Evidence 和 Cleanup 章节，一个为随附脚本准备的 Helpers 章节，外加 `features/` 下的功能地图，索引应用做什么，以及什么结果能证明每项功能可用。技能自带一份[完整的功能地图示例](../../skills/create-verification-skill/references/feature-map-example/)，含 README 索引，每项功能一个文件，使用规定的四个 H2 标题。交接之前，生成器会把技能端到端地证明一次：启动、doctor 检查、驱动一项功能、捕获证据、清理，然后确认证据在清理之后仍然存在。如果这次证明失败，就不要用它的产出。

It writes `.cursor/skills/verify-<app>/`, agent-facing instructions with exact Launch, Doctor, Drive, Evidence, and Cleanup sections, a Helpers section for any script it ships, plus a feature map under `features/` that indexes what the app does and what result proves each feature works. The skill ships a [worked feature-map example](../../skills/create-verification-skill/references/feature-map-example/) with a README index and one file per feature using the four required H2s. Before handing it over, the generator proves the skill once end to end: launch, doctor check, drive one feature, capture evidence, clean up, then confirm the evidence survived the cleanup. If that proof fails, don't use the output.

从此以后，“在应用里验证一下”就是任何 agent 在这个仓库里都能执行的一步，不需要先做一轮配置沟通。想要特定形式的证明，就在提示词里点名它：

From then on, "verify it in the app" is a step any agent can execute, in this repo, with no setup conversation. Name it in the prompt when you want the proof in a specific form:

```text
/poteto-mode 实现批量归档操作。用 /verify-<app> 验证你的改动，并给我看视频和截图作为证据。
/poteto-mode build the bulk-archive action. use /verify-<app> to verify your changes and show me a video and screenshots as proof.
```

```text
/poteto-mode 用 /verify-<app> 复现这个问题。如果它能在 main 上复现，就修复它，并给我看视频作为证据。
/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.
```

验证技能一旦可用，[`/swarm`](../../skills/swarm/SKILL.md) 就能按功能地图的条目拆分一整轮验证，再把结果汇总起来。一群验证者还能在足够大的样本上确认性能收益，或者在 PR 交付上线前对应用做模糊测试，查找回归。

Once the verify skill works, a [`/swarm`](../../skills/swarm/SKILL.md) can split a full pass by feature-map entry and aggregate the results. A swarm of verifiers also confirms a perf win over a big enough sample, or fuzzes the app for regressions before a PR ships.

把验证技能当作基础设施，而不是一次性的东西。把它提交进仓库，让团队里的每个人、每个 agent 都用同一种方式驱动应用。然后，[造杠杆](../../skills/principle-build-the-lever/SKILL.md)。当 agent 总是写一次性脚本去点击应用时，就要一个小的控制 CLI，让技能改为调用它。agent 消耗的 token 更少，每次运行也都变得可重复。agent 用得顺手的 CLI 有这些特点：

Treat the verification skill as infrastructure, not a one-off. Commit it, so every person and every agent on the team drives the app the same way. Then [build the lever](../../skills/principle-build-the-lever/SKILL.md). When agents keep writing throwaway scripts to click through the app, ask for a small control CLI that the skill calls instead. Agents spend fewer tokens, and every run becomes repeatable. A CLI that agents use well has these traits:

- 少量可组合的命令，每个都做实事，而不是一大堆薄命令。
  A few composable commands, each doing real work, rather than many thin ones.
- 任何有破坏性的操作都带 `--dry-run` 选项。
  A `--dry-run` option on anything destructive.
- 子命令逐步揭示功能，而不是一次全摆出来。
  Subcommands that reveal features gradually instead of all at once.
- 错误信息会说明该改做什么。
  Error messages that say what to do instead.
- 内容丰富的 `--help` 文本。
  Rich `--help` text.
- 机器可读的输出，比如 JSON。
  Machine-readable output, such as JSON.

趁手头在做，把开发环境的搭建也做成可重复的：种子数据、测试用户，以及一条每次都能以同样方式把环境拉起来的命令。

While you're there, make the dev setup repeatable too: seeded data, test users, and one command that brings the environment up the same way every time.

## 让验证技能保持诚实
## Keep the verification skill honest

应用会变，功能地图会过时。每天至少运行一次，最好放在定时自动化里，这样谁都不用惦记：

Apps change, and feature maps go out of date. Run this at least once a day, ideally from a scheduled automation so nobody has to remember:

```text
/maintain-verification-skill
```

[`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md) 会审计生成出来的技能：为每项功能并行跑一个只读的源码阅读者，然后再跑一轮实测，把地图上的每项功能都驱动一遍。结局有且只有三种。`clean` 表示覆盖完整，没有需要交付上线的改动。`changed` 表示一个只含已证实修正的 PR，且限定在验证技能自己的目录内。`blocked` 会点明阻塞原因。它从不修改产品代码。如果实测发现产品回归，它会上报回归，而不会用改文档的方式把它盖过去。

[`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md) audits the generated skill: one read-only source reader per feature in parallel, then one live pass that drives every mapped feature. It ends in exactly one of three outcomes. `clean` means full coverage and nothing to ship. `changed` means one PR of proven corrections, confined to the verification skill's own directory. `blocked` names the blocker. It never edits product code. If the live pass catches a product regression, it reports the regression instead of hiding it with a doc edit.

## 用形式化验证技能证明一条性质
## Prove a property with a formal verification skill

验证技能证明的是你实际驱动的那些路径。有些 bug 藏在没人驱动的路径上：两次重试发生重叠、锁在写入中途过期、状态变更乱序到达。测试很少能触及这些情况。对于这类 bug 代价高昂的代码，运行：

A verification skill proves the paths you drive. Some bugs live on paths nobody drives: two retries that overlap, a lock that expires mid-write, a state change that arrives out of order. Tests rarely reach those cases. For code where such a bug is costly, run:

```text
/create-formal-verification-skill
```

[`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 从代码里挑选目标：代码许下的某个承诺，一旦被破坏就会伤害用户，而测试又很少触及能破坏它的情形。它挑最强的目标，而不是最容易验证的目标。也可以点名一个领域或一个 bug，从那里开始：

[`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) picks the target from the code: a promise the code makes, where a break harms users and tests rarely reach the case that breaks it. It picks the strongest target, not the easiest to verify. Name an area or a bug to start there instead:

```text
/create-formal-verification-skill 作业租约和重试逻辑。同一个作业绝不能同时运行两次。
/create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.
```

问题决定工具。要问事件是否可能以糟糕的顺序发生，适合用模型检查器在一个小的设计模型上检验，无论用什么语言，TLA+ 都是这类问题的默认选择。要问代码是否对每个输入都表现正确，适合用在代码本身上运行的验证器。如果没有任何验证器支持你的语言，agent 会直说，并用生成的输入测试真实代码，而不是给这个函数手写一个模型。一条必须在任意规模下都成立的性质，可能需要证明。agent 会告诉你它选了哪个工具、为什么。

The question picks the tool. Whether events can happen in a bad order suits a model checker over a small model of the design, and TLA+ is the default for that in any language. Whether the code behaves for every input suits a verifier that runs on the code. If no verifier runs on your language, the agent says so and tests the real code with generated inputs, not a hand-written model of the function. A property that must hold at every size can need a proof. The agent tells you which tool it chose and why.

它验证一条性质，并展示这条性质在代码的某个破坏版本上确实会失败，因为你从未见它失败过的检查什么也证明不了。如果当前代码已经破坏了这条性质，你会得到反例，形式是用你代码里的术语表述的一小串步骤。性质保持原样陈述，所以发现仍然是发现。除非你要求，产品代码不会改动。

It verifies one property and shows that property failing on a broken variant of the code, because a check you've never seen fail proves nothing. When the current code already breaks the property, you get the counterexample as a short sequence of steps in your code's terms. The property stays as stated, so the finding stays a finding. Product code doesn't change unless you ask.

它会写一个项目本地的技能，告诉下一个 agent：某次改动是否触及已验证的代码、如何用一条命令运行检查、以及如何区分真正的 bug 与建模错误。交接之前，生成器会在一处故意破坏该性质的试验性改动上按这份技能走一遍，检查必须能抓到它。交接内容会说明验证了什么、用的是哪个工具、边界在哪、检查发现了什么，以及它不覆盖什么。一次通过覆盖的是模型或边界，而不是整个系统。

It writes a project-local skill that tells the next agent whether a change touches the verified code, how to run the check with one command, and how to tell a real bug from a modeling error. Before handing it over, the generator follows that skill once on a scratch change that breaks the property, and the check must catch it. The handoff says what was verified, with which tool and bounds, what the check found, and what it doesn't cover. A pass covers the model or the bound, not the whole system.

技能还会记录每项检查覆盖哪些代码，以及这项检查最后一次与代码吻合是在哪个提交。绕过技能的合并与重构，可能让检查继续在一份描述早已不存在的代码的说明上通过。遇到这种情况后，运行 [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md)。它会根据代码更新验证、重新运行、证明更新后的每项检查仍然能够失败，并告诉你每一次失败是验证本身的漂移，还是代码里的 bug。

The skill also records which code each check covers and the commit where the check last matched it. Merges and refactors that skip the skill can leave the check passing on a description of code that's gone. After them, run [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md). It updates the verification from the code, reruns it, shows that each updated check can still fail, and tells you whether each failure is drift in the verification or a bug in the code.

## 用状态图展示行为
## Show the behavior as a statechart

用模型术语写成的反例能说服你。而负责这项行为的 PM 或设计师，需要从他们的角度看到它。运行：

A counterexample in model terms convinces you. The PM or designer who owns the behavior needs to see it in their terms. Run:

```text
/statechart 用户离线编辑笔记时看到什么
/statechart what the user sees when they edit a note offline
```

[`/statechart`](../../skills/statechart/SKILL.md) 会从 TLA+ 模型生成一张 Mermaid 状态图，画出用户看到的东西，因此图和被检查的模型不会彼此脱节。读者的规则（“离线时永远不会看到 Synced”）成为不变式。图上会标出每个违反规则的状态，报告则用读者的语言给出到达它的最短路径。交接之前，agent 会在真实代码里复现每条 bug 路径，避免建模错误被当成 bug 送到读者面前。它还会把一份 Lean 4 证明编译成引理依赖流程图和证明树，标出未证明的空缺、失败的步骤、原生代码和自定义公理。

[`/statechart`](../../skills/statechart/SKILL.md) draws a Mermaid statechart of what the user sees, generated from a TLA+ model, so the picture and the checked model can't drift apart. The reader's rules ("you never see Synced while you're offline") become invariants. The chart marks each state that breaks a rule, and the report gives the shortest path to it in the reader's words. Before the hand-off, the agent reproduces each bug path in the real code, so a modeling error doesn't reach the reader as a bug. It also compiles a Lean 4 proof into a lemma dependency flowchart and proof tree, flagging unproven gaps, failing steps, native code, and custom axioms.

## 发起 PR
## Open the PR

```text
/poteto-mode 发起 pr。提交要小、有序，描述里附上证据。
/poteto-mode open the pr. small ordered commits, evidence in the description.
```

[发起 PR 剧本](../../skills/poteto-mode/playbooks/opening-a-pr.md) 在 worktree（工作树）里操作，把工作变基成一个个小而可合入的提交，清理 diff，写一份一分钟就能读完的任务简报作为 PR 正文，并以 ready 状态发起 PR。堆叠的后续 PR 胜过一条不断膨胀的分支。

The [Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) works from a worktree, rebases the work into small landable commits, cleans the diff, writes a one-minute briefing as the body, and opens the PR ready. Stacked follow-ups beat a growing branch.

## 用看护（Babysit）把 PR 推进到可合并
## Drive the PR to merge-ready with Babysit

PR 一发起，就开始积攒各种阻塞。检查失败、评审者提意见、主干在前进。把这些杂事交给[看护剧本](../../skills/poteto-mode/playbooks/babysit.md)：

An open PR starts collecting blockers immediately. Checks fail, reviewers comment, trunk moves. Hand that churn to the [Babysit playbook](../../skills/poteto-mode/playbooks/babysit.md):

```text
/poteto-mode 看护这个 pr。让它全绿。
/poteto-mode babysit this pr. get it green.
```

看护会盯着 PR——在 GitHub 上用随附的 watcher，Origin CLI 可用时用 Origin CLI——并按顺序处理阻塞：先是冲突，再是评审讨论串，最后是 CI。它从不 rebase，也不 force-push。遇到冲突或基线过期，它会连同需要 rebase 的分支一起交还给你。对评论的分诊抱着怀疑态度，因为真问题和噪音会被人和机器人放进同一张列表。真正的发现会得到修复，噪音则被驳回，并把反驳证据贴在对应讨论串上。如果你只想要状态，就把要求问小一点，看护会直接回答，不会启动循环：

Babysit watches the PR, with a bundled watcher on GitHub or the Origin CLI when it's available, and takes blockers in order: conflicts, then review threads, then CI. It never rebases or force-pushes. A conflict or a stale base comes back to you with the branch that needs the rebase. The comment triage is skeptical, because humans and bots file real catches and noise in the same list. A real finding gets a fix, and noise gets dismissed with the disproof posted on the thread. When all you want is status, ask smaller and Babysit answers without starting the loop:

```text
/poteto-mode 看看 pr 123 的情况。还有什么没处理完的？
/poteto-mode check on pr 123. anything outstanding?
```

看护停在“可合并”这一步。即使一切全绿，它也从不合并，因为合并是另一个决定。

Babysit stops at merge-ready. It never merges, even with everything green, because merging is a different decision.

## 用交付上线（Shipping）合入 PR 栈
## Land the stack with Shipping

全绿不等于安全。准备好合入时，就直接说：

Green is not the same as safe. When you're ready to land, say so:

```text
/poteto-mode 合入这个 PR 栈。
/poteto-mode land the stack.
```

[交付上线剧本](../../skills/poteto-mode/playbooks/shipping.md) 在启用任何自动合并之前，会先逐个独立验证每个 PR。每个 PR 由一名全新的 agent 实地证明其行为，而评判某次改动的 agent 永远不是写它的那个。然后，交付上线只从最底端开始合入连续通过验证的那一段，一次一个 PR，默认走 GitHub，Origin CLI 可用时走 Origin，并报告第一个打断链条的 PR。一个已验证的 PR 如果坐在未验证的 PR 上面，就得等着，因为合并它会把下面的缺口一起带进来。

The [Shipping playbook](../../skills/poteto-mode/playbooks/shipping.md) verifies each PR independently before it arms anything. One fresh agent per PR proves the behavior live, and the agent that judges a change is never the one that wrote it. Then Shipping lands only the contiguous verified run from the bottom, one PR at a time through GitHub by default or Origin when its CLI is available, and reports the first PR that breaks the chain. A verified PR sitting above an unverified one waits, because merging it would pull the gap in underneath.

下一节：[睡觉时也能推进工作](./07-overnight.md)。

Next: [Run work while you sleep](./07-overnight.md).
