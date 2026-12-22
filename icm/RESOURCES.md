# ICM（Interpretable Context Methodology）Resources

## Knowledge

- [论文: Interpretable Context Methodology: Folder Structure as Agentic Architecture（arXiv:2603.16021）](https://arxiv.org/abs/2603.16021)
  Van Clief & McDermott，2026-03，28 页 5 图 2 表，MIT。方法论的学术源头：用文件系统结构替代框架级编排。Use for: ICM 所有原理性论断的第一手出处（五层模型、四件替代工作、适用/不适用边界）。**第 1 课首选精读来源。**
- [ICM 方法论仓库 README](https://github.com/RinDig/Interpretable-Context-Methodology)
  比论文更实操：五个设计原则、五层上下文、阶段合同格式、15 条约定（CONVENTIONS）、三个示例工作区（script-to-animation / course-deck-production / workspace-builder）。Use for: 原理落地细节与"合同怎么写"。
- [icm-architect（Agent Skill，GitHub ~9.4k 星，MIT）](https://github.com/RinDig/icm-architect)
  把 ICM 方法做成可安装 skill 的实现：SKILL.md 含十条不变量、三原语（Sequence/Shelf/Catalog）、五种形态（Pipeline/Record library/Knowledge bundle/Context map/System map）、Build/Restructure 两模式、Walk Test 清单与护栏。Use for: 三原语/失忆测试/两模式的权威表述；附配套 Python 校验脚本（links.py / index.py / viz.py / quotes.py）。
- [SKILL.md 原文](https://github.com/RinDig/icm-architect/blob/main/SKILL.md)
  第 2–6 课的主教材。Use for: 十条不变量、模式流程、walk test 逐条表述。
- [references/core.md](https://github.com/RinDig/icm-architect/blob/main/references/core.md)
  72 行的细节库：五层表（含各层 token 区间）、合同格式全文示例、命名法（NN_kebab-name、下划线文件夹）、库规则（目录簿不放书/一事实一家/索引不手改/方法与实例分离）、8k 预算的膨胀处理。Use for: 写合同、裁决结构性争论时引用。
- [DeepWiki：RinDig/icm-architect](https://deepwiki.com/RinDig/icm-architect)
  仓库结构的自动导读。Use for: 快速定位 SKILL.md / references / templates / scripts 各文件分工。
- [hotskills.dev 上的 icm-architect 页面](https://hotskills.dev/skill/rindig-icm-architect/)
  各 Agent 客户端兼容性对照（Codex / Gemini CLI / Claude Code / Cursor / Copilot）。Use for: 动手课的安装位置速查。

## Wisdom (Communities)

- [Clief Notes（Skool 社区，作者本人运营）](https://www.skool.com/cliefnotes/)
  ICM 作者 Jake Van Clief 的社区，icm-architect 发布帖在此。Use for: 向作者与早期使用者提问、看真实工作区案例。
- [icm-architect GitHub Issues](https://github.com/RinDig/icm-architect/issues)
  官方反馈渠道；贡献新工作区前先在此提议。Use for: 边界案例与版本动向。

## Gaps

- 论文 2603.16021 全文精读未做（第 1 课只用摘要 + 两仓库 README/SKILL.md），做第 2 课前应补五层模型的原始论证
- ICM 的 CONVENTIONS.md 15 条约定未逐条整理，做第 5 课（Restructure）之前需要
- 中文社区对 ICM 的深度讨论尚未找到；视频二手来源（白板讲解）无法核实，未列入
- "ICM vs 其他结构化方案"（如 obsidian vaults 约定、第二大脑方法）的横向对比资料未收集，可选深入课时用
