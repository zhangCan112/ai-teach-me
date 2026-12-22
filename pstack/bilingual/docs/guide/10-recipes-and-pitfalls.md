# 配方与陷阱
# Recipes and pitfalls

值得直接照抄的提示词，以及每个人都会犯一次的错误。把路径和完成条件换成你自己的。这些配方故意写得很随意：实际敲出来就是这样，而技能能很好地读懂意图。

Prompts worth copying, then the mistakes everyone makes once. Swap in your own paths and finish conditions. The recipes are deliberately informal. That's how they get typed in practice, and the skills read intent fine.

![她尝着一道做好的菜，机器人们正照着食谱盒做饭，操作台上方钉着的卡片写着 /how、/tdd 和 /loop。<br>She tastes a finished dish while robots cook from a recipe box, with pinned cards reading /how, /tdd, and /loop above the counter.](./images/recipes.jpg)

## 理解一个陌生的子系统
## Understand an unfamiliar subsystem

```text
先用 /how 理解这套初始化是怎么工作的。再用 /why 弄清它最近为什么坏了。
use /how first to understand how this initialization works. then use /why to figure out why it broke recently.
```

先看机制，再看历史。每个技能的报告都会告诉你它搜索了哪些来源，所以你知道答案依据的是什么。

Mechanics first, history second. Each skill's report tells you which sources it searched, so you know what the answer is grounded in.

## 动代码之前，先复述一份嘈杂的报告
## Restate a noisy report before touching code

```text
/poteto-mode 读一下这个讨论串。用你自己的话、用平实的英语复述底层问题。先不要改任何代码。
/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.
```

理解偏差会在复述里暴露出来，这时候纠正只花一条消息。在 agent 说出它自己的判断之前，先藏好你自己的理论。`/in-your-own-words` 只要求复述，不走任何剧本。

A misreading shows up in the restatement, where it costs one message to correct. Keep your own theory to yourself until the agent has stated its own. `/in-your-own-words` asks for the restatement alone, with no playbook.

## 发送之前先把提示打磨锋利
## Sharpen a prompt before you send it

```text
/sharpen 写一份新计费服务的上手文档。
/sharpen write the onboarding doc for the new billing service.
```

agent 会指出专家会做、但你没要求的事：他们会从什么原始材料入手、用什么方法和工具，以及怎样从外部检验结果是否正确。它把改写后的提示交还给你，要求的就是这些，但它并不执行任务。觉得读起来对了，就把改写后的提示发出去。

The agent names what an expert would do that you didn't ask for, the raw material they'd start from, their methods and tools, and an outside check that the result is right. It hands back your prompt rewritten to ask for that and doesn't do the task. Send the rewrite when it reads right.

## 先做原型，再做选择
## Prototype before you pick

```text
/poteto-mode 为设置页布局做几个选项的原型。把它们放进一个切换器里，把每个选项的截图发给我。
/poteto-mode prototype a few options for the settings layout. put them behind a switcher and send me screenshots of each.
```

你是从能跑起来的东西里挑，而不是从文字描述里挑。agent 会在过程中自己回答关于布局和时机的问题。

You pick from things that run, not from descriptions. The agent answers its own layout and timing questions along the way.

## 把定稿的设计变成计划
## Turn a settled design into a plan

```text
/poteto-mode 把这份设计变成计划。切成小而可验证的 PR，每个都带自己的证明。
/poteto-mode turn this design into a plan. small verifiable PRs, each with its own proof.
```

设计定下来之后再开口。计划就是交付物，它会写明将由哪个剧本执行。

Ask only after the design settles. The plan is the deliverable, and it names the playbook that will execute it.

## 为设计听取第二意见
## Get a second opinion on a design

```text
请 /arena 针对这个讨论串和我们的方案给出第二意见
ask /arena for a second opinion on this thread and our approach
```

你当前的设计会成为多个候选方案之一，综合结论会告诉你评审团是找到了更好的方案，还是确认了你已有的方案。与一个难以回退的设计相比，这点成本微不足道。

Your current design becomes one candidate among several, and the synthesis tells you whether the panel found something better or confirmed what you had. It costs little next to a design that is expensive to reverse.

## 并行检查相互独立的切片
## Check independent slices in parallel

```text
/swarm 对照各自的 check.sh 检查 packages/ 下的每一个包。每个包一个 worker。出一份报告。
/swarm check every package under packages/ against its check.sh. one worker per package. one report.
```

每个 worker 负责一个包。父级等所有切片完成后，返回一份 `PASS`、`ISSUES` 或 `BLOCKED` 报告，而不是把 worker 的原始输出直接倒出来。

Each worker owns one package. The parent waits for every slice and returns one `PASS`, `ISSUES`, or `BLOCKED` report instead of raw worker dumps.

## 带着怀疑审查一个分支
## Review a branch skeptically

```text
/interrogate 审查整个分支，但要带着怀疑。先不要改任何东西。除非是真正的缺陷或行为回归，否则不要吹毛求疵。
/interrogate the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's an actual bug or regression in behavior.
```

这些限定词不是摆设。“先不要改任何东西”让它保持只读，不吹毛求疵的规则则预先过滤掉噪音，让经过验证的发现值得你花时间。

The qualifiers do real work. "don't change anything yet" keeps it read-only, and the nitpick rule pre-filters the noise so the verified findings are worth your time.

## 通过一个失败的测试来修缺陷
## Fix a bug through a failing test

```text
/poteto-mode 先复现重复写入。如果有便宜的测试路径，就用 /tdd 写测试。然后修复并重新运行。
/poteto-mode repro the duplicate write first. if there's a cheap test path, /tdd it. then fix and rerun.
```

“如果有便宜的测试路径”这句话很关键。硬用脆弱的 mock 凑出一个测试，能证明的东西还不如跑一遍真实命令，剧本有权如实这么说。

"if there's a cheap test path" matters. Forcing a test through brittle mocks proves less than running the real command, and the playbook is allowed to say so.

## 复现并修复一份报告，并附上证明
## Repro and fix a report with proof

```text
/poteto-mode 用 /verify-<app> 复现这个问题。如果它在 main 上能复现，就修复它，并给我看一段视频作为证明。
/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.
```

“如果它在 main 上能复现”让这次运行在缺陷已经消失时能提前停下。视频让你在读 diff 之前就能检查修复。

"if it repros on main" lets the run stop early when the bug is already gone. The video lets you check the fix before you read the diff.

## 证明一条测试很少触及的性质
## Prove a property tests rarely reach

```text
/create-formal-verification-skill 重试队列。一条消息绝不能投递两次。
/create-formal-verification-skill the retry queue. a message must never be delivered twice.
```

你会得到：在明确范围内对所有情况都检查过的一条性质；如果现有代码已经违反它，还会得到一个用你代码中的概念表述的反例；以及一个项目技能，下一个 agent 对那段代码做任何改动时都会运行它。

You get one property checked in every case within a stated scope, a counterexample in your code's terms if the code already breaks it, and a project skill the next agent runs on any change to that code.

## 发布一个数字之前先审查它
## Vet a number before you post it

```text
/benchmark-checklist 在这个 40% 提速写进 pr 描述之前先审查一下
/benchmark-checklist vet this 40% speedup before it goes in the pr description
```

你会得到“变快了”“变慢了”“没有可测量的差异”或“结论不明”之一，并附上运行次数、范围以及限制这个数字的因素。

You get faster, slower, no measurable difference, or inconclusive, with the run count, the range, and what limits the number.

## 别再反复纠正同一个错误
## Stop correcting the same mistake

```text
/correct agent 总是新增配置开关，却不把它们注册进 schema
/correct agents keep adding new config flags without registering them in the schema
```

修复会以架构、类型、lint 规则或测试的形式落进仓库，让下一个 agent 无法再犯这个错误。

The fix lands in the repo as architecture, a type, a lint, or a test, so the next agent can't make the mistake.

## 只问怎么做，不启动工作
## Ask how without starting the work

```text
/poteto-help 怎样才能让 poteto-mode 在每一轮都保持生效？
/poteto-help how do i get poteto-mode to stay on every turn?
```

你会得到答案、一条可以发送的提示，以及指向来源的链接。在你发出那条提示之前，什么都不会运行。

You get an answer, a prompt to send, and a link to the source. Nothing runs until you send that prompt.

## 不在场时也让运行保持诚实
## Keep a run honest while you're away

```text
我要睡了，继续自主推进，直到每个 fixture 都通过。不要停。保留一份我早上可以审计的决策日志。
im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.
```

完整契约在[过夜那一页](./07-overnight.md)。只要任务和完成条件已经在对话里，这种简写形式就管用。

The full contract is on the [overnight page](./07-overnight.md). The short form works once the task and finish condition are already in the conversation.

## 把跑偏的运行拉回正轨
## Redirect a drifting run

引导用的提示只需要一行：

Steering prompts are one line:

```text
我说了目标是复现。我还没要你修复。
i said the goal is to repro. i did not ask for a fix yet.
```

```text
用上“证明它真的能用”原则。给我看真实输出，不是构建日志。
apply prove it works. show me the real output, not the build log.
```

```text
/unslop 把那段处理一下，不要用 emdash
/unslop that, no emdashes
```

你很少需要更多词。你需要的是正确的名字，而[原则那一页](./08-principles.md)就是词汇表。

You rarely need more words. You need the right name, and [the principles page](./08-principles.md) is the vocabulary.

## 用平实的话得到回复
## Get the reply in plain words

```text
/bro
```

这就是全部提示。[`/bro`](../../skills/bro/SKILL.md) 会把上一条消息像一个人跟另一个人说话那样复述一遍，不用术语，更短。当一条回复技术上很详尽、你却仍然不知道它在说什么时，就用它。

That's the whole prompt. [`/bro`](../../skills/bro/SKILL.md) restates the last message like one human talking to another, no jargon, shorter. Use it when a reply is technically thorough and you still don't know what it said.

## 补看你离开后仍在跑的对话
## Catch up on a chat you left running

```text
/ketchup
```

[`/ketchup`](../../skills/ketchup/SKILL.md) 用平实的话告诉你自你上一条消息以来发生了什么变化，然后列出每一个等你拍板的决定，附上它的建议、证据和风险。它在汇报期间不做任何改动。

[`/ketchup`](../../skills/ketchup/SKILL.md) tells you in plain words what changed since your last message, then lists each call waiting on you with its pick, evidence, and risk. It changes nothing while it reports.

如果想改成看视频补进度，就运行 [`/ketchup-video`](../../skills/ketchup-video/SKILL.md)。它用一段带字幕的幻灯片短视频展示发生了什么，并在视频下方以文字列出等你拍板的决定。

To watch the catch-up instead, run [`/ketchup-video`](../../skills/ketchup-video/SKILL.md). It shows what happened in a short subtitled video of slides, and lists the calls waiting on you as text under it.

## 陷阱清单
## The pitfalls

- **在提示里逐个点名技能。** “先用 /architect 再用 /arena 再用 /interrogate”会打乱剧本已经排好的步骤顺序。说清目标和约束。只有为了覆盖默认行为时，才点名某个技能。
  **Enumerating skills in the prompt.** "use /architect then /arena then /interrogate" reorders steps the playbook already sequences. State the goal and constraints. Name a skill only to override a default.
- **含糊的完成条件。** “把它做好一点”没给 `/loop` 任何可检查的东西。给出一个能判定通过或失败的命令或产物。
  **A vague finish condition.** "make it better" gives `/loop` nothing to check. Give a command or artifact that can pass or fail.
- **一上来就抛出你对原因的理论。** 你指向哪里，agent 就搜哪里。先让它复述问题，再分享你的直觉。
  **Leading with your theory of the cause.** The agent searches wherever you pointed. Ask it to restate the problem first, then share your hunch.
- **接受第一个设计。** 一次尝试就会锁定模型想到的第一个形态。要求做原型或用 `/architect`，再根据证据来选。
  **Taking the first design.** One attempt locks in the first shape the model thought of. Ask for prototypes or `/architect` and pick from evidence.
- **打磨一份抽象的计划。** 对一份背后没有代码的计划做对抗性审查，只会凭空造出永远不会发生的风险。用原型敲定悬而未决的问题，然后再审查实际做出来的东西。
  **Polishing an abstract plan.** Adversarial review of a plan with no code behind it invents risks that will never happen. Settle the open questions with prototypes, then review what got built.
- **在同一个 worktree 里并行跑多个 agent。** 它们会互相覆盖，而且没人分得清哪个 agent 改了什么。把它们作为云端 agent 运行，或者说“每次尝试用自己的 worktree”。
  **Parallel agents in one worktree.** They overwrite each other, and nobody can tell which agent changed what. Run them as cloud agents, or say "own worktree per attempt".
- **还没信任循环就开始循环。** 一个无法验证自身工作的循环，只会更快地制造未经检验的工作。先让验证技能运转起来。
  **Looping before you trust the loop.** A loop that can't verify its own work only makes unchecked work faster. Get the verification skill working first.
- **相信一个没审查过的数字。** 热缓存或跳过某条代码路径都可能伪造出提速。在这个数字出现在任何地方之前，先跑 `/benchmark-checklist`。
  **Trusting an unvetted number.** A warm cache or a skipped code path can fake a speedup. Run `/benchmark-checklist` before the number goes anywhere.
- **手动纠正同一个错误。** 在对话里纠正只对一次运行有用。`/correct` 修的是仓库，让之后的运行不再重犯。
  **Correcting the same mistake by hand.** A correction in chat helps one run. `/correct` fixes the repo so no later run repeats it.
- **拿 `/arena` 来做覆盖。** `/arena` 重复执行同一个设计或代码任务简报（brief），然后选一个基底并嫁接最好的部分。`/swarm` 切分切片或预声明的竞速分支，再汇总成一份报告。
  **Using `/arena` for coverage.** `/arena` repeats one design or code brief, then picks a base and grafts the best parts. `/swarm` partitions slices or declared race arms and aggregates one report.
- **每条审查意见都照单全收。** 机器人和人都会把真问题和噪音混在同一张清单里。`/interrogate` 只保留重跑能证实的发现，并列出丢弃了哪些以及原因，而你可以朝任一方向推翻它的取舍。
  **Accepting every review comment.** Bots and humans both file real catches and noise in one list. `/interrogate` keeps only the findings a rerun proves and lists what it dropped and why, and you can override either way.
- **把 `auto` 当成模型 slug。** `auto` 和 `inherit-parent` 的意思是“省略 model 字段，让子代理继承父对话的模型”。[安装配置](./01-setup.md)一节介绍了各个角色。
  **Treating `auto` as a model slug.** `auto` and `inherit-parent` mean "omit the model field so the subagent inherits the parent chat model." [Setup](./01-setup.md) covers the roles.
- **凭一次通过的构建就汇报成功。** 构建只能证明它能编译。要它给出真实的命令、流程、存储值或性能剖析，并且要求回复里带上证据。
  **Reporting success off a green build.** A build proves it compiles. Ask for the real command, flow, stored value, or profile, and expect the evidence in the reply.
- **随手手写 `SKILL.md`。** 把它交给[编写或修改技能剧本](../../skills/poteto-mode/playbooks/authoring-a-skill.md)处理，让校验和审查都走一遍。
  **Writing a `SKILL.md` freehand.** Route it through the [Authoring or modifying a skill playbook](../../skills/poteto-mode/playbooks/authoring-a-skill.md) so validation and review happen.

指南到此结束。如果你是跳着读的，回到[安装配置](./01-setup.md)，跑一个真实任务。习惯靠用出来，不靠读出来。

That's the guide. If you skipped ahead, go back to [setup](./01-setup.md) and run one real task. The habits stick from use, not from reading.

回到[指南目录](./README.md)。

Back to the [guide index](./README.md).
