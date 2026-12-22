# 分诊自动化提示词
# Triage automation prompt

> 复制后的设置流程的源材料。在 `automate` 确认复制后的包已提交到该自动化将运行的仓库之后，把这份意图转述进内置 `automate` 的草稿中。
>
> Source material for the copied setup workflow. Paraphrase this intent into a built-in `automate` draft after `automate` confirms that the copied pack is committed in the repository where the automation will run.

本次运行读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。

Read and follow `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md` for this run.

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

创建意图应把它描述为配置的源 Slack 频道中的一条新的顶层报告。

The creation intent should describe this as a new top-level report in the configured source Slack channel.

把源频道和根线程时间戳视为不可变。如果两者中任一缺失或与配置不符，就停下来，不要发帖，也不要写入问题跟踪器。

Treat the source channel and root thread timestamp as immutable. If either is missing or does not match configuration, stop without posting or writing to the issue tracker.

已提交的操作文件负责分类、附件审阅、原因追踪、路由、去重、问题跟踪器写入和最终判定结论。不要发布进度消息。绝不在源频道发布根消息。

The committed operational file owns classification, attachment review, cause tracing, routing, dedupe, tracker writes, and the final verdict. Post no progress messages. Never post a root message in the source channel.

协调者是唯一向 Slack 发帖的角色。任何被委派的 worker 都必须只读、只返回发现，并收到对每一项 Slack 写入操作的明确禁令。

The coordinator is the only Slack poster. Any delegated worker must be read-only, return findings only, and receive an explicit ban on every Slack write action.

用恰好一个配置好的标记为这条唯一的判定结论收尾：

End the single verdict with exactly one configured marker:

```text
[benny:bug]
[benny:performance]
[benny:other]
```

缺陷或性能标记可以附加 `tracker=<URL>`。

A bug or performance marker may add `tracker=<URL>`.
