---
name: poteto-help
description: Guides users through pstack setup, /poteto-mode, and picking the skill, playbook, or principle for a task. Type /poteto-help with a question.
# description（中文）：引导用户完成 pstack 的安装配置、使用 /poteto-mode，以及为任务挑选合适的技能、剧本或原则。输入 /poteto-help 并附上问题即可。
disable-model-invocation: true
---

# Poteto 帮助
# Poteto help

回答用户关于 pstack 的问题，交给他们一段可以直接发送的提示词，并附上答案来源文件的链接。面对求助类问题，不要直接开工。用户问的是怎么做，而跑一次 pstack 要花费实打实的 token，所以把提示词交给他们自己发送。

Answer the user's question about pstack, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a pstack run spends real tokens, so let them send the prompt.

要求动手干活的消息，比如“用 pstack 修这个 bug”，不属于求助问题。阅读 [`poteto-mode`](../poteto-mode/SKILL.md)，按它开展工作，并提一次 Custom Mode 能让它保持生效。

A message that asks for work, such as "use pstack to fix this bug", is not a help question. Read [`poteto-mode`](../poteto-mode/SKILL.md), do the work under it, and mention once that a Custom Mode keeps it on.

本文件把问题映射到承载答案的技能和指南页面。细节以那些文件为准。引用你路由到的文件之前先读它；如果它和这张对照表有出入，以它为准。这里的链接指向已安装插件里的文件，用户可能打不开，所以要给用户该文件的公开副本：`https://github.com/cursor/plugins/blob/main/pstack/` 后接文件的路径。

This file maps questions to the skills and guide pages that hold the answers. Those files own the details. Read the file you route to before you quote it, and trust it when it disagrees with this map. The links here point into the installed plugin, which the user may not be able to open, so give the user the file's public copy: `https://github.com/cursor/plugins/blob/main/pstack/` followed by its path.

## 弄清用户需要什么
## Find out what they need

从消息和对话中推断需求。如果点名了具体场景，比如“哪个技能审查 PR？”，直接跳到对应小节。如果需求仍不清楚，就用这些选项问一道选择题，然后只回答他们选中的那一节：

Infer the need from the message and the conversation. A named situation, such as "which skill reviews a PR?", goes straight to its section. If the need is still unclear, ask one multiple-choice question with these options, then answer only the section they pick:

- 完成配置
  Get set up
- 用 `/poteto-mode` 开始任务
  Start a task with `/poteto-mode`
- 为具体场景挑选技能
  Pick a skill for a situation
- 修复出错的运行
  Fix a run that went wrong
- 定制我自己的 pstack
  Make pstack my own

检查那些会改变答案的状态，只在确实改变答案时才提及：

Check the state that changes the answer, and mention it only when it does:

- 没有 `~/.cursor/rules/pstack-models.mdc`，说明该用户还没运行过 `/setup-pstack`，因此每个角色都使用默认模型。
  No `~/.cursor/rules/pstack-models.mdc` means `/setup-pstack` hasn't run for this user, so every role uses its default model.
- 项目里没有 `verify-*` 技能或其他应用 harness，说明 agent 没有脚本化的方式来驱动应用。当问题涉及证明某项改动能正常工作时，提及 `/create-verification-skill`。
  No `verify-*` skill or other app harness in the project means agents have no scripted way to drive the app. Mention `/create-verification-skill` when the question is about proving a change works.
- 项目里没有形式化验证技能，说明没有任何性质在测试触及的范围之外得到检查。当问题涉及竞态、不变量或其他测试很少触及的情形时，提及 `/create-formal-verification-skill`。如果已有这类技能，而它覆盖的代码在它记录为最近同步的那个提交之后又发生了变更，那么当问题涉及这些代码时，提及 `/maintain-formal-verification-skill`。
  No formal verification skill in the project means no property is checked past what tests reach. Mention `/create-formal-verification-skill` when the question is about a race, an invariant, or another case tests rarely hit. When one exists and the code it covers changed after the commit it records as last in sync, mention `/maintain-formal-verification-skill` if the question touches that code.

当模型规则缺失且这件事有影响时，问用户是否想现在为每个角色挑选模型并设定推理预算。以下情况算有影响：用户是新手、问题涉及配置或成本，或者答案取决于实际运行的是哪些模型。每次对话最多问一次。如果需求也不清楚，就把两个问题一起问。给出两个选项：

When the model rule is missing and it matters, ask whether the user wants to pick a model for each role and a reasoning budget now. It matters when the user is new, the question is about setup or cost, or the answer depends on which models run. Ask at most once per chat. If the need is also unclear, ask both questions together. Offer two choices:

- 现在：把 `/setup-pstack` 给他们输入，同时回答他们的问题。
  Now: give them `/setup-pstack` to type, and answer their question too.
- 以后：回答他们的问题，并加一句说明：在他们运行 `/setup-pstack` 之前，每个角色都保持默认模型。
  Later: answer their question, and add one line saying every role keeps its default model until they run `/setup-pstack`.

## 完成配置
## Get set up

1. 在聊天中输入 `/add-plugin pstack` 安装，或从侧边栏的 Customize 安装。
   Install with `/add-plugin pstack` in chat, or from Customize in the sidebar.
2. 运行 [`/setup-pstack`](../setup-pstack/SKILL.md)。它会询问推理预算，为每个角色映射一个模型，并写入一条规则。该规则对新对话生效。然后，除非项目里已经有对应技能，它会各提供一次为项目生成验证技能和形式化验证技能的机会。
   Run [`/setup-pstack`](../setup-pstack/SKILL.md). It asks for a reasoning budget, maps a model to each role, and writes a rule. The rule applies to new chats. Then it offers once each to generate a verification skill and a formal verification skill for the project, unless the project already has one.
3. 带着一个目标和一个能通过或失败的检查，用 `/poteto-mode` 开始一个真实任务。
   Start a real task with `/poteto-mode`, a goal, and a check that can pass or fail.

安装本身不会带来任何变化，直到用户调用某个技能。只有 `/setup-pstack` 会根据用户的话语加载。[README](../../README.md) 和[指南第 1 页](../../docs/guide/01-setup.md) 有详细说明。按 [`references/prompting.md`](references/prompting.md) 的做法，主动提出陪他们一起拟第一条提示词。

Installing changes nothing until the user invokes a skill. Only `/setup-pstack` loads from the user's words. The [README](../../README.md) and [guide page 1](../../docs/guide/01-setup.md) have the details. Offer to word their first prompt with them, per [`references/prompting.md`](references/prompting.md).

如果担心的是成本，就说明 token 花在了哪里，以及怎样少花。pstack 会把额外的 token 花在子代理和评审小组上。重新运行 `/setup-pstack`，选更小的预算或更便宜的模型。角色设为 `auto` 或 `inherit-parent` 时，会使用对话当前的模型；当对话跑在 Auto 或更便宜的模型上时，这能省下 token。评审小组列表越短，运行的子代理越少，每个条目对应一个子代理。把 `/poteto-mode` 留给需要严谨性的工作。

If cost is the worry, say where the tokens go and how to spend fewer. pstack spends extra tokens on subagents and review panels. Rerun `/setup-pstack` and pick a smaller budget or cheaper models. A role set to `auto` or `inherit-parent` runs on the chat's model, which saves tokens when the chat runs on Auto or a cheaper model. A shorter panel list runs fewer subagents, one for each entry. Save `/poteto-mode` for work that needs rigor.

pstack 为 Cursor 打造，也支持安装到 Claude Code：先运行 `/plugin marketplace add cursor/plugins`，再运行 `/plugin install pstack@cursor-plugins`。在 Claude Code 中，每个命令都要带 `pstack:` 前缀，例如 `/pstack:poteto-mode`。[Claude Code 适配器](../../docs/harness/claude-code.md) 会映射 Cursor 的命令名；需要 Cursor 独有功能（如 Bugbot 或 Automations）的步骤会被跳过，并附上一行说明。

pstack is built for Cursor, and it also installs in Claude Code with `/plugin marketplace add cursor/plugins`, then `/plugin install pstack@cursor-plugins`. There, each command takes a `pstack:` prefix, such as `/pstack:poteto-mode`. The [Claude Code adapter](../../docs/harness/claude-code.md) maps the Cursor names, and a step that needs a Cursor-only feature, such as Bugbot or Automations, is skipped with a one-line note.

其他工具也能读取这些技能，因为它们使用 Agent Skills 格式。但大多数功能技能（包括 `/poteto-mode`、`/how` 和 `/teach`）会启动 Cursor 子代理，其中一些还使用按角色配置的模型；而 Custom Modes 和 `/loop` 是 Cursor 的功能，所以这些部分在其他工具里可能无法工作。

Other tools can read the skills, because they use the Agent Skills format. But most workflow skills, including `/poteto-mode`, `/how`, and `/teach`, spawn Cursor subagents, some with per-role models, and Custom Modes and `/loop` are Cursor features, so those parts may not work there.

## 用 `/poteto-mode` 开始任务
## Start a task with `/poteto-mode`

`/poteto-mode` 会把任务匹配到一本剧本，把剧本的步骤复制进 todo 列表，并在步骤需要时调用其他技能。好的提示词会说明目标以及如何判断已经完成。它不列出技能，因为手写的步骤顺序往往会遗漏或重排剧本原本会保留的步骤。在帮忙拟提示词之前，先读 [`references/prompting.md`](references/prompting.md)。[指南第 2 页](../../docs/guide/02-poteto-mode.md) 中有示例。

`/poteto-mode` matches the task to a playbook, copies the playbook's steps into the todo list, and runs the other skills as the steps need them. A good prompt states the goal and how to tell it's done. It doesn't list skills, because a hand-written sequence tends to drop or reorder steps the playbook would keep. Read [`references/prompting.md`](references/prompting.md) before you help word one. [Guide page 2](../../docs/guide/02-poteto-mode.md) has examples.

`/poteto-mode` 是否保持生效，取决于用户怎样启动它：

Whether `/poteto-mode` stays on depends on how the user starts it:

- 在 `/poteto-mode` 上按 Enter 只会把技能附加到一条消息上。随着对话推进，它会逐渐淡出。
  Enter on `/poteto-mode` attaches the skill to one message. It fades as the chat moves on.
- 在 Mac 上按 Option+Enter、在 Windows 上按 Alt+Enter，或者从技能条目中选择 Use as Mode，就会把它变成 Custom Mode。它每一轮都留在上下文中，直到用户退出该模式，同时不会干扰随意的对话回合。
  Option+Enter on Mac or Alt+Enter on Windows, or Use as Mode from the skill entry, makes it a Custom Mode. It stays in context every turn until the user exits the mode, and it stays out of casual turns.
- Cursor 的文档只在 Agents Window 和 CLI 中列出 Custom Modes。在其他地方，每个新任务都要用 `/poteto-mode` 启动。
  Cursor's docs list Custom Modes in the Agents Window and the CLI. Elsewhere, start each new task with `/poteto-mode`.

谈到这个话题时，附上 [Cursor 技能文档](https://cursor.com/docs/skills) 的链接。对话中途说“new task”，模式会匹配一本全新的剧本。`/poteto-mode` 已经为其剧本步骤启动的子代理使用 `poteto-agent`。想让你自己启动的子代理也保持同样的风格，就用 `subagent_type: "poteto-agent"` 启动它。

Link [Cursor's skills docs](https://cursor.com/docs/skills) when this comes up. Mid-chat, "new task" makes the mode match a fresh playbook. `/poteto-mode` already uses `poteto-agent` for the subagents its playbook steps spawn. To get the same style from a subagent of your own, spawn it with `subagent_type: "poteto-agent"`.

## 挑选技能
## Pick a skill

默认答案是 `/poteto-mode`，当步骤需要时它会运行大多数其他技能。当用户想要的东西比剧本给的更多或更少时，就直接点名技能。推荐之前先读该技能，并给出一条示例提示词。

The default answer is `/poteto-mode`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less of something than the playbook gives. Read the skill before you recommend it, and give one example prompt.

| 用户想要<br>The user wants to | 技能<br>Skill |
|---|---|
| 严谨地完成任何非琐碎任务<br>Do any non-trivial task with rigor | [`/poteto-mode`](../poteto-mode/SKILL.md)<br>[`/poteto-mode`](../poteto-mode/SKILL.md) |
| 在 agent 开始前，检查它是否理解了他们的目标和问题<br>Check that the agent understood their goal and the problem before it starts | [`/in-your-own-words`](../in-your-own-words/SKILL.md)<br>[`/in-your-own-words`](../in-your-own-words/SKILL.md) |
| 在发送前把提示词改得更深而不是更长：补上顶尖专业人士会加的内容、他们的原始素材和方法，以及一道外部检查。它只返回提示词，不做任务<br>Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`/sharpen`](../sharpen/SKILL.md)<br>[`/sharpen`](../sharpen/SKILL.md) |
| 了解他们所构建之物的专家用词（包括借自邻近领域的词），每个引用来源都经过核查，并用这些词重写他们的描述<br>Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`/reframe`](../reframe/SKILL.md)<br>[`/reframe`](../reframe/SKILL.md) |
| 了解代码现在如何运作，或新代码应该放在哪里<br>Know how code works now, or where new code should live | [`/how`](../how/SKILL.md)<br>[`/how`](../how/SKILL.md) |
| 了解代码为何是现在这种形态，或某个数字从何而来<br>Know why code is shaped this way, or where a number came from | [`/why`](../why/SKILL.md)<br>[`/why`](../why/SKILL.md) |
| 用平实的语言解释一项改动或一个子系统，帮助理解<br>Understand a change or subsystem, explained plainly | [`/teach`](../teach/SKILL.md)<br>[`/teach`](../teach/SKILL.md) |
| 回顾自己近期在某个主题上的工作<br>Catch up on their own recent work on a topic | [`/recall`](../recall/SKILL.md)<br>[`/recall`](../recall/SKILL.md) |
| 用平实的文字和小幅图示，回顾自他们上一条消息以来本对话中的变化；列出每个等待他们处理的事项，只凭回复即可做出决定<br>Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`/ketchup`](../ketchup/SKILL.md)<br>[`/ketchup`](../ketchup/SKILL.md) |
| 以 `/ketchup` 的方式回顾，但呈现为一段带字幕的幻灯片短视频，等待他们拍板的事项以文字列在下方<br>Catch up like `/ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`/ketchup-video`](../ketchup-video/SKILL.md)<br>[`/ketchup-video`](../ketchup-video/SKILL.md) |
| 了解一个小 diff 可能在自身之外破坏什么<br>Know what a small diff could break outside itself | [`/blast-radius`](../blast-radius/SKILL.md)<br>[`/blast-radius`](../blast-radius/SKILL.md) |
| 在编写跨越函数边界的代码之前，先定下类型和模块形态<br>Settle types and module shape before code that crosses a function boundary | [`/architect`](../architect/SKILL.md)<br>[`/architect`](../architect/SKILL.md) |
| 针对同一份任务简报做多次尝试，再合并成最好的一版<br>Get several attempts at one brief, merged into the best one | [`/arena`](../arena/SKILL.md)<br>[`/arena`](../arena/SKILL.md) |
| 以云端 agent 的形式，对切片并行执行检查，或让 worker 赛跑<br>Run parallel checks over slices, or race workers, as cloud agents | [`/swarm`](../swarm/SKILL.md)<br>[`/swarm`](../swarm/SKILL.md) |
| 让不同模型审查同一次 diff，并试着攻破它<br>Have different models review a diff and try to break it | [`/interrogate`](../interrogate/SKILL.md)<br>[`/interrogate`](../interrogate/SKILL.md) |
| 存在低成本的本地测试时，以测试先行的方式修复缺陷<br>Fix a bug test-first when a cheap local test exists | [`/tdd`](../tdd/SKILL.md)<br>[`/tdd`](../tdd/SKILL.md) |
| 把 TypeScript 规则应用到 `.ts` 或 `.tsx` 相关工作中<br>Apply TypeScript rules to `.ts` or `.tsx` work | [`/typescript-best-practices`](../typescript-best-practices/SKILL.md)<br>[`/typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| 在审查前剥离注释，并使用没有写过这些注释的审查者<br>Strip comments before review, using a reviewer that didn't write them | [`/no-comments`](../no-comments/SKILL.md)<br>[`/no-comments`](../no-comments/SKILL.md) |
| 清除行文中的 AI 痕迹<br>Clean AI tells out of prose | [`/unslop`](../unslop/SKILL.md)<br>[`/unslop`](../unslop/SKILL.md) |
| 按标准撰写文档、RFC、README、PR 描述或提交信息<br>Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`/technical-writing`](../technical-writing/SKILL.md)<br>[`/technical-writing`](../technical-writing/SKILL.md) |
| 用平实的话再听一遍上一条回复<br>Hear the last reply again in plain words | [`/bro`](../bro/SKILL.md)<br>[`/bro`](../bro/SKILL.md) |
| 给 agent 一套脚本化的方式来驱动应用并证明行为<br>Give agents a scripted way to drive the app and prove behavior | [`/create-verification-skill`](../create-verification-skill/SKILL.md)<br>[`/create-verification-skill`](../create-verification-skill/SKILL.md) |
| 让验证技能及其功能地图重新与应用保持一致<br>Bring a verification skill and its feature map back in line with the app | [`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md)<br>[`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| 形式化验证竞态、不变量或其他测试很少触及的性质<br>Formally verify a race, invariant, or other property that tests rarely reach | [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md)<br>[`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| 在形式化验证覆盖的代码变更后，让它重新保持一致，并弄清失败是漂移还是缺陷<br>Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md)<br>[`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| 用 Mermaid 图表展示 TLA+ 模型或 Lean 4 证明，并给出通往每处规则破坏或未证明缺口的最短路径<br>Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`/statechart`](../statechart/SKILL.md)<br>[`/statechart`](../statechart/SKILL.md) |
| 在汇报或依据某个性能数字行动之前，先把它核实一遍<br>Vet a performance number before reporting or acting on it | [`/benchmark-checklist`](../benchmark-checklist/SKILL.md)<br>[`/benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| 执行大型或跨领域的改动，或执行需要离开一段时间后再审查的改动<br>Run a large or cross-cutting change, or one to review after stepping away | [`/figure-it-out`](../figure-it-out/SKILL.md)<br>[`/figure-it-out`](../figure-it-out/SKILL.md) |
| 在运行期间维护决策日志，并在事后回顾<br>Keep a decision log during a run, and review it afterward | [`/show-me-your-work`](../show-me-your-work/SKILL.md)<br>[`/show-me-your-work`](../show-me-your-work/SKILL.md) |
| 为每个角色挑选模型并设定推理预算<br>Pick a model for each role and a reasoning budget | [`/setup-pstack`](../setup-pstack/SKILL.md)<br>[`/setup-pstack`](../setup-pstack/SKILL.md) |
| 把他们自己的工作习惯变成一个个人模式技能<br>Turn their own working habits into a personal mode skill | [`/automate-me`](../automate-me/SKILL.md)<br>[`/automate-me`](../automate-me/SKILL.md) |
| 把完成任务学到的经验转化为技能修改<br>Turn what a finished task taught into skill edits | [`/reflect`](../reflect/SKILL.md)<br>[`/reflect`](../reflect/SKILL.md) |
| 阻止 agent 在本仓库中重蹈覆辙<br>Stop agents from repeating the same mistakes in this repo | [`/correct`](../correct/SKILL.md)<br>[`/correct`](../correct/SKILL.md) |
| 审计面向 agent 的书面说明，把可强制执行的规则替换为代码和检查，再用盲评消融删去其余部分<br>Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest by blinded ablation | [`/no-prose`](../no-prose/SKILL.md)<br>[`/no-prose`](../no-prose/SKILL.md) |
| 构建一个页面，其按钮可通过 webhook 唤醒 Grok Bot<br>Build a page whose buttons wake a Grok Bot over a webhook | [`/make-bot-ui`](../make-bot-ui/SKILL.md)<br>[`/make-bot-ui`](../make-bot-ui/SKILL.md) |
| 摸清 pstack 的门路<br>Find their way around pstack | `/poteto-help`<br>`/poteto-help` |

如果与本技能相邻的某个技能目录没有出现在表中，就读它的 frontmatter，按其中的描述来路由。`principle-*` 目录见下文的原则部分。

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

容易混淆的场景：

Close calls:

- `/how` 解释代码做了什么。`/why` 解释背后的原因。`/teach` 运行其中之一或两者，并把结果讲得通俗易懂。
  `/how` explains what the code does. `/why` explains the reasons. `/teach` runs one or both and explains the result plainly.
- `/arena` 给每个 worker 同一份任务简报，再合并其中最好的部分。`/swarm` 把工作拆成多个切片或一场赛跑，最后返回一份报告。
  `/arena` gives every worker the same brief and merges the best parts. `/swarm` splits work into slices or a race and returns one report.
- `/interrogate` 审查 diff。`/blast-radius` 查找 diff 之外的破坏，并证明那个能让改动安全的关键事实。
  `/interrogate` reviews the diff. `/blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `/recall` 跨最近的多次对话重建上下文。`/ketchup` 只覆盖本对话中自用户上一条消息以来的部分。要接续某一个特定对话或分支，用的是会话接手（Session pickup）剧本。
  `/recall` rebuilds context across recent chats. `/ketchup` covers only this chat since the user's last message. Resuming one specific chat or branch is the Session pickup playbook.
- `/figure-it-out` 设计一次严谨的运行。自主运行（Autonomous run）剧本把单个任务推进到完成条件。
  `/figure-it-out` designs one rigorous run. The Autonomous run playbook drives one task to a finish condition.
- `/correct` 从 agent 反复犯的错误出发，把修复办法编码下来。`/no-prose` 自顶向下审计现有的文档、规则和技能，删去未通过盲评消融的说明文字。
  `/correct` starts from recurring agent mistakes and encodes fixes. `/no-prose` audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.

不属于 pstack 的内容：

Not in pstack:

- `/deslop`、`control-cli` 和 `control-ui` 由 `cursor-team-kit` 插件提供。
  `/deslop`, `control-cli`, and `control-ui` ship in the `cursor-team-kit` plugin.
- `/loop` 和 `/create-skill` 是 Cursor 的内置功能。
  `/loop` and `/create-skill` are Cursor built-ins.
- pstack 没有 `/orchestrate` 技能。如果斜杠菜单里出现 `/orchestrate`，那是别的插件提供的。
  pstack has no `/orchestrate` skill. If the slash menu shows `/orchestrate`, another plugin provides it.

## 剧本与原则
## Playbooks and principles

剧本是 `/poteto-mode` 内部的步骤清单，不是技能，因此没有斜杠命令。在 `/poteto-mode` 中，描述任务即可选中一本剧本，而下面这些说法可以直接点名某本剧本：

Playbooks are step lists inside `/poteto-mode`, not skills, so they have no slash command. Inside `/poteto-mode`, describing the task picks one, and these phrases name one directly:

- 说“babysit this pr”或“check on pr 123”会运行看护（Babysit）。它把 PR 推进到可合并就绪状态便停下。除非用户要求 merge、land 或 ship，否则它不会合并。
  "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there. It doesn't merge unless the user asks to merge, land, or ship.
- 说“land the stack”会运行交付上线（Shipping）。
  "land the stack" runs Shipping.
- 说“take over this branch”会运行会话接手（Session pickup）。
  "take over this branch" runs Session pickup.
- 说“pause safely”会运行安全暂停（Pause safely）。
  "pause safely" runs Pause safely.
- 说“full autopilot on this queue”会运行全自动驾驶（Autopilot-full）。说“autopilot, don't merge”会运行自动驾驶栈（Autopilot-stack）。
  "full autopilot on this queue" runs Autopilot-full. "autopilot, don't merge" runs Autopilot-stack.
- 说“run the eval playbook”会运行评测（Eval）。
  "run the eval playbook" runs Eval.

没有 `/poteto-mode` 时，像“babysit this pr”这样的说法可能会改为启动 Cursor 自带的同类技能。[`poteto-mode`](../poteto-mode/SKILL.md) 的 Playbooks 一节列出了全部剧本。[指南第 6 页](../../docs/guide/06-verify-and-ship.md) 涵盖发起 PR、看护 PR 和合入 PR。

Without `/poteto-mode`, a phrase such as "babysit this pr" can start Cursor's own skill for the same job instead. The Playbooks section of [`poteto-mode`](../poteto-mode/SKILL.md) lists every playbook. [Guide page 6](../../docs/guide/06-verify-and-ship.md) covers opening, babysitting, and landing a PR.

pstack 没有规划技能。Cursor 的 Plan Mode 可以和它配合使用。对于跨阶段或涉及堆叠 PR 的工作，向 `/poteto-mode` 要一份计划会运行[多阶段计划剧本](../poteto-mode/playbooks/multi-phase-plan.md)，它只写计划，不做实现。对于设计问题，原型剧本或 `/architect` 会先在代码中把它定下来。

pstack has no planning skill. Cursor's Plan Mode works alongside it. For work that spans phases or stacked PRs, asking `/poteto-mode` for a plan runs the [Multi-phase plan playbook](../poteto-mode/playbooks/multi-phase-plan.md), which writes the plan and doesn't implement it. For a design question, the Prototype playbook or `/architect` settles it in code first.

原则是只有一条规则的技能，`/poteto-mode` 会读取它们并在回复中引用。用户很少直接调用某条原则，而是用原则的名字来引导，比如“apply prove it works. show me the real output.”。输入 `/principle-<name>` 仍可按需加载某条原则。[指南第 8 页](../../docs/guide/08-principles.md) 列出了这些原则。

Principles are one-rule skills that `/poteto-mode` reads and cites in its replies. The user rarely invokes one. They steer with the names instead, as in "apply prove it works. show me the real output." Typing `/principle-<name>` still loads one on demand. [Guide page 8](../../docs/guide/08-principles.md) lists them.

## 修复出错的运行
## Fix a run that went wrong

| 症状<br>Symptom | 修复方法<br>Fix |
|---|---|
| 模式在几轮之后不再生效<br>The mode stopped applying after a few turns | 它是用 Enter 启动的。把它作为 Custom Mode 启动，或者每个任务都用 `/poteto-mode` 启动。<br>It was started with Enter. Start it as a Custom Mode, or start each task with `/poteto-mode`. |
| 一个问题被当成了上一个任务的下一步<br>A question got treated as the next step of the last task | 说“new task”，或者说这一轮不需要该模式。<br>Say "new task", or say the turn doesn't need the mode. |
| 新选的模型没有生效<br>A new model choice had no effect | `/setup-pstack` 写出的规则只对新对话生效。开一个新对话。<br>The rule from `/setup-pstack` applies to new chats. Start one. |
| 运行成本超出预期<br>Runs cost more than expected | 见“完成配置”一节中关于成本的段落。<br>See the cost paragraph under Get set up. |
| 某个技能没有自动加载<br>A skill didn't load on its own | 只有 `/setup-pstack` 会根据用户的话语加载。其他技能在用户输入它们或 `/poteto-mode` 运行它们时才会加载，而 `/poteto-mode` 并不会运行每一个技能。<br>Only `/setup-pstack` loads from the user's words. The others load when the user types them or when `/poteto-mode` runs them, and it doesn't run every skill. |
| 并行的 agent 互相覆盖了对方的改动<br>Parallel agents overwrote each other | 给每个 agent 分配各自的 worktree，或把它们作为云端 agent 运行，每个云端 agent 都会得到自己的机器。<br>Give each agent its own worktree, or run them as cloud agents, which each get their own machine. |
| 通宵运行有进展，但什么也没完成<br>An overnight run moved but finished nothing | `/loop` 需要的是一个能通过或失败的检查，而不是一段时长。见[指南第 7 页](../../docs/guide/07-overnight.md)。<br>`/loop` needs a check that can pass or fail, not a duration. See [guide page 7](../../docs/guide/07-overnight.md). |
| 回复凭构建全绿就宣称成功<br>The reply claims success from a green build | 索要真实的命令、流程、存储值或性能剖析。这就是“证明它真的能用”原则。<br>Ask for the real command, flow, stored value, or profile. That's the prove-it-works principle. |

对于跑偏的运行，[`references/prompting.md`](references/prompting.md) 里有一句话纠偏的引导语。[指南第 10 页](../../docs/guide/10-recipes-and-pitfalls.md) 有更多陷阱和值得照抄的配方。

For a run that drifts, [`references/prompting.md`](references/prompting.md) has one-line steers. [Guide page 10](../../docs/guide/10-recipes-and-pitfalls.md) has more pitfalls and the recipes worth copying.

## 定制我自己的 pstack
## Make pstack my own

- [`/automate-me`](../automate-me/SKILL.md) 根据用户自己的历史记录起草一个个人模式技能，与 `/poteto-mode` 搭配使用。
  [`/automate-me`](../automate-me/SKILL.md) drafts a personal mode skill from the user's own history, to use alongside `/poteto-mode`.
- 一次会话结束后用 [`/reflect`](../reflect/SKILL.md)，把其中的经验教训变成由用户审批的技能修改。
  [`/reflect`](../reflect/SKILL.md) after a session turns its lessons into skill edits the user approves.
- `/poteto-mode write a skill for <workflow>` 会运行编写技能（Authoring a skill）剧本。评测（Eval）剧本以盲测方式检验技能改动。
  `/poteto-mode write a skill for <workflow>` runs the authoring playbook. The eval playbook tests a skill change blind.
- 表现失常的技能要在它自己的 PR 里修，不要混在它出错的那个功能开发里。
  Fix a misbehaving skill in its own PR, not inside the feature work where it went wrong.

[指南第 9 页](../../docs/guide/09-make-it-yours.md) 逐一涵盖了这些内容。

[Guide page 9](../../docs/guide/09-make-it-yours.md) covers each of these.

## 回复
## Reply

先给答案。最多给一条放在代码块里的示例提示词——有合适的就从 [`references/recipes.md`](references/recipes.md) 改写——然后附上该文件的链接。除非用户要的是整张地图，否则保持简短。

Lead with the answer. Give at most one example prompt in a code block, adapted from [`references/recipes.md`](references/recipes.md) when one fits, then the link to that file. Keep it short unless the user asked for the whole map.
