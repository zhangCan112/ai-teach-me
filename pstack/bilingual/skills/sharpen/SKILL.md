---
name: sharpen
description: "Make a task deeper, not bigger, then rewrite the prompt. Use for /sharpen."
# description（中文）：让任务更深，而不是更大，然后重写提示词。用于 /sharpen。
disable-model-invocation: true
---

我想要这个任务更深，而不是更大。重写之前，先做四件事：

I want a deeper version of this task, not a bigger one. Before rewriting it, do four things:

1. 说出这个领域的顶尖专业人士在这里会做什么、而我并没有要求的事。
   Say what a top professional in this field would do here that I'm not asking for.
2. 点出他们会从哪些最原始的材料入手，而不是用已经为我消化好的东西。
   Name the rawest material they would start from instead of what has already been digested for me.
3. 点出他们会使用的具体方法和工具。
   Name the specific methods and tools they would use.
4. 说出除了你和我之外，还有什么能证明结果是对的。
   Say what, other than you or me, would show the result is right.

然后重写我的提示词，就按这个来要求。

Then rewrite my prompt to ask for exactly that.

让重写后的提示词要求 agent：凡是实验能定夺的选择，都先做原型，并根据观察到的结果推荐一个选项。实验无法定夺的产品选择或偏好选择，留给我来定。

Have the rewritten prompt ask the agent to prototype any choice an experiment can settle and recommend an option based on what it observed. Leave product or preference choices that no experiment can settle for me to make.
