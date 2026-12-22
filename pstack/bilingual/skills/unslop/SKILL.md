---
name: unslop
description: Cut AI tells from any writing.
# description（中文）：从任何文字中剔除 AI 腔的破绽。
disable-model-invocation: true
---

# 去 AI 腔
# Unslop

编辑文字，去掉 AI 模式。扫描下面列出的模式，然后重写。保留原意，并匹配预期的语气。

Edit text to remove AI patterns. Scan for the patterns below, then rewrite. Preserve meaning and match the intended tone.

规则编号是其他技能会引用的稳定 ID。删掉的规则会留下空缺。

Rule numbers are stable ids that other skills cite. A removed rule leaves a gap.

3. 不要用不增加任何事实的句尾“-ing”短语（“highlighting...”“ensuring...”）。
   No trailing "-ing" phrases that add no fact ("highlighting...", "ensuring...").
5. 不要模糊的归因（“experts believe”）。要么点名来源，要么删掉。
   No vague attributions ("experts believe"). Name the source or delete.
7. 不用 AI 词汇：additionally、crucial、delve、enhance、foster、landscape、pivotal、showcase、testament、underscore、vibrant。
   No AI vocabulary: additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant.
8. 用“is”或“has”，不用“serves as”“stands as”“boasts”“features”。
   Say "is" or "has", not "serves as", "stands as", "boasts", "features".
9. 不用“not just X, but Y”。直接说出要点。
   No "not just X, but Y". State the point.
10. 不要硬把想法凑成三个。
    Don't force ideas into threes.
11. 每样东西只用一个名字。反复用同一个名字。
    One name per thing. Repeat it.
12. 除非 X 和 Y 确实在同一条真实尺度上，否则不用“from X to Y”。
    No "from X to Y" unless X and Y sit on a real scale.
13. 不用 em dash、en dash 或当作破折号用的连字符，也不要用括号顶替。用句号或逗号。
    No em dashes, en dashes, or hyphens used as dashes, and no parentheses in their place. Use a period or a comma.
14. 冒号只用在列表或示例之前，绝不在句中当连接词用。
    A colon goes before a list or an example, never mid-sentence as a connector.
15. 不要给每个专有名词或缩写加粗。
    Don't bold every proper noun or acronym.
16. 不要用“加粗标签 + 冒号”来复述本行内容（“**Performance:** Performance improved...”）。以句号结尾并补充新细节的加粗引导语是可以的。
    No bold label and colon that restates its line ("**Performance:** Performance improved..."). A bold lead-in that ends in a period and adds new detail is fine.
17. 标题用句子大小写。
    Sentence case headings.
18. 不用装饰性 emoji。
    No decorative emojis.
19. 用直引号。
    Straight quotes.
20. 不用聊天机器人套话（“I hope this helps!”“Let me know if...”）。
    No chatbot phrases ("I hope this helps!", "Let me know if...").
22. 不用夸奖或附和的开场白。直接回应。
    No praise or agreement openers. Respond directly.
23. 砍掉废话。“In order to”改成“to”。删掉“it is important to note that”。
    Cut filler. "In order to" becomes "to". Delete "it is important to note that".
24. 最多用一个模糊限定词：“may”。
    One hedge at most: "may".
25. 不要泛泛的结论。说出具体的计划或事实。
    No generic conclusions. State specific plans or facts.
26. 不用抽象比喻类名词：substrate、wedge、vector、nexus、primitive、harness、surface、scaffolding、paradigm、ratchet、north star、flywheel。用具体的词。
    No abstract metaphor nouns: substrate, wedge, vector, nexus, primitive, harness, surface, scaffolding, paradigm, ratchet, north star, flywheel. Use the concrete word.
27. 说它做什么，不说它给人什么感觉。点名机制或数字。砍掉那种放到别的项目文档里也原样成立的句子。
    Say what it does, not how it feels. Name the mechanism or the number. Cut a sentence that could appear unchanged in another project's docs.
28. 每句一个想法。读者需要回读的句子就拆开。
    One idea per sentence. Split a sentence the reader has to reread.
29. 用主动语态。点名施动者，除非施动者未知或无关紧要。
    Active voice. Name the actor unless it is unknown or doesn't matter.
30. 砍掉副词，或者换一个更有力的动词。给出数字。
    Cut adverbs or use a stronger verb. Give the number.
31. 用朴素的词：“use”，不用“utilize”或“leverage”。
    Use the plain word: "use", not "utilize" or "leverage".
32. 不用比喻、格言、拟人化的代码，或者在有字面说法可用时用比喻性的动词。
    No metaphor, aphorism, personified code, or figurative verb where a literal phrase exists.
33. 写完整的句子，带上冠词和动词。把箭头和缩写写全。
    Write whole sentences with their articles and verbs. Spell out arrows and abbreviations.
