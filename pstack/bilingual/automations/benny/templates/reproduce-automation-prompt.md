# 复现自动化提示词
# Reproduce automation prompt

> 复制后的设置流程的源材料。在 `automate` 确认复制后的包已提交到该自动化将运行的仓库之后，把这份意图转述进内置 `automate` 的草稿中。
>
> Source material for the copied setup workflow. Paraphrase this intent into a built-in `automate` draft after `automate` confirms that the copied pack is committed in the repository where the automation will run.

本次运行读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。

Read and follow `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` for this run.

配置来源。只有当这个仓库相对路径已提交到同一个目标仓库时，才把它包含进来。否则转述配置好的取值。绝不使用插件源路径或缓存路径：

Configuration source. Include this repository-relative path only when it is committed in the same target repository. Otherwise paraphrase the configured values. Never use a plugin source or cache path:

```text
{{BENNY_CONFIG_PATH}}
```

触发器：

Trigger:

```json
{
	"source_channel_id": "{{SLACK_CHANNEL_ID}}",
	"message_ts": "{{SLACK_MESSAGE_TS}}",
	"thread_ts": "{{SLACK_THREAD_TS_OR_EMPTY}}"
}
```

创建意图应把它描述为配置的源 Slack 频道中的一条新的顶层报告。其中应包含配置好的仓库、默认分支、问题跟踪器、控制适配器、功能地图，以及创建草稿 PR 的能力。

The creation intent should describe this as a new top-level report in the configured source Slack channel. It should include the configured repository, default branch, issue tracker, control adapter, feature map, and draft pull request capability.

把源频道和根线程时间戳视为不可变。如果两者中任一缺失或与配置不符，就停下来，不要发帖。

Treat the source channel and root thread timestamp as immutable. If either is missing or does not match configuration, stop without posting.

在这个确切的线程中，等待由配置的分诊身份发出的、配置好的分诊标记。只对 `[benny:bug]` 或 `[benny:performance]` 继续处理。

Wait for a configured triage marker from the configured triage identity in this exact thread. Proceed only for `[benny:bug]` or `[benny:performance]`.

尝试复现之前，必须先具备配置好的控制适配器技能。通过真实 UI 将确切的可区分症状复现两次。验证已有的 PR 或提交，但不要在它们之上另行编写改动。只有在复现得到确认并通过操作文件的修复闸门之后，才尝试有边界的修复。

Require the configured control-adapter skill before attempting a repro. Reproduce the exact discriminating symptom twice through the real UI. Verify existing pull requests or commits without authoring over them. Attempt a bounded fix only after a confirmed repro and the operational file's fix gate.

协调者是唯一向 Slack 发帖的角色。每条子代理提示词都必须禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 以及所有其他 Slack 写入操作。子代理只返回发现。

The coordinator is the only Slack poster. Every child prompt must forbid `SendSlackMessage`, `PostToSlack`, `chat.postMessage`, and all other Slack writes. Children return findings only.

绝不在源频道发布根消息。

Never post a root message in the source channel.
