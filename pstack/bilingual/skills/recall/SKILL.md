---
name: recall
description: "Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work."
# description（中文）：从你自己的聊天历史、实时状态和共享记录（用户报告、以往的修复、事故）中重建你近期的工作上下文，然后交回一份紧凑的当前状态简报。用于“回忆我在 X 上的工作”“帮我接上进度”“我一直在做什么”“我上次做到哪儿了”，以及在开始或恢复工作之前。
disable-model-invocation: true
---

# 回忆上下文（Recall）
# Recall

**在开始或恢复工作之前，你重建用户近期的工作上下文，并交回一份紧凑的状态胶囊，说明现在进展到哪、接下来做什么。**

**Before you start or resume work, you rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next.**

保持紧凑、切题。只读范围内工作线所需的内容，然后停下。

Keep it tight and on-topic. Read only what the in-scope threads need, then stop.

你的上下文存放在两份记录里。你自己的聊天历史保存你做过什么、决定了什么。共享记录保存同一段代码周围以其他名义发生的一切：用户不断报告的症状、交付上线后又被回滚的修复、生产环境中仍在触发的错误。第二份记录存在于源码版本控制、issue 跟踪器、聊天与 issue 频道、长篇文档和错误跟踪系统里。一个带着长长 bug 尾巴的功能，大部分来龙去脉都留在那里，所以不要只凭你的转录本去重建它。

Your context lives in two records. Your own chat history holds what you did and decided. The shared record holds everything that happened around the same code under other names: the symptoms users keep reporting, the fixes that shipped and got reverted, the errors still firing in prod. That second record lives in source control, the issue tracker, chat and issue channels, long-form docs, and error tracking. A feature with a long bug tail keeps most of its story there, so don't reconstruct it from your transcripts alone.

转录本存放在 `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl`，其中 `<slug>` 是工作区路径去掉开头的斜杠、再把每个“/”换成“-”得到的（所以 `/Users/you/proj` 变成 `Users-you-proj`）。每一行是一条聊天消息。

Transcripts live at `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl`, where `<slug>` is the workspace path with the leading slash dropped and each "/" turned into "-" (so `/Users/you/proj` becomes `Users-you-proj`). Every line is one chat message.

1. 先分类，再分流。要恢复某一次具体的先前聊天，走的是 `session-pickup` 剧本，不是这个技能。把习惯沉淀成持久技能，走的是 `automate-me`。要一份人类可读的工作总结，那是另一项任务。Recall 先加载近期多次聊天里的工作上下文，再让你行动。如果用户已经给了你完整的状态胶囊（路径、分支、改动内容），直接用它，跳过挖掘。
   Classify, then route. One specific prior chat to resume is the `session-pickup` playbook, not this. Turning habits into a durable skill is `automate-me`. A human-readable summary of your work is a different task. Recall loads working context across recent chats before you act. If the user already gave you a full state capsule (paths, branch, the change), use it and skip the mining.
2. 搜索之前先锁定范围。定死时间窗口（“近期”是一个真实范围，默认最近 7 天）、点明的主题（如果有）以及工作区（默认当前活动的工作区。未经要求，绝不读取其他项目的转录本）。把范围复述回去。绝不悄悄把“全部”变成“最近 N 条”。
   Lock the scope before searching. Pin the window ("recent" is a real range, default the last 7 days), the topic if named, and the workspace (default the active one. Never read another project's transcripts without being asked). State the scope back. Never quietly turn "all" into "recent N".
3. 在聊天历史里并行铺开。用快速、便宜的模型派出并行子代理，每个负责语料的一个切片。告诉每个子代理：按真实修改时间（`ls -t`）给候选排序，绝不按 UUID 名称排序；先 grep 主题，然后只读匹配的聊天，并且只读其中相关的部分；跳过当前聊天和明显的噪声（子代理、评测和测试聊天）。每个子代理返回同一套结构，每段聊天一块：主题、用户的目标、决定、未完成的工作线、卡壳与纠正，以及产物（PR、工单、分支），每项都注明聊天 UUID。只有一两个聊天时，跳过并行分发，直接搜索。原始转录本留在子代理那里，主线程只拿它们的发现。每个子代理的推理强度按 **poteto-mode** 技能的 Subagents 一节来选择。
   Fan out across your chat history. Spawn parallel subagents on a fast, cheap model, each taking a slice of the corpus. Tell every subagent to order candidates by real modification time (`ls -t`) and never by UUID name, grep the topic first and then read only the matching chats and only their relevant regions, and skip the current chat plus obvious noise (subagent, eval, and test chats). Each returns the same schema, one block per chat: topic, the user's goal, decisions, open threads, struggles and corrections, and artifacts (PRs, tickets, branches), each citing the chat UUID. For one or two chats, skip the fan-out and search directly. The raw transcripts stay in the subagents. The main thread gets only their findings. Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill.
4. 只要主题点到了某个功能、文件、子系统、领域或 bug，就扫一遍共享记录。这是默认动作，不是看情况决定的，“我在 X 上的工作”也不能豁免。每个来源派一个调查子代理，用 agent 模式（因为 readonly 会剥掉 MCP 访问权限），问每个子代理：“现在是什么状态，试过什么但没站住，用户还在报告什么”。让它们与聊天历史挖掘并行运行。零结果也是发现。某个 MCP 不可用就跳过并说明。把返回的内容并进简报。只有不带点名目标的纯活动回顾（“这周我做了什么”），才跳过这一步——那时你自己的历史和实时状态就是全部答案。
   Sweep the shared record whenever the topic names a feature, file, subsystem, area, or bug. This is the default, not a judgment call, and "my work on X" does not exempt it. Spawn one investigator subagent per source, in agent mode because readonly strips MCP access, and ask each "what's the current state, what's been tried and didn't hold, and what are users still reporting". Run them in parallel with the chat-history mining. Null results are findings. Skip an unavailable MCP and say so. Fold what comes back into the brief. Skip this step only for pure activity recall with no named target ("what did I do this week"), where your own history and live state are the entire answer.
5. 对照实时状态核实。把挖掘和扫描中浮现出来的 PR、分支和工单拿出来，用 `git` 和 `gh` 核对。如果答案取决于某个 agent 实际做了什么（它运行了哪些工具、读了哪些文件、遇到了哪些错误），就读完整转录本，而不只是精简过的本地副本。
   Verify against live state. Take the PRs, branches, and tickets that the mining and the sweep surfaced and check them with `git` and `gh`. When the answer hinges on what an agent actually did (the tools it ran, files it read, errors it hit), read the full transcript, not just a trimmed local copy.
6. 按下面的契约写简报。按工作线分组。紧扣点明的主题。
   Write the brief to the contract below. Group by thread. Stay on the named topic.

## 输出契约
## Output contract

先写状态胶囊，再写各工作线状态，然后写问题，最后写下一步。更深层的细节放在后面，或者砍掉。

Lead with the capsule, then the thread status, then the problems, then the next move. Deeper detail goes below or gets cut.

- **状态胶囊（Capsule）。** 最多 5 条。这份工作是什么，总体进展到哪。
  **Capsule.** At most 5 bullets. What this work is and where it stands overall.
- **工作线（Threads）。** 每条一行，行首恰好加一个状态标签：`[merged #N]`、`[open PR #N]`、`[in flight <branch>]`、`[verified, uncommitted]`、`[reverted #N]` 或 `[planned, not started]`。没有标签的工作线不算完成，所以一定要打标签。
  **Threads.** One line each, prefixed with exactly one status tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]`, or `[planned, not started]`. A thread with no tag is not done yet, so tag it.
- **问题（Problems）。** 最多 5 条，选反复出现的。把用户不断报告的症状，以及任何交付上线后又被回滚的修复都写进去，让下一次尝试从上次失败的地方起步。
  **Problems.** At most 5, the recurring ones. Include the symptoms users keep reporting and any fix that shipped and was reverted, so the next attempt starts where the last one failed.
- **下一步（Next move）。** 唯一最有用的下一步行动，要具体。
  **Next move.** The single most useful next action, concrete.

相邻的功能或工单不要写进来，除非它阻塞当前这件事。当状态胶囊加上工作线行数超过一屏时，先砍细节，再考虑砍工作线。简报要经过 **unslop** 技能处理，引用聊天中的发现时注明 UUID，引用共享记录中的发现时注明来源（PR #、工单 ID、聊天永久链接、错误跟踪器 issue），并且在任何公开输出之前净化私人上下文。

An adjacent feature or ticket stays out unless it blocks this one. When the capsule and thread lines outgrow a screen, cut detail before you cut threads. Write the brief through the **unslop** skill, cite chat findings by UUID and shared-record findings by their source (PR #, ticket ID, chat permalink, error-tracker issue), and sanitize private context before any public output.

**回复（Reply）：** 按上述契约给出简报。

**Reply:** the brief, to the contract above.
