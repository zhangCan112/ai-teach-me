# pstack 指南
# The pstack guide

当你不再事无巨细地微观管理 agent 时，pstack 才能发挥最好。你描述想要什么，以及怎样才算完成。`/poteto-mode` 挑选剧本，在需要时运行其他技能，并把证据摆给你看。这本指南用贴近实际的提示词教会你这个习惯。

pstack works best when you stop micromanaging the agent. You describe what you want and how you'll know it's done. `/poteto-mode` picks the playbook, runs the other skills as the steps need them, and shows you the evidence. This guide teaches that habit with realistic prompts.

你会学到这些：

Here's what you'll learn:

1. [安装配置 pstack](./01-setup.md)。安装插件并选好你的模型。
   [Set up pstack](./01-setup.md). Install the plugin and pick your models.
2. [让工作走 `/poteto-mode` 路由](./02-poteto-mode.md)。给它一个目标，看它挑选剧本。
   [Route work through `/poteto-mode`](./02-poteto-mode.md). Give it a goal and watch it pick a playbook.
3. [理解代码](./03-understand.md)。先做一次只读调查，然后在动手编辑任何东西之前用 `/how`、`/why`、`/teach` 和 `/recall`。
   [Understand the code](./03-understand.md). A read-only investigation, then `/how`, `/why`, `/teach`, and `/recall` before you edit anything.
4. [设计改动](./04-design.md)。在代码锁定形态之前，用 `/architect`、`/arena`、`/swarm`、`/interrogate`、原型和计划。
   [Design the change](./04-design.md). `/architect`, `/arena`, `/swarm`, `/interrogate`, prototypes, and plans before code locks in a shape.
5. [构建并清理改动](./05-build-and-clean.md)。构建类剧本、`/tdd`、`/unslop` 和 `/no-comments`。
   [Build and clean the change](./05-build-and-clean.md). The build playbooks, `/tdd`, `/unslop`, and `/no-comments`.
6. [验证并交付上线](./06-verify-and-ship.md)。在真实应用上证明行为，对测试很少触及的部分做形式化验证，用 `/benchmark-checklist` 审查数字，然后发起一个聚焦的 PR 并推动它合入。
   [Verify and ship](./06-verify-and-ship.md). Prove behavior on the real app, formally verify what tests rarely reach, vet numbers with `/benchmark-checklist`, then open a focused PR and drive it to merged.
7. [在你睡觉时跑工作](./07-overnight.md)。开循环之前先建立信任、过夜契约、可审计的决策日志，以及能扩展到多个 agent 的 Project 和自动化。
   [Run work while you sleep](./07-overnight.md). Trust before loops, an overnight contract, a decision log you can audit, and Projects and automations that scale past one agent.
8. [用原则名指引方向](./08-principles.md)。能在任务中途让 agent 调转方向的 24 个名字。
   [Steer with principle names](./08-principles.md). The 24 names that redirect an agent mid-task.
9. [把它变成你自己的](./09-make-it-yours.md)。你自己的模式、用来处理反复犯错的 `/correct`，以及如何测试技能的改动。
   [Make it yours](./09-make-it-yours.md). Your own mode, `/correct` for repeated mistakes, and how to test a skill change.
10. [配方与陷阱](./10-recipes-and-pitfalls.md)。可以照抄的提示词和可以避开的错误。
    [Recipes and pitfalls](./10-recipes-and-pitfalls.md). Prompts to copy and mistakes to skip.

第一次按顺序读。那之后，每一页都可以单独看。

Read the pages in order the first time. After that, each page stands alone.

卡住了，或者分不清该用哪个技能时，输入 [`/poteto-help`](../../skills/poteto-help/SKILL.md) 并附上你的问题：

When you're stuck, or can't tell which skill fits, type [`/poteto-help`](../../skills/poteto-help/SKILL.md) with your question:

```text
/poteto-help 我应该用哪个技能来审查这个分支？
/poteto-help which skill should i use to review this branch?
```

它会给出答案，递给你一条可以发送的提示，并链接到答案出处所在的技能或指南页面。它不会启动工作，因为一次 pstack 运行要消耗真实的 token，所以由你在准备好时发送那条提示。只有你输入它时它才会运行。

It answers, hands you a prompt to send, and links the skill or guide page the answer came from. It doesn't start the work, because a pstack run spends real tokens, so you send the prompt when you're ready. It runs only when you type it.

## 如果只能记住一件事
## If you only remember one thing

用你自己的话，给 agent 一个目标，再给它一个检查目标的方法：

Give the agent a goal and a way to check it, in your own words:

```text
/poteto-mode 运行中途发生重试时，导出会写出重复行。先复现，再修复并验证。
/poteto-mode the export writes duplicate rows when a retry lands mid-run. repro first, then fix and verify.
```

你不需要点名剧本，也不需要列出技能。“先复现”加上一个可检查的结果，就是 `/poteto-mode` 路由所需的全部信号。它会匹配到修复缺陷剧本，把步骤复制进 todo 列表，并在每一步触发时调用合适的技能。

You don't need to name a playbook or list skills. "repro first" and a checkable outcome are all the routing signal `/poteto-mode` needs. It matches the Bug fix playbook, copies the steps into a todo list, and calls the right skills as each step fires.

下一篇：[安装配置 pstack](./01-setup.md)。

Next: [Set up pstack](./01-setup.md).
