# NOTES · PStack 课程

## 用户需求与本期约定（2026-12-18）
- 用户口述原话整理："去搜索土豆岛姐的 PStack，GitHub 上可能有仓库。了解什么是 PStack，做一个学习文档和学习课程。后面我离线，不要再问我具体问题。学习需求：1. 学习他的 Piecebag 思路；2. 真正逐个学习他的提示词，分析提示词里到底教了什么，学会他的思路和思想。"
- 语音更正：**土豆岛姐 → 土豆姐**（Lauren Tan / @poteto）。
- **Piecebag → Playbook**：对 pstack 仓库、noodle 仓库全文检索 `piecebag / piece bag / piece-bag` 均为 0 命中；pstack 的核心概念是 22 个 Playbook，且发音与上下文吻合。课程按"Playbook 思路"展开，并在 README 与第 2 课开头明确说明这一判读。
- 用户离线 → 一次交付完整课程（学习文档 + 9 课 + 速查参考 + 术语表），不设"等你回答后再继续"的阻塞点；课中练习均带自评标准。

## 用户偏好（继承自工作区根 NOTES.md）
- 中文教学，术语中英对照；理论先行——先懂原理，再读细节，最后动手。
- 用户对 TypeScript / agent 框架"都知道一些"：不必从零讲编程，也别假设精通。
- 工作区惯例（同 `gstack/`、`icm/`）：**每门课程独立子目录**，自带 MISSION/RESOURCES/NOTES/assets/lessons/reference/learning-records，不改动根目录 dsh 课程与其他目录。
- 小测规范：选项等长、正确项位置分散、点击即反馈、解析带出处链接。

## 来源与基线
- 一手底本：`backnotprop/pstack` 镜像（2026-12-17 同步，v0.15.51）克隆到临时目录逐文件阅读；上游 `cursor/plugins/pstack` 同日核对 `plugin.json` 版本为 0.15.51。
- 镜像与上游差异：镜像把部分 Cursor 专有措辞改写为 harness 中立（见镜像 README 的 "What this mirror changes"）；本课程引用时以上游路径给出链接，引用原文以两版共有的句子为主。
- 土豆姐公开推文：原文通过 `ythx-101.github.io/lauren-tan-ai`（99 条索引）与 `vintlin.com/posts/poteto-recent-tweets-analysis`（2026-10~12 推文拆解）转引，原帖链接为 `x.com/poteto/status/...`；标注为"二手整理"。未直接访问 X。
- 版本敏感数字（v0.15.51）：60 个 skill 目录 = 24 原则 + 36 功能技能；59 个设 `disable-model-invocation: true`（仅 `setup-pstack` 例外）；22 个 playbook；2 个子代理（`poteto-agent`、`comment-sicko`）；10 章 guide。模型默认值随版本变化，课程只作为"示例"引用。
- 注意：pstack 与 Linux 的 `pstack`（打印进程栈）命令无关。

## 课程设计地图（9 课）
1. `0001-what-is-pstack` —— 问题、命题、五层架构、数字与边界
2. `0002-playbook-thinking` —— **Playbook 思路**（核心需求 1）：为什么、解剖、十条设计动作
3. `0003-poteto-mode-router` —— 路由器提示词精读：Non-negotiables / Principles / Autonomy / Subagents / Writing / Playbooks
4. `0004-lauren-prompt-craft` —— 土豆姐公开提示词心法逐条解码（核心需求 2 的上半）
5. `0005-build-playbooks-decoded` —— 建造类 playbook 逐个精读：Bug fix / Perf / Hillclimb / Feature / Refactoring / Prototype / Visual parity / 取证
6. `0006-understand-and-design-skills` —— 理解与设计类技能逐个精读：how/why/teach/recall/ketchup/sharpen/reframe/in-your-own-words/architect/arena/swarm/interrogate/blast-radius/figure-it-out
7. `0007-verify-ship-and-cleanup` —— 验证、交付与清理类技能精读（核心需求 2 的下半）
8. `0008-principles-24` —— 24 条原则：可纠偏的词汇表
9. `0009-trust-loops-and-capstone` —— 信任、过夜循环、多代理分离，以及终课产出

参考文档（`reference/`）：
- `0001-pstack-handbook.html` 学习文档总纲
- `0002-playbook-handbook.html` 22 个 playbook 逐个精读
- `0003-prompt-atlas-skills.html` 36 个功能技能 + 2 子代理 + worker.md + prompting.md 逐个精读
- `0004-principles-24.html` 24 原则卡片
- `0005-lauren-prompts-decoded.html` 公开提示词逐条解码
- `0006-glossary.html` 术语速查

## 课中进度
- 2026-12-21：第 1 课完成，用户自述 HTML 完整小测全对（见 learning-records/0002）。
- 2026-12-21：第 2 课（Playbook 思路）完成，用户自述随堂练习全对（见 learning-records/0003）。
- 2026-12-22：第 3 课（路由器提示词精读）完成（见 learning-records/0004）。用户要求补一节"24 条原则的具体含义与来源"的课，并点名看不懂"基础原则""第一性原则"（= Foundational Thinking、Redesign from First Principles）→ 新建 **专题课 A**：`lessons/0003b-principles-24-explained.html`（逐条精讲 + 三层来源 + noodle 前身对照），已讲完一遍（用户未回随堂小测，直接进入下一课；小测与 6 个情景练习仍可回头补，不当作已掌握）。
- 2026-12-22：进入主线第 4 课（土豆姐的提示词心法）；本课结束有改写工坊，作业可作为"是否真的会用五要素"的证据。用户未回第 4 课随堂练习即进入下一课——第 4 课**未记为已掌握**；下次可借第 5 课或复习时回插一道五要素/留白的检索题。
- 2026-12-22：第 5 课（建造类 playbook 逐个精读）完成，4 道选择题全对（Q1 B、Q2 C、Q3 D、Q4 A；见 learning-records/0005）；开放情景题未作答。进入第 6 课（理解、对齐与设计技能）。

## 全文双语精读版（2026-12-22 交付）
- 用户要求把 pstack 技能集全部正文与原则译为中英双语 Markdown（一行中文、一行英文），放在当前项目下。交付于 `pstack/bilingual/`，入口 `bilingual/INDEX.md`。
- 底本：上游 `cursor/plugins` 提交 `559923e0c8236ab1ca43d0ccf56a634248053548`（2026-12-22 抓取，`plugin.json` 仍为 0.15.51），区别于课程此前使用的 `backnotprop/pstack` 镜像（镜像的 `MIRROR.md`、`SYNC-LOG.md`、`docs/harness/antigravity.md` 不在上游，未收录）。
- 规模：上游 `pstack/` 117 个正文 Markdown（约 7.36 万英文词）逐文件镜像对译；不含 `skills/statechart/scripts/test/**/report.md` 43 个自动生成测试夹具。`docs/guide/images/` 6 张插图与 `configuration.example.yaml` 原样复制以保链接可用。
- 规范：`bilingual/TRANSLATION-GUIDE.md`（中文在前、英文原文逐字在后；标题成对；列表项内双语；表格单元格 `中文<br>English`；frontmatter 原样并加 `# description（中文）：` 注释；代码原样，自然语言 `text` 围栏内成对翻译）。校验：`python bilingual/tools/validate_bilingual.py --source <上游 pstack 快照目录>`（或环境变量 `PSTACK_SOURCE`；英文原行逐行对应 + 中文配对 + 覆盖量）。

## 原则来源的新材料（2026-12-22 研究）
- 已对 `backnotprop/pstack` 镜像执行 `git fetch --unshallow`（135 个提交），按同步快照看原则出现时间：初始 2026-05-26 快照 19 条；2026-08-19（0.2.0→0.14.1）多 model-the-domain、sequence-verifiable-units；2026-09-14（0.14.1→0.15.2）多 attack-the-premise、test-behavior-not-implementation；2026-10-04（e43c7ee，≈0.15.9）多 explain-the-number。镜像提交是批量同步，日期只能读作"不晚于该快照"。
- 前身 `poteto/noodle` 的 `brain/principles/`（2026-03-19 快照）有 16 个文件：14 条原样延续；`serialize-shared-state-mutations` 改向为 `separate-before-serializing-shared-state`（从"先上锁"变成"先分离"）；`cost-aware-delegation` 被淘汰（并入 guard-the-context-window 与委派纪律）。pstack 另有 9 条不见于 noodle 快照（4 条在首个 pstack 快照已有：laziness-protocol、minimize-reader-load、build-the-lever、type-system-discipline；5 条后续加入）。
- 公开转引（ythx #79，X 2026-10-14）：这些原则大多提炼自她当年纠正 agent 的会话，每条 10–20 行；Attack the Premise 受 @VictorTaelin 启发。PR cursor/plugins#1249（2026-11-16）缩短了 14 条原则。
- 中文规范译名（专题课 A 起用）：Foundational Thinking = 根基思维；Redesign from First Principles = 从第一性原理重新设计；其余见 GLOSSARY.md 的 24 原则译名表。

## 教学提示（给下一轮接手的老师）
- 用户若带回终课作业（自己的 5 行提示词 / 自创 playbook / 取舍清单），优先按终课自评表逐条反馈，再决定下一轮是做"真实项目里跑一次 bug-fix playbook"还是"读 pstack 新版 diff"。
- pstack 更新极快：下一轮先 `git pull` 镜像并对照上游 `plugin.json` 版本；先看 `docs/guide/10-recipes-and-pitfalls.md` 与 `poteto-mode/SKILL.md` 改了什么。
- 用户特别在意"提示词里到底教了什么"：后续任何新材料都优先给"原文摘录 + 它教了什么 + 出处"三件套，不做泛泛概括。
