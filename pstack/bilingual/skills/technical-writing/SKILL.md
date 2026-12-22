---
name: technical-writing
description: "Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules, Global English syntax. Use for /technical-writing or when writing or reviewing docs, RFCs, readmes, PR descriptions, or commit messages."
# description（中文）：分层技术写作标准：Diátaxis 结构、Google 开发者风格句式、STE 指令规则、Global English 句法。用于 /technical-writing，或在撰写、评审文档、RFC、README、PR 描述或提交信息时使用。
disable-model-invocation: true
---

# 技术写作
# Technical writing

写得让一位疲惫的工程师读一遍就能懂。

Write so a tired engineer understands on the first read.

- 砍掉每一个不起作用的词。
  Cut every word that does no work.
- 用简短、日常的词：用“use”，不用“utilize”。
  Use the short, everyday word: "use", not "utilize".
- 如果某条规则让句子变差，就换个办法改这句，或者干脆不动它。
  When a rule makes a sentence worse, fix the sentence another way or leave it alone.
- 写出真实的符号、文件、标志或命令名，不要用同义词或对它的描述代替。
  Write the real symbol, file, flag, or command name, not a synonym or a description of it.
- 不要生造行话。用开发者会脱口而出的词。具名模式第一次出现时，说明它是什么意思。
  Don't invent jargon. Use the words a developer would say out loud. Say what a named pattern means the first time.

## 变换节奏
## Vary the rhythm

- 句长要错落。承载两个意思的句子拆开。承载一个意思的长句保留。
  Mix sentence lengths. Split the sentence that carries two thoughts. Keep the long sentence that carries one.
- 解释要有观点。参考要保持干练。
  Have a view in explanation. Keep reference dry.
- 要具体。不要写“schema 变更可能导致问题”，要写“重命名一列会让构建失败”。
  Be specific. Not "schema changes can cause issues" but "a column rename fails the build".

## 先选定模式（Diátaxis）
## Pick the mode first (Diátaxis)

一份文档只用一个模式。不要混用模式。拆成多份文档，再用链接连起来。

One document, one mode. Don't mix modes. Split and link instead.

- **教程：边做边学。** 说明学习者将做出什么。每一步都产生可见的结果，并说明他们应该看到什么。解释只占一个从句，再加一个链接。
  **Tutorial: learning by doing.** Say what the learner will build. Every step produces a visible result, and you say what they should see. Explanation gets one clause and a link.
- **操作指南：通往目标的步骤。** 解决读者的问题。假定读者有能力。只写行动。允许分叉。按任务给指南命名。
  **How-to: steps to a goal.** Solve the reader's problem. Assume competence. Action only. Allow forks. Name the guide by the task.
- **参考：供查阅的事实。** 只做描述。要干练、完整、确定。结构上与被描述的对象保持一致。
  **Reference: facts for lookup.** Only describe. Be dry, complete, and sure. Mirror the structure of the thing described.
- **解释：理解与缘由。** 只讲一个有边界的话题。给出背景：设计决策、历史、约束、备选方案。只有这里允许表达观点，其他模式都不允许。
  **Explanation: understanding and why.** One bounded topic. Give context: design decisions, history, constraints, alternatives. Opinion is allowed here and nowhere else.

## 面向读者写句子（Google 开发者风格）
## Write sentences to the reader (Google developer style)

- 用“你”称呼读者，用现在时。
  Talk to the reader as "you", in the present tense.
- 说清谁做了什么。只有当施动者未知或无关紧要时才用被动语态。
  Say who does what. Passive is fine only when the actor is unknown or beside the point.
- 指令写成命令句。把条件放在指令之前，常见情况放在前面。
  Write instructions as commands. Put the condition before the instruction and the common case first.
- 不用流行黑话，不用比喻，不写“please”，流程中绝不写“simply”“easy”或“quickly”。
  No buzzwords, no figurative language, no "please", and never "simply", "easy", or "quickly" in a procedure.
- 不要预先宣告，连续几句不要用同一个短语开头。
  Don't pre-announce, and don't start consecutive sentences with the same phrase.
- 链接文字要说明链接指向哪里。
  Link with words that say where the link goes.
- 标题要承载要点，用句子大小写。每页一个 h1，不跳级。
  Headings carry the point, in sentence case. One h1 per page, no skipped levels.
- 顺序步骤用编号列表，其余一律用项目符号。用完整的句子引出列表。列表项保持平行结构。
  Numbered lists for sequences, bullets for everything else. Introduce a list with a complete sentence. Keep items parallel.
- 代码用代码字体。UI 元素用粗体。使用序列逗号。去掉“etc.”。
  Code goes in code font. UI elements go in bold. Use serial commas. Drop "etc.".

## 让每条陈述一次只承载一个意思（STE 规则）
## Make statements load one at a time (STE rules)

- 每句只放一条指令。其他内容每句只放一个想法。
  One instruction per sentence. One thought per sentence everywhere else.
- 超过约 20 个词的指令要拆开，超过约 25 个词的其他句子也要拆开。
  Split instructions longer than about 20 words and other sentences longer than about 25.
- 把警告或条件放在它所守护的步骤之前。
  Put the warning or condition before the step it guards.
- 保留“the”和“a”。
  Keep "the" and "a".
- 每个词只给一个意思，每个动作只选一个词。
  Give each word one meaning, and pick one word per action.
- 流程写成直接命令，绝不写成叙述，也绝不用被动语态。
  Write procedures as direct commands, never as narration and never in the passive.
- 能避免“-ing”形式的词就避免。
  Avoid "-ing" words where you can.

## 不让任何句子有两种读法（Global English）
## Leave no sentence open to two readings (Global English)

- 把“only”“not”这类词放在它们所修饰的词旁边。
  Keep words like "only" and "not" next to the word they change.
- 拆开长名词串。
  Break up long noun strings.
- 让每个“it”“they”“this”都只指向一个明确的对象。绝不用“this”或“which”指代整个从句。
  Make every "it", "they", and "this" point at one obvious thing. Never use "this" or "which" to point at a whole clause.
- 不要省略动词，也不要省略表示结构的小词，比如“that”。
  Don't drop verbs, or the small words that show structure, such as "that".
- 并列结构中，重复冠词能避免误读时就重复。说清“and”或“or”连接的是哪些部分。
  Repeat the article in a series when it prevents a misread. Say which parts "and" or "or" joins.
- 用句号，不用分号或破折号。不用斜杠，不用“(s)”。括号里的文字要是一个完整的语法单位。
  Use periods, not semicolons or em dashes. No slashes, and no "(s)". Make text in parentheses a full grammatical unit.
- 每样东西在所有地方都只用一个名字。
  Call each thing by one name, everywhere.
- 不用习语、口语说法、拉丁缩写和比喻。
  Skip idioms, colloquialisms, Latin abbreviations, and metaphors.

## 文风与仓库细节
## Voice and repo specifics

- 本技能经手的每一份文档都要应用 **unslop** 技能。那份技能掌管 slop 模式目录：AI 词汇、废话、模糊限定、格式破绽。
  Apply the **unslop** skill to every doc this skill touches. That skill owns the slop-pattern catalog: AI vocabulary, filler, hedging, formatting tells.
- PR 描述和提交信息也是写作。除 Diátaxis 之外的每一层都适用于它们。PR 正文是一份审阅者一分钟内能读完的任务简报。不要粘贴 swarm 日志、SHA 列表或指标表格。用链接给出。
  PR descriptions and commit messages are writing too. Every layer except Diátaxis applies to them. A PR body is a briefing that a reviewer can read in under a minute. Do not paste swarm logs, SHA lists, or metric tables. Link them.
- 产品 UI 文案不是文档。这类文案遵循你产品的文案规范。
  Product UI strings are not documentation. Use your product's copy guidelines for those.
- 代码片段用制表符缩进。写真实路径。每一个数量或目录树声明在落地它的那次提交上都必须属实，并附上能重新生成它的命令。
  Indent code snippets with tabs. Write real paths. Make every count or tree claim true at the commit that lands it, and include the command that regenerates it.
