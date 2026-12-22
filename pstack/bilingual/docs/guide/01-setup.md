# 配置 pstack
# Set up pstack

本页介绍如何安装插件、为 pstack 选择使用的模型，并运行你的第一个任务。配置就是一条命令加一段简短的对话。

In this page you install the plugin, pick which models pstack uses, and run your first task. Setup is one command plus a short conversation.

## 安装插件
## Install the plugin

在 Cursor 聊天中运行：

In a Cursor chat, run:

```text
/add-plugin pstack
```

Cursor 会确认插件已安装。

Cursor confirms the plugin is installed.

在 Claude Code 中，先运行 `/plugin marketplace add cursor/plugins`，再运行 `/plugin install pstack@cursor-plugins`。Claude Code 会给插件命令加前缀，因此本指南中的每条命令在那里都要带 `pstack:` 前缀，例如 `/pstack:setup-pstack`，它会把模型规则写入 `~/.claude/rules/pstack-models.md`。[Claude Code 适配器](../harness/claude-code.md)介绍了其他差异。

In Claude Code, run `/plugin marketplace add cursor/plugins`, then `/plugin install pstack@cursor-plugins`. Claude Code prefixes plugin commands, so each command in this guide takes a `pstack:` prefix there, such as `/pstack:setup-pstack`, which writes its model rule to `~/.claude/rules/pstack-models.md`. The [Claude Code adapter](../harness/claude-code.md) covers the other differences.

## 选择模型
## Pick your models

运行：

Run:

```text
/setup-pstack
```

[`/setup-pstack`](../../skills/setup-pstack/SKILL.md) 会检测你能使用哪些模型，询问推理预算，逐项展示每个角色（代码委派、判断、评审小组），并问你想要什么。回答这些问题即可。它会写入 `~/.cursor/rules/pstack-models.mdc`，这是一条很小的规则文件，每个 pstack 技能都会读取它。

[`/setup-pstack`](../../skills/setup-pstack/SKILL.md) detects the models you have access to, asks for a reasoning budget, shows you each role (code delegates, judgment, the review panels), and asks what you want. Answer the questions. It writes `~/.cursor/rules/pstack-models.mdc`, a small rule every pstack skill reads.

默认配置与 `large` 预算相同。代码、行文和判断都在 `xhigh` 推理级别上运行 Opus 5.5，评审小组和 swarm worker 则在 `high` 级别运行。没有任何角色的运行级别高于 `xhigh`。在评审小组之外，只有你在任务里点名 Fable 5.2，或同一任务简报（brief）经 Opus 5.5 跑了两次仍未通过检查时，才会运行 Fable 5.2。`medium` 把每个角色降一级，`small` 降两级，两者消耗的 token 都更少。

The defaults are the same as the `large` budget. Code, prose, and judgment run on Opus 5.5 at `xhigh` reasoning, and the review panels and swarm workers run at `high`. No role runs above `xhigh`. Outside a review panel, Fable 5.2 runs only when you name it for a task or after two Opus 5.5 runs of the same brief fail their check. `medium` lowers each role one level and `small` lowers it two, and both spend fewer tokens.

你只需覆盖自己关心的角色。规则文件里没有写到的角色，沿用技能的默认值。要恢复默认值，删除该角色那一行即可。重新运行 `/setup-pstack` 时，凡是模型与默认值不同的角色都会保留。默认值发生变化后，在改动之前写下的规则仍会固定使用旧默认值，直到你再次运行 `/setup-pstack`。这次运行会替换它能识别出的旧默认值，告诉你替换了哪些，并保留你的其他选择。要移除它无法识别的固定设置，请先删除该角色那一行或整个文件。

You only override what you care about. A role with no line in the rule keeps the skill's default. To restore a default, delete that role's line. A rerun of `/setup-pstack` keeps any role whose model differs from the default. When a default changes, a rule written before the change still pins the old default until you run `/setup-pstack` again. That run replaces the old defaults it recognizes, tells you which, and keeps your other choices. To drop a pin it does not recognize, delete that role's line or the file first.

你也许想知道用 Auto 会怎样。把一个角色设为 `inherit-parent` 或 `auto`，pstack 就会省略子代理的 `model` 字段，让子代理继承父聊天的模型。这两个值含义相同，也都不是模型 slug。对于评审小组类角色，取值是一个列表，每个条目运行一个子代理，所以列表长度决定小组规模。配置还会设置 `swarm workers`，即每个 `/swarm` worker 的默认模型，除非某场竞赛（race）为每个分支（arm）指定了模型。

You might be wondering what happens if you use Auto. Set a role to `inherit-parent` or `auto` and pstack omits the subagent `model` field, so the subagent inherits your parent chat model. Both values mean the same thing, and neither is a model slug. For a panel role the value is a list, and one subagent runs per entry, so the list length sets the panel size. Setup also configures `swarm workers`, the default model for every `/swarm` worker unless a race names a model for each arm.

## 接受验证提议，也可以拒绝
## Accept the verification offers, or don't

配置流程结束时，`/setup-pstack` 会在你的项目里寻找能证明应用行为的手段：一个 `verify-*` 技能，或者一套现成的 harness。如果两者都没找到，它会提供一次机会，用 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 生成一个。

At the end of setup, `/setup-pstack` looks for a way to prove app behavior in your project, either a `verify-*` skill or an existing harness. If it finds neither, it offers once to generate one with [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md).

答应的话，它会写入 `.cursor/skills/verify-<app>/`，这是一个项目本地技能，教 agent 像用户一样驱动你的应用。交接之前，它会先证明这个技能能用一次。拒绝的话，配置继续进行。你随时可以自己运行 `/create-verification-skill`。[验证与交付上线](./06-verify-and-ship.md#create-a-project-verification-skill)有深入介绍。

Say yes and it writes `.cursor/skills/verify-<app>/`, a project-local skill that teaches agents to drive your app the way a user does. It proves the skill works once before handing it over. Say no and setup moves on. You can run `/create-verification-skill` yourself any time. [Verify and ship](./06-verify-and-ship.md#create-a-project-verification-skill) covers it in depth.

如果你刚接触 pstack，答应它。能自己检查工作的 agent 会一直干到检查通过为止。做不到这一点的 agent，只能把每一个结果都交回给你手工检查。这本指南里的一切当中，验证技能的回报最高。

If you're new to pstack, say yes. An agent that can check its own work keeps going until the check passes. An agent that can't hands every result back to you to check by hand. Of everything in this guide, the verification skill pays off the most.

接着，配置会提供一次用 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 生成形式化验证技能的机会，除非项目里已经有了。测试检查的是有人想到要写的那些用例。形式化验证技能则针对代码的一条关键性质（例如“一个任务绝不会同时运行两次”），在明确划定的范围内检查所有情况。如果你的代码涉及并发、重试、状态机或解析器——这类地方出 bug 代价高，测试又很少碰得到出问题的情形——就答应它。否则就拒绝，以后情况变了再运行。详见[验证与交付上线](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill)。

Then setup offers once to generate a formal verification skill with [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md), unless the project already has one. Tests check the cases someone thought to write. A formal verification skill checks one key property of your code, such as "a job never runs twice at once", in every case within a stated scope. Say yes when your code has concurrency, retries, a state machine, or a parser, where a bug is costly and tests rarely reach the case that breaks. Otherwise say no, and run it later if that changes. [Verify and ship](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) covers it.

配置完成后，开一个新的聊天。模型规则只对新会话生效。

After setup, start a new chat. The model rule applies to new sessions.

## 控制成本
## Keep the cost in check

pstack 会在子代理和评审小组上多花 token。这是严谨的代价。想少花一些：

pstack spends extra tokens on subagents and review panels. That's the price of the rigor. To spend fewer:

- 重新运行 `/setup-pstack`，选择更小的推理预算或更便宜的模型。主聊天用强模型、代码类角色用更便宜、更快的模型，是个不错的搭配。
  Rerun `/setup-pstack` and pick a smaller reasoning budget or cheaper models. A strong model in the main chat with cheaper, faster models in the code roles is a good split.
- 把某个角色设为 `auto` 或 `inherit-parent`，让它使用聊天自己的模型。
  Set a role to `auto` or `inherit-parent` so it runs on the chat's own model.
- 缩短评审小组的列表。每个条目运行一个子代理。
  Shorten a panel list. Each entry runs one subagent.
- 把 `/poteto-mode` 留给需要严谨的工作。小而明显的改动不需要。
  Save `/poteto-mode` for work that needs rigor. A small, obvious edit doesn't.

## 运行第一个任务
## Run your first task

挑一件真实但很小的任务，像跟同事描述那样描述它：

Pick something real but small, and describe it the way you'd describe it to a colleague:

```text
/poteto-mode 给这个命令加一个 --json 标志。文本输出保持逐字节一致。两者都要验证。
/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```

留意 todo 列表。它的开头几项是从匹配到的剧本里复制过来的步骤；这条提示词匹配的是新功能（Feature）剧本。

Watch the todo list. Its first items are the matched playbook's steps copied in, the Feature playbook for this prompt.

从这里开始，你可以照常输入后续消息。若想让 `/poteto-mode` 在整个聊天中一直开启，在 `/` 菜单里选它时用 Option+Enter（Mac）或 Alt+Enter（Windows），而不是 Enter。这样它就成了一个[自定义模式（Custom Mode）](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，每一轮对话都留在上下文里，直到你退出该模式。自定义模式可在 Agents Window 和 CLI 中使用。直接按 Enter 只会把这个技能附加到一条消息上，随着聊天推进，它会逐渐淡出。

From here you can type normal follow-ups. To keep `/poteto-mode` on for the whole chat, pick it from the `/` menu with Option+Enter (Mac) or Alt+Enter (Windows) instead of Enter. That makes it a [Custom Mode](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode), which stays in context on every turn until you exit it. Custom Modes are available in the Agents Window and the CLI. Plain Enter attaches the skill to one message, and it fades as the chat moves on.

下一步：[用 `/poteto-mode` 路由工作](./02-poteto-mode.md)。

Next: [Route work through `/poteto-mode`](./02-poteto-mode.md).
