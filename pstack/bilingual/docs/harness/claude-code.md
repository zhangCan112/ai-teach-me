# 在 Claude Code 中使用 pstack
# pstack in Claude Code

pstack 技能用的是 Cursor 里的名字。在 Claude Code 中，每个会话读一次本文件，然后用下面的表把技能中的每个 Cursor 名称映射过去。`<pstack>` 指存放 `skills/` 和 `docs/` 的文件夹。如果某个 Cursor 字段在表里没有对应行，就丢掉它，并说明这一点。绝不要传入工具 schema 拒绝的字段或值。

pstack skills use Cursor names. In Claude Code, read this file once per session, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

## 工具
## Tools

| Cursor 侧<br>Cursor | Claude Code 侧<br>Claude Code |
| --- | --- |
| `Task` 工具<br>`Task` | `Agent` 工具<br>`Agent` |
| `AskQuestion`<br>`AskQuestion` | `AskUserQuestion`。在 `-p` 模式下它不存在，所以用纯文本提问。<br>`AskUserQuestion`. In `-p` mode it is absent, so ask in plain text. |
| 打开 todo 列表，或把步骤复制进 todolist 工具<br>Open a todolist, or copy steps into the todolist tool | 如果会话提供 `TodoWrite`，就用它。否则把列表留在回复里，每个阶段更新一次。<br>Use `TodoWrite` if the session offers it. Otherwise keep the list in your reply and update it at each phase. |
| 运行另一个 pstack 技能（`/name` 或“**name** 技能”）<br>Run another pstack skill (`/name` or "the **name** skill") | `Read` `<pstack>/skills/<name>/SKILL.md` 并照做。`Skill` 工具会拒绝大多数 pstack 技能。当你让用户输入它时，写成 `/pstack:<name>`。<br>`Read` `<pstack>/skills/<name>/SKILL.md` and follow it. The `Skill` tool refuses most pstack skills. When you tell the user to type it, write `/pstack:<name>`. |
| `Grep`、`Glob`<br>`Grep`, `Glob` | 会话里没有 `Grep` 或 `Glob` 时，用带 `rg` 的 `Bash`。<br>`Bash` with `rg` when the session has no `Grep` or `Glob`. |

## 子代理字段
## Subagent fields

| Cursor 侧<br>Cursor | Claude Code 侧<br>Claude Code |
| --- | --- |
| `subagent_type: generalPurpose`（通用型）<br>`subagent_type: generalPurpose` | `subagent_type: "general-purpose"`（通用型）<br>`subagent_type: "general-purpose"` |
| `poteto-agent`、`comment-sicko` 两个子代理<br>`poteto-agent`, `comment-sicko` | `pstack:poteto-agent`、`pstack:comment-sicko` 两个子代理<br>`pstack:poteto-agent`, `pstack:comment-sicko` |
| `poteto-agent` 文件里的 `model:` 行<br>The `model:` line in `poteto-agent`'s file | 它里面是 Cursor 的模型 slug。每次调用 `Agent` 派生 `pstack:poteto-agent` 时，都按“模型”表映射并传入 `model` 和 `effort`，让那个 slug 永远不会到达 API。<br>It holds a Cursor slug. Pass `model` and `effort` on every `Agent` call that spawns `pstack:poteto-agent`, mapped with the Models table, so that slug never reaches the API. |
| `readonly: true`<br>`readonly: true` | `subagent_type: "Explore"`。它保留 `Bash`，所以任务简报里还要写上“不要编辑文件”，事后你再检查 `git status`。<br>`subagent_type: "Explore"`. It keeps `Bash`, so the brief also says "do not edit files", and you check `git status` afterward. |
| `readonly: false`<br>`readonly: false` | `general-purpose`。它会保留会话的 MCP 服务器。<br>`general-purpose`. It keeps the session's MCP servers. |
| `environment: "cloud"`<br>`environment: "cloud"` | `isolation: "worktree"`。要指明 worker 检出的是哪个分支或提交。<br>`isolation: "worktree"`. Name the branch or commit the worker checks out. |
| `environment: "local"`<br>`environment: "local"` | 省略。<br>Omit. |
| `cloud_base_branch: <b>`<br>`cloud_base_branch: <b>` | 告诉 worker 先检出 `<b>`。<br>Tell the worker to check out `<b>` first. |
| `run_in_background: true`<br>`run_in_background: true` | 省略。子代理默认在后台运行，完成时会通知你。<br>Omit. Subagents run in the background by default and notify you when they finish. |
| `resume`<br>`resume` | 派生一个新 agent，把之前的结果粘贴进它的任务简报。<br>Spawn a new agent and paste the earlier result into its brief. |
| `file_attachments`<br>`file_attachments` | 在任务简报里列出这些路径。<br>List the paths in the brief. |

## 模型
## Models

| Cursor 侧<br>Cursor | Claude Code 侧<br>Claude Code |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`，例如 `claude-opus-5-5-xhigh`<br>`claude-<family>-<version>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh` | `model: "opus"` 和 `effort: "xhigh"`。`model` 只接受 `opus`、`sonnet`、`haiku`、`fable`。去掉 `-fast`。<br>`model: "opus"` and `effort: "xhigh"`. `model` takes only `opus`, `sonnet`, `haiku`, `fable`. Drop `-fast`. |
| `gemini-*` 或其他非 Claude 的 slug<br>A `gemini-*` or other non-Claude slug | 省略 `model`，让 agent 运行在会话模型上，并说明这一点。<br>Omit `model` so the agent runs on the session model, and say so. |
| `auto` 或 `inherit-parent`<br>`auto` or `inherit-parent` | 省略 `model`。<br>Omit `model`. |
| `pstack-models.mdc` 规则，即 `~/.cursor/rules/pstack-models.mdc`<br>The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | `~/.claude/rules/pstack-models.md`。Claude Code 会把它加载进每个新会话，所以它的角色行已经在上下文里了。如果不在，就读这个文件。如果文件或该角色的行缺失，就用技能的默认 slug。<br>`~/.claude/rules/pstack-models.md`. Claude Code loads it into every new session, so its role lines are already in context. If they are not, read the file. If the file or the role's line is missing, use the skill's default slug. |
| 角色取值 `<model> <effort>`，例如 `opus high`<br>A role value `<model> <effort>`, such as `opus high` | `model: "opus"` 和 `effort: "high"`。<br>`model: "opus"` and `effort: "high"`. |

## 配置 setup-pstack
## setup-pstack

Claude Code 会把 `~/.claude/rules/` 里的每个 `.md` 文件加载进每个新会话，所以 `setup-pstack` 把它的规则写在那里。照它的步骤做，但有以下改动：

Claude Code loads every `.md` file in `~/.claude/rules/` into each new session, so `setup-pstack` writes its rule there. Follow its steps with these changes:

- 探测。探测到的模型是 `Agent` 工具 schema 列出的那些 `model` 值，每个都配上其 `effort` 取值中的一个档位。真实模型写成 `<model> <effort>`，例如 `opus xhigh`。effort 是最后一个 token，所以预算那一步可以照原文执行。
  Detect. The detected models are the `model` values that the `Agent` tool schema lists, each with an effort from its `effort` values. Write a real model as `<model> <effort>`, such as `opus xhigh`. The effort is the last token, so the budget step works as written.
- 默认值。用上面的行映射每个默认 slug：`claude-opus-5-5-xhigh-fast` 对应 `opus xhigh`，`claude-opus-5-5-high-fast` 对应 `opus high`，`claude-fable-5-2-high` 对应 `fable high`，`gemini-4-neon-xhigh` 对应 `inherit-parent`。
  Defaults. Map each default slug with the rows above: `claude-opus-5-5-xhigh-fast` is `opus xhigh`, `claude-opus-5-5-high-fast` is `opus high`, `claude-fable-5-2-high` is `fable high`, and `gemini-4-neon-xhigh` is `inherit-parent`.
- 写入。写 `~/.claude/rules/pstack-models.md`，不加 frontmatter，然后写注释行、`# budget` 行，以及按第 5 步给每个角色写一行。覆盖整个文件。绝不要把角色行放进 `CLAUDE.md` 或 `AGENTS.md`。
  Write. Write `~/.claude/rules/pstack-models.md` with no frontmatter, then the comment lines, the `# budget` line, and one line per role from step 5. Overwrite the whole file. Never put the role lines in `CLAUDE.md` or `AGENTS.md`.

## 路径
## Paths

| Cursor 侧<br>Cursor | Claude Code 侧<br>Claude Code |
| --- | --- |
| 技能目录：`.cursor/skills/`、`~/.cursor/skills/`<br>`.cursor/skills/`, `~/.cursor/skills/` | 技能目录：`.claude/skills/`、`~/.claude/skills/`<br>`.claude/skills/`, `~/.claude/skills/` |
| 插件目录与清单：`~/.cursor/plugins/`、`.cursor-plugin/plugin.json`<br>`~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | 插件目录与清单：`~/.claude/plugins/`、`.claude-plugin/plugin.json`<br>`~/.claude/plugins/`, `.claude-plugin/plugin.json` |
| `.cursor/rules/*.mdc`，始终生效的规则<br>`.cursor/rules/*.mdc`, always-applied rules | `CLAUDE.md`，没有 `CLAUDE.md` 时用 `AGENTS.md`。Claude Code 从不读取 `.mdc` 文件。模型规则是例外。见“模型”一节。<br>`CLAUDE.md`, or `AGENTS.md` when no `CLAUDE.md` exists. Claude Code never reads `.mdc` files. The model rule is the exception. See Models. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>`<br>`https://github.com/cursor/plugins/blob/main/pstack/<path>` | 该文件存在时用 `<pstack>/<path>`。插件自带技能、`docs/guide/` 和 `README.md`。读本地副本，绝不去抓取。用户需要链接时，把 URL 给他们。<br>`<pstack>/<path>` when that file exists. The plugin ships the skills, `docs/guide/`, and `README.md`. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| 位于 `~/.cursor/projects/<slug>/agent-transcripts/` 的转录本<br>Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.claude/projects/<slug>/<session>.jsonl`。slug 是工作区路径，把每个 `/` 和 `.` 换成 `-`，所以 `/Users/you/proj` 就是 `-Users-you-proj`。直接位于该文件夹下的最新 `.jsonl` 就是当前会话。它的 `<session>/subagents/` 文件夹存放子代理转录本。只读本工作区的文件夹。<br>`~/.claude/projects/<slug>/<session>.jsonl`. The slug is the workspace path with each `/` and `.` changed to `-`, so `/Users/you/proj` is `-Users-you-proj`. The newest `.jsonl` directly in that folder is the current session. Its `<session>/subagents/` folder holds subagent transcripts. Read only this workspace's folder. |

## Cursor 独有的功能
## Cursor-only features

Claude Code 没有 Cursor Automations、Bugbot、Cursor cloud agents，也没有内置的 PR 工具。当某一步需要其中之一时，在回复里写一行 `Skipped in Claude Code: <step>. <reason>.`，然后继续下一步。不要停下、询问或重试。如果后面的步骤需要被跳过的步骤产出的东西，比如一个 URL 或一个密钥，就留一个占位符，并在那一行里点名说明。

Claude Code has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Claude Code: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor 侧<br>Cursor | Claude Code 侧<br>Claude Code |
| --- | --- |
| Cursor Automations：routines、`update_state` routine 调用、`api2.cursor.sh/automations` webhook、routine 唤醒，以及 `SendToUser` 密钥请求<br>Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | 写上那一行，然后跳过。<br>Skip with the line. |
| Bugbot<br>Bugbot | GitHub PR 上的 Bugbot 评论就是普通的评审讨论串，所以用该步骤给出的 forge 命令去分拣处理。当 PR 上没有 Bugbot 检查或评论时，跳过任何启动、等待或配置 Bugbot 的步骤。<br>Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents<br>Cursor cloud agents | `environment: "cloud"` 映射为 worktree，见“子代理字段”一节。跳过需要云 agent 本身的步骤，比如查询它的仪表盘状态或使用它自己的机器。<br>`environment: "cloud"` maps to a worktree, as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status or its own machine. |
| 内置 PR 工具<br>A built-in PR tool | 使用该步骤给出的 forge 命令，例如 `gh pr create`。这不算跳过，所以不要写那一行。<br>Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |
