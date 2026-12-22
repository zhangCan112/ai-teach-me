### 编写或修改技能
### Authoring or modifying a skill

**你负责这个技能的声音。**

**You own the skill's voice.**

1. 使用 **create-skill** 技能（Cursor 内置的、用于编写 SKILL.md 文件的技能）。
   Use the **create-skill** skill (Cursor's built-in for authoring SKILL.md files).
2. 验证技能：frontmatter 包含 `name` 和 `description`，引用的文件存在，跨技能链接可以解析。
   Validate the skill: frontmatter has `name` and `description`, referenced files exist, cross-skill links resolve.
3. 结构性的写测试用例。主观性的跳过。
   Test cases if structural. Skip if subjective.
4. 运行 **发起 PR** 剧本。
   Run **Opening a PR**.

拿不准就删。只保留能改变决策的文字。直接说要做的事，略去原因。只有当规则缺了原因会让人困惑时才解释。语气与范围相称。按 **encode-lessons-in-structure** 原则技能，指向结构性来源（类型、README、配置）。按路径委托给其他技能。不要重复复述。一个你反复碰到却没被收录的工作流 → 提议新技能。

When in doubt, delete. Keep only prose that changes a decision. Tell it to do the thing and skip the reason. Explain only when the rule is confusing without one. Match tone to scope. Point at structural sources (types, READMEs, config) per the **encode-lessons-in-structure** principle skill. Delegate to other skills by path. Don't restate. A workflow you keep hitting but isn't captured → propose a new skill.

**回复（Reply）：** 技能概述、关键设计决策、验证说明。

**Reply:** summary of the skill, key design decisions, validation notes.
