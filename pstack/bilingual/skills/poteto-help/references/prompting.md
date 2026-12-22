# 拟好提示词
# Word the prompt

提示词只需写明意图和判断完成的检查。步骤由剧本提供，所以几句平实的话胜过一份规格说明。

A prompt states the intent and the check for done. The playbook supplies the steps, so a few plain sentences beat a spec.

## 要写进去
## Put in

- 目标。说明哪里不对，或者用户想要什么。
  The goal. Say what is wrong or what the user wants.
- 完成检查。它能通过或失败。“把它做好一点”和一段时长都不是检查。
  The done check. It can pass or fail. "Make it better" and a duration are not checks.
- 要展示的证明。要求提供真实的命令输出、流程视频、存储值，或改动前后的数字。
  The proof to show. Ask for the real command output, a video of the flow, the stored value, or a before and after number.
- 用户已经掌握的信息。症状、复现步骤、日志或链接能让 agent 少做一次搜索。
  What the user already knows. A symptom, a repro step, a log, or a link saves the agent a search.
- 真实的约束条件。“repro first”“don't change any code yet”“zero behavior change”和“let me review before proceeding”每一条都会改变 agent 的行为。
  The real constraints. "repro first", "don't change any code yet", "zero behavior change", and "let me review before proceeding" each change what the agent does.

## 不要写进去
## Leave out

- 怎么做。说明要达到什么，给 agent 留出找到更好办法的空间。
  The how. Say what to achieve, and leave the agent room to find a better way.
- 技能或步骤清单。手写的顺序会遗漏或重排剧本原本保留的步骤。只有想覆盖某个选择时，才点名技能。
  A list of skills or steps. A hand-written order drops or reorders steps the playbook keeps. Name a skill only to override one choice.
- 用户对原因的猜测——要等 agent 复述问题之后再拿出来。说出的猜测会收窄搜索范围。
  The user's theory of the cause, until the agent restates the problem. A stated guess narrows the search.

## 先加载上下文
## Load the context first

- 面对杂乱无章的报告，先让 agent 在做任何事之前，用自己的话、用平实的英语复述底层问题。误读会在写任何代码之前暴露出来。
  For a noisy report, ask the agent to restate the underlying issue in its own words and in plain English before it does anything else. A misreading shows up before any code exists.
- 在新对话中，先用 `/recall` 回顾该主题早先的工作。旧对话里有新 agent 缺少的上下文。
  In a fresh chat, `/recall` earlier work on the topic. Old chats hold context that the new agent lacks.
- 修改不熟悉的代码之前，先用 `/how` 问清机制，再用 `/why` 问清原因。没有先追踪出模型的 agent，会在第一个看似合理的位置修补症状。
  Before a change to unfamiliar code, ask `/how` for the mechanics and `/why` for the reasons. An agent with no traced model fixes the symptom at the first plausible spot.
- 用 `/teach` 让 agent 为某个选择陈述理由，比如“说服我这样做修的是根因而不是症状”。论据比摘要更好核查。
  Ask `/teach` to make the case for a choice, as in "convince me it fixes the cause and not the symptom". A case is easier to check than a summary.

## 先设计，后计划
## Design before the plan

- 绝不要接受第一个设计。要求针对几个方案做原型，涉及 UI 时附上截图或视频，再根据证据来挑。
  Never take the first design. Ask for prototypes of a few options, with screenshots or videos for UI, and pick from the evidence.
- 让原型来回答悬而未决的问题。不要用对抗的方式审查抽象计划，因为审查者会凭空发明永远不会发生的风险。
  Let prototypes answer the open questions. Don't review an abstract plan adversarially, because reviewers invent risks that never happen.
- 对于共享包或 API，先要 README 或教程，再往回落到代码。这份文档就成了 agent 用来自检对照的目标。
  For a shared package or API, ask for the README or a tutorial first, then work back to the code. The doc becomes the target the agent checks itself against.
- 设计定下来之后再要计划。计划的每一步都以一项检查收尾。
  Ask for the plan only after the design is settled. Each step of the plan ends in a check.

## 简短跟进
## Follow up short

- 一旦对话里已经装着任务，“do it”“continue”和“keep going until done”就是完整的提示词。
  "do it", "continue", and "keep going until done" are whole prompts once the chat holds the task.
- 话题变了就先说“new task”。否则模式会把这条消息当成下一步。
  Start with "new task" when the subject changes. Otherwise the mode treats the message as the next step.

## 离开之前
## Before stepping away

- 说一句“im going to bed”或“im stepping away”，让 agent 不再提问。
  Say "im going to bed" or "im stepping away" so the agent stops asking.
- 把“完成”写成每轮迭代都能运行的检查，并把这一谓词交给 `/loop`。
  Write done as checks every iteration can run, and give `/loop` that predicate.
- 要求从明确指定的基线开一个全新的 worktree。
  Ask for a fresh worktree off a named base.
- 预先回答 agent 可能会停下来问的事，比如“don't ask me before committing”。
  Pre-answer what the agent would stop for, such as "don't ask me before committing".
- 要求留一份决策日志，供事后审计。
  Ask for a decision log to audit later.
- 给出退出条件：如“if you're truly stuck after a few hours, stop and write up why”。
  Give an exit: "if you're truly stuck after a few hours, stop and write up why".

## 一句话纠偏
## Steer in one line

- 复述目标：“i said the goal is to repro. i did not ask for a fix yet.”
  Restate the goal: "i said the goal is to repro. i did not ask for a fix yet."
- 点名原则：“apply prove it works. show me the real output, not the build log.”
  Name the principle: "apply prove it works. show me the real output, not the build log."
- 原则的名字之所以管用，是因为 agent 已经读过那条规则。它的回复会点名该规则改变了哪个决定。
  A principle name works because the agent already read the rule. Its reply names the decision the rule changed.
