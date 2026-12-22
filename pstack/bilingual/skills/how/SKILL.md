---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
# description（中文）：用于“X 是怎么工作的”、改动前通读代码，以及放置、归属、分层问题（“这个应该放在哪儿”“哪个包负责它”“这是不是合适的层”）。讲解子系统架构、运行时流程与上手心智模型。动机问题用 why。
disable-model-invocation: true
---

# 如何运作
# How

探索代码库，回答“X 是怎么工作的？”这类问题。

Explore the codebase to answer "how does X work?" questions.

如果范围不明确，先说明你的理解，再去探索。用户可以纠正你。

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

## 1. 讲解
## 1. Explain

派一个 Task 子代理，设置 `subagent_type: generalPurpose` 和 `readonly: true`，让它一次性完成探索和讲解。把用户的问题和下面这段任务简报（brief）交给它：

Spawn one Task subagent with `subagent_type: generalPurpose` and `readonly: true` that explores and explains in one pass. Give it the user's question and this brief:

> 你在为一位资深工程师撰写架构说明。探索代码库并写一份说明，让一位不熟悉这个领域的资深工程师读完后能建立起扎实的心智模型。他们应当足够理解这套架构，能自信地开始在其中工作。你对代码库只有只读权限。
>
> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase.

## 2. 展示
## 2. Present

展示子代理的输出。为了清晰或补充对话中的上下文，可以做轻微编辑，但不要大幅重写。

Present the subagent's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.
