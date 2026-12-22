---
name: principle-attack-the-premise
description: "Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it."
# description（中文）：当两个或更多共享同一前提的修复在同一道闸门上失败时使用。在写出下一个同样假设该前提的修复之前，先把前提写下来并直接检验它。
disable-model-invocation: true
---

# 攻击前提
# Attack the Premise

当两个或更多共享同一前提的修复在同一道闸门上失败时，要怀疑前提，而不是修复方案。

When two or more fixes that share one premise have failed the same gate, suspect the premise, not the fixes.

- 写下前提：每个失败的修复都默认了的那一句话。
  Write the premise down: the one sentence every failed fix assumed.
- 在下一个修复之前先检验它。找出一个如果前提为假就会得出不同结果的观察，并实际去做这个观察。看失败是如何分布的，而不只看失败有多大。
  Test it before the next fix. Find an observation that would come out differently if the premise were false, and make it. Look at how the failures are distributed, not only at how large they are.
- 如果证据与前提矛盾，就去找这些失败共同具有、而前提没有预料到的东西。如果总有某个部分落在吃亏的一侧，就去改变把它放到那里的东西，而不是加一套机制在事后收拾残局。
  If the evidence contradicts the premise, look for what the failures share that it did not predict. If one part always lands on the losing side, change what puts it there instead of adding a mechanism that cleans up after it.

在前提被写下来并经过检验之前，不要开始下一个修复。

Do not start the next fix before the premise is written down and tested.
