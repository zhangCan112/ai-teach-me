# 把它变成你自己的
# Make it yours

poteto-mode 是一个人的风格。它底下的剧本、路由和模型角色，换成你的风格照样好用。本页涵盖：生成个人模式、从一次会话中提炼教训、修好仓库让 agent 不再重犯同样的错误、精简面向 agent 的文字、编写一个聚焦的技能，以及在你信任某项技能改动之前先把它测一遍。

poteto-mode is one person's style. The playbooks, routing, and model roles underneath it work just as well with yours. This page covers generating a personal mode, capturing lessons from a session, fixing the repo so agents stop repeating mistakes, pruning agent-facing prose, authoring a focused skill, and testing a skill change before you trust it.

起步要比你以为的更小。第一天不需要很多技能，甚至不需要整个插件。正常写提示词，观察 agent 在哪里失败，同一个失败出现两次时，再补一个技能或一道检查。

Start smaller than you think. You don't need many skills on day one, or even this whole plugin. Prompt plainly, watch where agents fail, and add a skill or a check when the same failure shows up twice.

## 用 `/automate-me` 生成你自己的模式
## Generate your own mode with `/automate-me`

```text
/automate-me
```

你不需要描述自己的风格，因为 [`/automate-me`](../../skills/automate-me/SKILL.md) 会从你的历史记录里把它读出来。它会挖掘当前工作区里你近期的转录本，找出在回复方式、任务委派、验证、代码、文字表达和流程上的重复偏好，然后问你哪些模式才是真正的你。它通过 Cursor 内置的 `create-skill` 流程起草 `.cursor/skills/<your-name>-mode/SKILL.md`，让草稿过一遍 [`/unslop`](../../skills/unslop/SKILL.md)，再从 worktree 发起一个 PR，让你像审阅其他改动一样审阅它。

You don't describe your style, because [`/automate-me`](../../skills/automate-me/SKILL.md) reads it out of your history. It mines your recent transcripts in the active workspace for repeated preferences, in how you like replies, delegation, verification, code, prose, and process, then asks you which patterns are really you. It drafts `.cursor/skills/<your-name>-mode/SKILL.md` through Cursor's built-in `create-skill` flow, runs the draft through [`/unslop`](../../skills/unslop/SKILL.md), and opens a PR from a worktree so you review it like any other change.

习惯变了就再跑一次：

Run it again whenever your habits drift:

```text
/automate-me 用上次编辑以来的所有内容更新我的模式技能
/automate-me update my mode skill with everything since its last edit
```

更新模式只挖掘该技能上次改动以来的历史。它保留你尚未否定的规则，修订有新证据支持的规则，并且只为新的模式增加章节。

Update mode mines only the history since the skill last changed. It keeps rules you haven't contradicted, revises the ones with new evidence, and adds sections only for new patterns.

## 用 `/reflect` 提炼一次会话的教训
## Capture a session's lessons with `/reflect`

刚做完一次让你长了教训的任务，就运行：

Right after a task that taught you something, run:

```text
/reflect 这次花了太长时间。把学到的东西记下来，下次别再重蹈覆辙。
/reflect that took way too long. capture what we learned so the next run doesn't repeat it.
```

[`/reflect`](../../skills/reflect/SKILL.md) 会读取转录本，只保留会改变未来 agent 工作的教训，并把提议归入 `Accepted`、`Rejected` 和 `Backlog` 三类。任何技能改动都要等你批准。只有会改变未来某个决定的提议才值得批准。一次古怪的会话只是轶事，不是规则。

[`/reflect`](../../skills/reflect/SKILL.md) reads the transcript, keeps only lessons that would change a future agent's work, and sorts the proposals into `Accepted`, `Rejected`, and `Backlog`. It waits for your approval before any skill changes. Approve a proposal only if it would change a future decision. One weird session is an anecdote, not a rule.

## 用 `/correct` 修好环境
## Fix the environment with `/correct`

当你一次又一次纠正 agent 的同一个错误时，修复应该落在仓库里，而不是你下一条提示词里。按约束的牢固程度给选项排序：

When you correct agents for the same mistake again and again, the fix belongs in the repo, not in your next prompt. Rank the options by how well they hold:

1. 用架构或更好的数据结构，让这个错误根本不可能发生。
   Make the mistake impossible with architecture or a better data structure.
2. 用类型挡住它，或者用一道 lint 或 CI 检查挡住它，检查的报错里直接点明该怎么改。
   Block it with types, or with a lint or CI check whose error names the fix.
3. 用测试抓住它。
   Catch it with a test.
4. 把它写成文档或 agent 规则。agent 跳过一条规则时什么也不会失败，所以这一条排最后。
   Write it down as a doc or agent rule. Nothing fails when an agent skips a rule, so this comes last.

人工评审不在这张单子上。需要评审者在每个 PR 上抓出同一个错误，正是这套做法要解决的问题。[`/correct`](../../skills/correct/SKILL.md) 负责动手：

Human review isn't on the list. A reviewer who must catch the same mistake on every PR is the problem this fixes. [`/correct`](../../skills/correct/SKILL.md) does the work:

```text
/correct agent 总是直接调用数据库客户端，而不走仓库层
/correct agents keep calling the database client directly instead of going through the repository layer
```

它会读取近期的提交、回滚、评审意见，以及解释变通做法的注释，然后把错误归类。同一类错误出现两次才算数。它按出现频率从高到低修复各类错误，每类一个提交，选能起作用的最高层级，并证明每项新检查都会在一段真实发生过的错误上失败。它还会在 agent 指令文件里维护一张表，把每条规则和实际约束它的东西配成对，这样没有东西约束的规则就会以重复项的形式暴露出来。回复会列出每个错误类别、对应的证据、选定的层级，以及为什么更高的层级行不通。

It reads recent commits, reverts, review comments, and comments that explain workarounds, then groups the mistakes into classes. A class counts once it has happened twice. It fixes the most frequent classes one commit each, at the highest level that works, and proves each new check fails on a real past mistake. It also keeps a table in the agent instruction file that pairs each rule with what enforces it, so a rule that nothing enforces shows up as a repeat. The reply lists each class with its evidence, the level chosen, and why a higher level didn't work.

不带参数运行，它会自己从历史记录里找出这些错误类别。`/reflect` 和 `/correct` 分工不同。`/reflect` 从一次会话中改进技能。`/correct` 改动仓库，让某一类错误无法卷土重来。如果修复方式是一条新的边界，就把它和 `/architect` 搭配使用。[并行推进多个项目](./07-overnight.md#run-many-projects-in-parallel)里有一条提示词，能在整个仓库范围内同时做到这两件事。

Run it with no argument and it finds the classes from history on its own. `/reflect` and `/correct` split the work. `/reflect` improves skills from one session. `/correct` changes the repo so a mistake class can't come back. Pair it with `/architect` when the fix is a new boundary. [Run many projects in parallel](./07-overnight.md#run-many-projects-in-parallel) has a prompt that does both across a whole repo.

## 用 `/no-prose` 精简面向 agent 的文字
## Prune agent-facing prose with `/no-prose`

```text
/no-prose
```

[`/no-prose`](../../skills/no-prose/SKILL.md) 会审计范围内非结构化的、面向 agent 的 Markdown（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**` 以及架构文档），把可以机械执行的断言编码成代码、类型、lint 或测试，并删除代码或现有检查已经在强制执行的断言。如果还有文字留下来，它会按[评测剧本](../../skills/poteto-mode/playbooks/eval.md)跑一次 3-arm（三臂）盲评消融，删掉任何未达到预登记删减门槛的文本。

[`/no-prose`](../../skills/no-prose/SKILL.md) audits unstructured agent-facing markdown in scope (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, `.cursor/skills/**`, and architecture docs), encodes mechanically enforceable claims as code, types, lints, or tests, and deletes claims that code or existing checks already enforce. If prose survives, it runs a 3-arm blinded ablation following the [Eval playbook](../../skills/poteto-mode/playbooks/eval.md) and deletes any text that misses the pre-registered prune bar.

`/correct` 和 `/no-prose` 分工不同。`/correct` 从反复出现的 agent 错误出发，把修复编码下来。`/no-prose` 自顶向下审计现有的文档、规则和技能，删除没通过盲评消融的文字。

`/correct` and `/no-prose` split the work. `/correct` starts from recurring agent mistakes and encodes fixes. `/no-prose` audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.

## 编写一个聚焦的技能
## Author a focused skill

当你已经清楚想沉淀下来的工作流：

When you already know the workflow you want to capture:

```text
/poteto-mode 为这个仓库写一个验证数据库迁移的技能
/poteto-mode write a skill for verifying database migrations in this repo
```

编写技能对应[编写或修改技能的剧本](../../skills/poteto-mode/playbooks/authoring-a-skill.md)：它经由 Cursor 内置的 `create-skill` 走流程，校验 frontmatter 和链接，再通过发起 PR 剧本把结果交付上线。面向 agent 的文字标准比面向人的文字更高，因为一句帮不上忙的话，会变成未来某个 agent 照着执行的指令。让剧本来守住这个标准，不要徒手写一份 `SKILL.md`。

Writing a skill matches the [Authoring or modifying a skill playbook](../../skills/poteto-mode/playbooks/authoring-a-skill.md), which routes through Cursor's built-in `create-skill`, validates the frontmatter and links, and ships the result through the Opening a PR playbook. Agent-facing prose has a higher bar than human prose, because an unhelpful sentence becomes an instruction some future agent follows. Let the playbook hold that bar rather than writing a `SKILL.md` freehand.

有两种特殊情况各有自己的生成器。必须驱动你的应用并证明其行为的技能是验证技能，所以改用 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 和 [`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md)。用模型检查器、证明或其他验证器检查代码某项性质的技能是形式化验证技能，所以改用 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 和 [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md)。[验证与交付上线](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill)同时涵盖这两类。

Two special cases have their own generators. A skill that must drive your app and prove behavior is a verification skill, so use [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) and [`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md) instead. A skill that checks a property of your code with a model checker, a proof, or another verifier is a formal verification skill, so use [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) and [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md). [Verify and ship](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) covers both kinds.

## 用 `/technical-writing` 按标准写文档
## Write docs to a standard with `/technical-writing`

技能不是你唯一要交付的文字。对于文档、RFC、readme、PR 描述和提交信息：

Skills aren't the only prose you ship. For docs, RFCs, readmes, PR descriptions, and commit messages:

```text
/technical-writing 审阅 readme 的改动
/technical-writing review the readme changes
```

[`/technical-writing`](../../skills/technical-writing/SKILL.md) 应用一套分层标准。它的目标是写出让疲惫的工程师第一遍就能读懂的文字。它先确定文档的模式（教程、操作指南、参考或解释），然后逐句打磨：谁做什么、一句只讲一个意思、不留两种读法。用它审阅你或 agent 刚写好的东西，或者在要文档时就一开始点名用它。

[`/technical-writing`](../../skills/technical-writing/SKILL.md) applies a layered standard. Its goal is prose that a tired engineer understands on the first read. It picks the document's mode first (tutorial, how-to, reference, or explanation), then works sentence by sentence: who does what, one thought per sentence, nothing readable two ways. Use it to review what you or an agent just wrote, or name it up front when you ask for a doc.

## 盲测技能的改动
## Test a skill change blind

一次技能改动会影响之后的每一次会话，所以要像对待实验一样去测试它。采用别人的技能也是如此。在保留它之前，先确认它能让 agent 在你的工作上表现更好。

A skill edit affects every future session, so test it like the experiment it is. The same goes for adopting someone else's skill. Check that it makes the agent better on your work before you keep it.

```text
/poteto-mode 对这次技能改动跑一遍评测剧本。两个变体做同一个任务，候选方案保持盲测。
/poteto-mode run the eval playbook on this skill change. same task for both variants, candidates stay blind.
```

当某项技能总是做不到位，而你又清楚它应该做什么时，把修改和测试放在一个任务里：

When a skill keeps missing and you know what it should do, change and test it in one task:

```text
/poteto-mode 更新 review 技能，让它标出缺失的迁移，并评测这次改动。
/poteto-mode update the review skill so it flags missing migrations, and eval the change.
```

一开始就要评测，能让这次修改保持诚实。根据一次糟糕会话写出的修复，容易过拟合那一次会话；改动多了，技能就会慢慢漂移。评测会在漂移交付上线之前把它抓住。

Asking for the eval up front keeps the edit honest. A fix written from one bad session tends to overfit that session, and over many edits the skill drifts. The eval catches the drift before it ships.

[评测剧本](../../skills/poteto-mode/playbooks/eval.md) 围绕一种失效模式构建，那就是观察者效应。知道自己在被评测的 agent，行为会不一样。所以候选 agent 会在清理过的目录里拿到一个看起来自然的任务，永远看不到“eval”或“candidate”这两个词，也永远不知道彼此的存在。由一名裁判在中性标签下给所有产出打分；链式追踪的得分则取决于每个候选方案实际读过哪些文件，而不是它自己声称读过什么。

The [Eval playbook](../../skills/poteto-mode/playbooks/eval.md) is built around one failure mode, the observer effect. An agent that knows it's being evaluated behaves differently. So candidate agents get an organic-looking task in sanitized directories, never the words "eval" or "candidate", and never each other's existence. One judge scores all outputs under neutral labels, and chain-following gets graded from which files each candidate actually read, not from what it claims.

接受结论之前，亲自把每份产出读一遍。如果你不同意裁判的打分，先怀疑评分标准，再怀疑自己的判断。

Read every output yourself before accepting the verdict. If you disagree with the judge, suspect the rubric before you suspect your judgment.

## 用 `/make-bot-ui` 搭建机器人 UI
## Build a bot UI with `/make-bot-ui`

有一个针对性技能是给 Grok Bot 用户用的。[`/make-bot-ui`](../../skills/make-bot-ui/SKILL.md) 会搭建一个小页面，页面上的按钮通过 webhook routine 唤醒机器人。比如，你可以滑动浏览一个待审队列，每滑动一次就让机器人处理那一项。你机器上的一个服务器保存着 webhook 的发送方密钥，所以密钥永远不会到达浏览器或聊天窗口。这个技能还涵盖如何通过 Tailscale 把页面暴露出去。

One situational skill is for Grok Bot users. [`/make-bot-ui`](../../skills/make-bot-ui/SKILL.md) builds a small page whose buttons wake a bot over a webhook routine. For example, you could swipe through a review queue and have each swipe ask the bot to act on that item. A server on your machine holds the webhook's sender key, so the key never reaches the browser or the chat. The skill also covers exposing the page on Tailscale.

**坑：** 不要因为技能中途表现失常就在任务进行中改它。把它放到单独的 PR 里修，让手头的任务继续推进。一次技能改动如果和功能开发缠在一起交付上线，评审时看不见，也无法评测。

**Pitfall:** don't edit a skill mid-task because it's misbehaving. Fix it in its own PR and keep the task moving. A skill edit that ships tangled into feature work is invisible to review and impossible to evaluate.

下一节：[配方与常见坑](./10-recipes-and-pitfalls.md)。

Next: [Recipes and pitfalls](./10-recipes-and-pitfalls.md).
