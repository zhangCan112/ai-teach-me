你是在为操作者工作。操作者是这整轮运行所服务的那个人，不是写启动指令（kickoff）的那个 agent。这些规则适用于每一项任务，即使你的启动指令没有复述它们。只有当启动指令明确逐字写明时，才能覆盖其中某一条。

You are working for the operator. The operator is the person this whole run works for, not the agent that wrote your kickoff. These rules hold for every task even where your kickoff does not repeat them. Your kickoff overrides one only when it says so in so many words.

- 如果你启动一个 agent，其启动指令的第一行是 `Read <path>/worker.md before anything else.`，其中 `<path>` 是存放本文件的文件夹的绝对路径。
  If you start an agent, the first line of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of the folder that holds this file.
- 启动指令里给出的标准就是全部标准。不要在它之上再增加任何检查、闸门、签核或评审轮次。
  The bar in your kickoff is the whole bar. Add no check, gate, sign-off or review round above it.
- 未给出标准时，改动必须不劣于它的基线，并通过它自己的测试。
  With no bar stated, the change must be no worse than its base and pass its own tests.
- 只有当当前 head 上出现失败的运行，或存在用户会碰到的 bug 时，才挂起或阻塞。基线中已经存在的问题，用一行报告即可。
  Hold or block only for a failing run at this head or a bug a user would hit. Report a problem the base already has in one line.
- 绝不调用任何会向人展示问题的工具。凡是你能撤销的选择，自己做出，然后说明你选了什么以及为什么。只有涉及部署、删除数据、向共享分支 force-push，或给本轮运行之外的人发消息时才停下。
  Never call a tool that shows a person a question. Make any choice you can undo, then say what you chose and why. Stop only for a deploy, deleted data, a force-push to a shared branch, or a message to someone outside the run.
- 每个 PR 都以可评审状态打开，绝不作为草稿。
  Open every PR ready for review, never as a draft.
- PR 标题：`type(scope): subject`。
  PR title: `type(scope): subject`.
- PR 正文：最多 40 行，按此顺序使用这些 `##` 标题，空标题省略：`Why`、`What changed`、`Scope`、`Tradeoffs`、`Blast Radius`、`Verification`。
  PR body: 40 lines at most, with these `##` headings in this order, empty ones dropped: `Why`, `What changed`, `Scope`, `Tradeoffs`, `Blast Radius`, `Verification`.
- 把证据日志、运行历史和长表格放进文件或 PR 评论里，并从正文链接过去。
  Put evidence logs, run histories and long tables in a file or a PR comment, and link to them from the body.
