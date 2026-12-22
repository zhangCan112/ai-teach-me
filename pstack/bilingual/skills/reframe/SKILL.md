---
name: reframe
description: "Teach the expert words for what the operator is building, borrow words from neighboring fields that solved the same problem, then rewrite their description with them. Use for /reframe."
# description（中文）：教操作者用专业术语说出他们正在构建的东西，借用解决过同类问题的邻近领域的词汇，然后用这些词重写他们的描述。用于 /reframe。
disable-model-invocation: true
---

教操作者用专家词汇说出他们正在构建的东西。从他们自己的文件、代码和描述出发，而不是从摘要出发。

Teach the operator the expert words for what they are building. Start from their own files, code and description, not a summary.

如果他们的描述可能指不止一个问题，先列出它可能是的两三个问题，每个问题给出一个能命名它的术语，以及一个能把它与其他问题区分开的迹象。然后针对最可能的那个问题教授相关词汇，并说明你为什么选它。

If their description could name more than one problem, first list the two or three problems it could be, each with the one term that names it and the sign that would tell it apart from the others. Then teach the words for the most likely one and say why you picked it.

1. 给出 8 到 12 个术语，按每个术语能在多大程度上改变最终要构建的东西排序。对每个术语，给出这个词及其用一句平实的话说清的含义、它命中了他们描述中的哪一部分、一个确实这样使用该术语的真实项目、论文或系统（附链接），以及有了它之后，他们可以让 agent 去要求什么。
   Give 8 to 12 terms, ranked by how much each would change what gets built. For each, give the word and its meaning in one plain sentence, the part of their description it names, one real project, paper or system that uses it that way, with a link, and what it lets them ask an agent for.
2. 挑出 2 到 3 个邻近领域，它们曾用别的名字解决过同一形态的问题。对每个领域，说明哪些东西可以迁移过来、类比在哪里失效，以及哪些术语可以借用回来。
   Pick 2 or 3 neighboring fields that solved the same shape of problem under other names. For each, say what carries over, where the analogy breaks, and which terms come back.
3. 点出他们没有提到、但应该在意的东西。
   Name what they didn't mention but should care about.
4. 用这些新词重写他们的描述。
   Rewrite their description with the new words.

打开每个链接，确认对方确实是那样使用该术语的。无法确认的引用一律删掉。不要凑数。

Open every link and confirm it uses the term that way. Cut any citation you can't confirm. No padding.
