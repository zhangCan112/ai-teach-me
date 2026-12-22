# benny（自动化包）
# benny

benny 为你提供两个用于 Slack 问题报告的 Cursor 自动化。一个分诊每份报告，另一个复现已确认的缺陷，并可能准备一个小型草稿修复。

benny gives you two cursor automations for slack issue reports. one triages each report. the other reproduces confirmed bugs and may prepare a small draft fix.

本目录中的文件是休眠的设置与自动化源文件。它们不会作为斜杠技能出现。

the files in this directory are dormant setup and automation sources. they do not appear as slash skills.

## 设置步骤
## set it up

1. 让 Cursor 指向 [`FOR_AGENTS.md`](./FOR_AGENTS.md)，并指定目标仓库。
   point cursor at [`FOR_AGENTS.md`](./FOR_AGENTS.md) and name the target repository.
2. 让设置流程把整个目录合并到目标仓库的 `.cursor/automations/benny/`。它必须保留目标目录独有的文件，并在冲突时先审阅，而不是覆盖本地修改。
   let setup merge this whole directory into the target at `.cursor/automations/benny/`. it must preserve destination-only files and review conflicts instead of overwriting local edits.
3. 让设置流程在目标仓库的 `.cursor/settings.json` 中为共享依赖启用 pstack：
   let setup enable pstack in the target repository's `.cursor/settings.json` for shared dependencies:

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

4. 把用户自有的配置放在复制后的包之外，例如放在 `.cursor/benny/` 中。调整 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md)。
   keep user-owned configuration outside the copied pack, for example in `.cursor/benny/`. adapt [`configuration.example.yaml`](./templates/configuration.example.yaml) and [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md).
5. 在启用任一自动化之前，提交 `.cursor/settings.json`、`.cursor/automations/benny/` 以及任何不含密钥的配置。
   commit `.cursor/settings.json`, `.cursor/automations/benny/`, and any secret-free configuration before enabling either automation.
6. 审阅每个新自动化的草稿，或在编辑器中更新已有自动化。然后发送一条无害的测试报告，并核实源频道中的每条帖子都留在原线程内。
   review each new automation draft or update existing automations in their editors. then send a harmless test report and verify every source-channel post stays in the original thread.
