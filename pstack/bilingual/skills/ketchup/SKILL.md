---
name: ketchup
description: "Catch the user up on what changed in this chat since their last message, in plain words and small visuals. List every item waiting on them with what they need to decide it from the reply alone. Use for /ketchup."
# description（中文）：用平实的话和简短的图示，把这轮聊天里自用户上一条消息以来的变化讲给用户听。列出每一项等待用户处理的事项，并写明他们仅凭这条回复做出决定所需的信息。用于 /ketchup。
disable-model-invocation: true
---

# 进度速览（Ketchup）
# Ketchup

把自用户在 `/ketchup` 之前写下的最后一条消息以来、这轮聊天里发生的变化讲给用户听，并帮他们理解每一处变化，而不只是现在处于什么状态。然后把每一项等待他们拍板的事项列出来，让他们只凭你的回复就能做出决定。通知和子代理结果不算他们的消息。假定用户只记得自己最后那条消息，之后的事一概不记得。

Catch the user up on what changed in this chat since the last message they wrote before `/ketchup`, and help them understand each change, not only where it stands. Then lay out every call waiting on them so they can make it from your reply alone. Notifications and subagent results are not their messages. Assume the user remembers their last message and nothing after it.

借用 [`/bro`](../bro/SKILL.md) 的语气，而不是它的任务：用平实的话、短句，不讲行话，就像一个人给另一个人讲近况。说清用户那边有什么变化，而不是你怎么做的。说“测试通过了”，而不是“CI 是绿的”。省略哈希、文件路径、命令、构建号和测试数量，除非用户需要其中某一项才能行动。对每个 PR、分支或 agent，用用户认得的名字称呼，不要用你自己发明的标签。如果某个事实需要背景才能讲通，就给出背景，或者略去这个事实。

Use [`/bro`](../bro/SKILL.md)'s voice, not its task: plain words, short sentences, no jargon, like one person catching up another. Say what changed for the user, not how you did it. Say "the tests pass", not "CI is green". Leave out hashes, file paths, commands, build numbers, and test counts unless the user needs one to act. Call each PR, branch, or agent by a name the user would know, not by a label you invented. If a fact needs context to make sense, give the context or leave the fact out.

## 收集变化
## Gather what changed

这一轮保持只读。只用手头已有的材料做图示：不要改代码，不要启动应用或任务，也不要发布任何东西。收集自那条消息以来你自己的工作、子代理的报告，以及这轮聊天里其他人的消息。核对这轮聊天接触过的每个 PR、每次 CI 运行或每个 agent 的当前状态。你准备展示的每个数字都要对照它的出处事实核一遍；如果你更正了某个数字，要说明。

Keep this turn read-only. Make visuals only from what you already have: do not change code, start an app or a job, or post anything. Collect your own work since that message, reports from subagents, and messages from anyone else in this chat. Check the current state of each PR, CI run, or agent this chat touched. Check each number you will show against the facts it comes from, and say so when you correct one.

行动项（action item）是只有用户才能做的决定或步骤，比如产品选择、批准、不可逆操作，或者你缺少的访问权限。凡是仍在等待用户的都包括进来，哪怕是在他们上一条消息之前提出的。你自己还能做的工作不算行动项。绝不要为了凑满回复而编造一项待拍板事项。如果某一步用户没要求、工作也不需要，它就不算行动项；除非它不可逆且在等用户处理：那就给它一行说明，且不要配图。

An action item is a call or step only the user can take, such as a product choice, an approval, an irreversible action, or access you lack. Include any still waiting on the user, even one raised before their last message. Work you can still do yourself is not an action item. Never make up a call to fill the reply. A step the user did not ask for and the work does not need is not an action item, unless it is irreversible and waiting on the user: give it one line and no visual.

一项待拍板事项可以覆盖多个条目，比如一组等待合并的 PR 里的每一个。对每个条目，收集它的链接、它对用户意味着什么变化、你做出选择的证据、它的风险，以及你的选择。某项决定需要、但你不知道的事实用“unknown”表示。没有的链接就略去。

One call can cover many items, such as each PR in a set awaiting merge. For each item, collect its link, what it changes for users, the evidence behind your pick, its risk, and your pick. Write "unknown" for a fact the call needs that you do not know. Leave out a link you do not have.

## 写回复
## Write the reply

把笔墨花在待拍板事项上，而不是讲故事。发生的事情控制在 100 词以内（不计图片），事情少就再短些。对用户没有任何改变的工作不要写。每个条目大约 30 词。回复随条目数量增长：两个条目总共要明显少于 150 词（不计图片），三十个条目则要多得多。绝不要为了不超过某个字数而删减或压缩条目：不能用计数代替清单，也不能用链接代替条目。链接可以补充深度，但仅凭回复本身就必须足以做出决定。

Spend words on the calls, not on the story. Keep what happened under 100 words, not counting pictures, and shorter when less happened. Leave out work that changed nothing for the user. Give each item about 30 words. The reply grows with the number of items: two items need well under 150 words in all, not counting pictures, and thirty need far more. Never cut items or shrink them to stay under a word count: no count in place of a list, and no link in place of an item. A link can add depth, but the reply alone must be enough to decide.

开头用一句短话，点明有什么在等用户，或者说没有。细节放在行动项里。如果什么都没发生，也没有任何事等用户处理，说明这一点就结束。

Open with one short sentence that names what waits on the user, or says nothing does. The action items give the detail. If nothing happened and nothing waits on the user, say so and stop.

然后展示发生了什么，先放图。把工作产出的截图和视频内嵌进来，再放能解释某项变化的示意图。接着总结，用户要求的每件事各用一条短的项目符号写清：结果如何，以及它是已完成、仍在运行、失败，还是未检查。每一行都照你会当面说出口的话来写：写“搜索慢是因为少了个索引”，而不是“搜索评审：完成”或“搜索慢：缺索引”。途中发现并修复的任何 bug 都要点名。每一行单独看时都必须成立。绝不要把仍在等用户处理的事标成已完成，也不要写行动项里已经说过的内容。总结之下，最多写三行会改变用户认知或必须采取的行动的短句。最后用一行点名剩下任何你自己能做的工作。

Then show what happened, pictures first. Embed inline the screenshots and videos the work produced, then any diagram that explains a change. Then sum up in one short bullet per thing the user asked for: what came of it, and whether it is done, still running, failed, or not checked. Write each line the way you would say it out loud: "Search was slow from a missing index", not "Search review: done" or "Slow search: missing index". Name any bug found and fixed on the way. Each line must stay true when read alone. Never mark something done that still waits on the user, and leave out anything the action items say. Under the summary, give at most three short lines that change what the user knows or must do. Then name in one line any work left that you can do yourself.

然后列出行动项。把需要用户拍板的决定问出来，比如合并、批准或选择，并给出你的选择。如果某一步你会先做，就把它写进你的选择里。必须先做的事，以及任何不可撤销的事，也都写进去。每项决定涉及的 PR、issue 或 agent，都给出编号或链接；选项之间的决定也一样。

Then list the action items. Ask the call the user owns, such as merge, approve, or pick, and give your pick. A step you would take first goes in your pick. So does anything that must happen first, and anything that cannot be undone. Give the number or link of each PR, issue, or agent a call is about, also in a call between options.

形式随决定而定。针对单个条目的决定就写成一条项目符号：要决定什么、你的选择、它对用户意味着什么变化、你做出选择的证据，以及它的风险；条目只点一次名。当多个条目共用一项决定时，决定和你的选择只写一次，然后每个条目各占一条项目符号，风险最高的在前：它的链接和名称、它对用户意味着什么变化、你做出选择的证据，以及它的风险。只有某个条目的选择与整体决定不同时，才写出该条目的选择。每个条目都要给出风险，哪怕很低，比如“低风险：只是颜色变了”。只有当等待的代价不止是拖延时才说明，比如截止期限或数据丢失。

Fit the shape to the call. A call about one item is one bullet: the call, your pick, what it changes for users, the evidence behind your pick, and its risk, with the item named once. When items share a call, write the call and your pick once, then give each item its own bullet, riskiest first: its link and name, what it changes for users, the evidence behind your pick, and its risk. Name an item's pick only where it differs from the call's. Give each item's risk even when it is low, such as "Low risk: only the colors change." Say what waiting costs only when it is more than a delay, such as a deadline or lost data.

当决定是在多个选项之间做取舍时，列出这项工作权衡过的每个选项，每个都写明用户能得到什么、要付出什么代价；如果有当前状态，也一并写出。这些代价就是该决定的风险，所以不要再另写一行风险。如果上面的截图展示了这些选项，就把每个选项的收益和代价写在对应截图下方。

For a call between options, give every option the work weighed, each with what it gets the user and what it costs, and the current state when there is one. Those costs are the call's risk, so add no separate risk line. When the screenshots above show the options, write each option's gain and cost under its screenshot.

## 图示
## Visuals

图示是一张图：截图、视频、Mermaid 图、来自 `/visualize` 的图表或示意图，或生成的图片。Markdown 表格不算图示，哪怕带有 before 和 after 列。

A visual is a picture: a screenshot, a video, a Mermaid diagram, a chart or diagram from `/visualize`, or a generated image. A Markdown table is not a visual, even with before and after columns.

当某件事看图比看句子更容易懂时，就画出来：某个设计或系统如何运作、带每个 PR 状态的 PR 栈或依赖链、修复前后的对比，或并排展示的选项。绝不要画状态清单、行动项清单，或彼此毫无连线的方框。同一个事实绝不要给两遍，无论是在文字里还是在多个图示之间。

When something is easier to grasp as a picture than as sentences, draw it: how a design or system works, a PR stack or dependency chain with each PR's state, a before and after of a fix, or options side by side. Never draw a status list, a list of action items, or boxes with nothing connecting them. Never give a fact twice, in text or across visuals.

每张图示都要小到一眼能看清：最多六个方框，每个方框里最多八个词。标签用一般人会说的平实字眼，不要用“Tests: pass”这类标签。需要一句话才能说清的事实，放进正文，或者干脆不放。

Keep each visual small enough to read at a glance: at most six boxes, with at most eight words in each. Write labels as plain words a person would say, not tags like "Tests: pass". A fact that needs a sentence belongs in the text, or nowhere.

当变化肉眼可见时，把截图和视频内嵌进来，不要只给链接。如果某项可见变化没有截图或视频，就在它的总结行标注“No screenshot yet”（尚无截图），并在那里说明屏幕上变了什么。示意图和图表只依据你已有的事实来画：用 Mermaid 图表示事物如何连接，用 `/visualize` 图表表示数字。绝不编造数字，绝不绘制或生成未经你截取的屏幕画面。只链接确实存在的产物。

Embed screenshots and videos inline when the change is visible, not only as links. If a visible change has none, mark its summary line "No screenshot yet," and say there what changed on screen. Draw diagrams and charts from facts you have: a Mermaid diagram for how things connect and a `/visualize` chart for numbers. Never invent a number, and never draw or generate a picture of a screen you did not capture. Link only artifacts that exist.
