# PStack Resources（查阅基准日 2026-12-18）

## Knowledge（一手来源）

- [pstack 上游仓库（cursor/plugins/tree/main/pstack）](https://github.com/cursor/plugins/tree/main/pstack)
  权威来源，MIT。2026-12-18 核对 `plugin.json` 版本 0.15.51。Use for: 任何文件路径、原文引用、命令行为。
- [pstack README](https://github.com/cursor/plugins/blob/main/pstack/README.md)
  定位（"if you want to go fast, go deep first" / "fearless parallelism"）、安装、22 个 playbook 一览、全部技能表、24 原则表、为什么没有 planning 技能、make it yours。Use for: 项目全貌与作者原话。
- [poteto-mode/SKILL.md](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md)
  路由器宪法：Non-negotiables、原则索引、Autonomy、Subagents、Harness、Writing the reply、Playbooks 路由。Use for: 第 3 课与一切"为什么这样触发"的问题。
- [poteto-mode/playbooks/（22 个剧本）](https://github.com/cursor/plugins/tree/main/pstack/skills/poteto-mode/playbooks)
  每个 playbook 一个 md：ownership 句、编号步骤、`**Reply:**` 证据契约。Use for: Playbook 思路课与建造/交付流程。
- [poteto-mode/worker.md](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/worker.md)
  每个被派出 agent 的开场第一条必读：操作者是委托人、门槛以 kickoff 为限、禁问人、PR 一律 ready、PR body 六标题。Use for: 子代理纪律。
- [skills/（36 个功能技能）](https://github.com/cursor/plugins/tree/main/pstack/skills)
  每个技能一个 `SKILL.md`（大写技巧：怎么理解、设计、验证、清理、自省）。Use for: 第 5–7 课逐个精读。
- [skills/principle-*（24 条原则）](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md)
  每条 10–20 行的单规则技能；由 poteto-mode 内联索引。Use for: 第 8 课、一词纠偏。
- [agents/poteto-agent.md](https://github.com/cursor/plugins/blob/main/pstack/agents/poteto-agent.md) 与 [agents/comment-sicko.md](https://github.com/cursor/plugins/blob/main/pstack/agents/comment-sicko.md)
  两个子代理提示词：委派代理（先读完 poteto-mode）与厌注释评论家。Use for: 子代理提示词精读。
- [docs/guide/（10 章官方指南）](https://github.com/cursor/plugins/tree/main/pstack/docs/guide)
  从 setup → poteto-mode → 理解 → 设计 → 构建清理 → 验证交付 → 过夜 → 原则纠偏 → 变成自己的 → 配方与坑。Use for: 课程骨架与官方示例提示词。
- [poteto-help/references/prompting.md](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-help/references/prompting.md)
  官方"怎么写提示词"：五要素、留白、先加载上下文、先设计后计划、短跟进、离席前、一句话纠偏。Use for: 第 4 课主文献。
- [poteto-help/references/recipes.md](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-help/references/recipes.md)
  官方"值得照抄的提示词"清单。Use for: 练习与日常模板。
- [backnotprop/pstack 镜像](https://github.com/backnotprop/pstack)
  非官方独立镜像（同步上游 + harness 中立改写 + Codex 修复）。2026-12-17 同步版是本课程逐文件阅读的底本。Use for: 非 Cursor 宿主安装（`npx skills add backnotprop/pstack`）与对照。
- [poteto/noodle](https://github.com/poteto/noodle) · 尤其 [brain/principles/](https://github.com/poteto/noodle/tree/main/brain/principles)
  pstack 的前身（Go 写的技能编排器）。`brain/principles/` 有 16 个早期原则文件（本仓库克隆快照 2026-03-19），带更长的 Why / Pattern / Applications：今天 24 条里 14 条原样延续、1 条改向（`serialize-shared-state-mutations` → `separate-before-serializing-shared-state`）、1 条退役（`cost-aware-delegation`）。Use for: 专题课 A 的"来源/演变"、理解原则原意。
- [backnotprop/pstack 的 git 历史（已补全 `--unshallow`，135 个提交）]
  镜像同步提交按快照记录了原则文件何时出现（初始 2026-05-26 快照 19 条；08-19 多 2 条；09-14 多 2 条；10-04 多 1 条）。Use for: 原则加入 pstack 的大致时间线（注意：同步提交只能读作"不晚于该快照"）。

## Knowledge（作者公开提示词与二手整理）

- [土豆 Lauren Tan 的 AI 用法全集（ythx-101）](https://ythx-101.github.io/lauren-tan-ai/index.html)
  99 条本人推文/长文/演讲索引 + 第三方解读导航，含原文引用与 x.com 原帖链接。Use for: 查找某条推文原话与日期；属二手整理，引用时标"转引"。
- [土豆姐近期推文拆解（Vint，2026-11-28，更新至 12-06）](https://vintlin.com/posts/poteto-recent-tweets-analysis)
  10–12 月提示词原文全文整理与中文拆解。Use for: "delusional goals"、"empirical(ly)"、`/no-prose` 审计提示、"restate in your own words"、术语表等原文。
- [土豆姐新词手册（openfabrica）](https://openfabrica.github.io/pstack-guide/poteto-words/)
  她推文里造/推荐的词（rageprompt、megacook、empirical、vacuously true 等）与可改用的提示词示例。Use for: 提示词词汇表。
- [The pstack Guide / README 官方指南](https://github.com/cursor/plugins/tree/main/pstack/docs/guide)（同上一手来源）

## Knowledge（高质量第三方解读，按质量排序）

- [Inside pstack（modernEngineer，2026-10-24）](https://modernengineer.dev/en/library/pstack-teardown)
  源码级拆解：router/playbook/principles 三层、几乎全部技能仅手动触发、异构评审、裁判必须非作者。Use for: 交叉验证设计意图。
- [On pstack（Barnaby Robson，2026-10-05）](https://barnabyrobson.org/on-pstack)
  六个心智模型（米其林厨房、信任阶梯、内外环、园丁、手眼地图、量百次切一次）。Use for: 思想背景与"为什么"。
- [pstack 完全ガイド（Singularity Society，2026-11-26）](https://singularitysociety.org/articles/tech-blog/2026-11-26-pstack-guide)
  基于 0.15.48 源码的全面梳理（日文）。Use for: 数字核对与结构表。
- [pstack Skills 全量速查（qiwihui，v0.15.51）](https://pstack.qiwihui.com/reference/02-skills-reference.html)
  中文技能速查，含触发方式与适用边界。Use for: 快速查单个技能。
- [pstack 新手入门指南（Vint，2026-12-04）](https://vintlin.com/posts/pstack-beginner-guide)
  中文入门与正反提示词示例。Use for: 第 4 课示例对照。
- [深入 pstack｜技能、工作流与验证（johnny-zbb）](https://johnny-zbb.github.io/inside-pstack-zh)
  按职责命名子代理、按角色命名模型、步骤原文抄 todo 等机制解释。Use for: 机制细节交叉核对。
- [Grok 土豆姐的 Agent 实战经验（老章，2026-11-08）](https://zhuanlan.zhihu.com/p/2103119222364705507)
  中文长文：单入口、四大武器、异构分工、5 分钟上手。Use for: 中文背景与上手路径。
- [AI の「直しました」に証拠を付けさせろ！ pstack を Claude Code に入れてみた（Qiita，2026-10-21）](https://qiita.com/Koba_Anfield/items/a7fbba06bb158dae0e11)
  Claude Code 实装记录，含实际 todo 列表里 `skip: 理由` 的案例。Use for: 第 2 课"跳步留痕"的第三方实测证据。
- [土豆姐提示词终极指南（Prodclub 转载 leaf_sanren，2026-12-09）](https://prodclub.app/guides/picks/tudoujie-tishici-12tao)
  8 条心法 + 12 套大白话提示词，含"pstack 是正在消失的插件"等推文译文。Use for: 公开心法的中文转引对照（二手，标"转引"）。

## Wisdom (Communities)

- [cursor/plugins GitHub Issues / PRs](https://github.com/cursor/plugins/issues)
  pstack 的真实改进记录（如 PR #1249 缩短技能文本、#1422 新增 no-prose）。Use for: 看作者本人如何迭代提示词。
- [r/cursor](https://www.reddit.com/r/cursor/) 与 [Cursor Forum](https://forum.cursor.com/)
  使用者讨论与踩坑。Use for: 实际使用问题、成本与配置经验。
- 作者 X 账号 [@poteto](https://x.com/poteto)
  第一手动态（当前环境未直接访问 X，链接来自二手整理）。Use for: 追踪新提示词与新技能。

## Gaps

- 未直接抓取 X/Twitter 原帖全文：推文原文均转引自二手整理站，引用时已标注；如要查某条原帖，需在有 X 访问权限时核对。
- 未在真实 Cursor/Claude Code 环境运行 pstack：关于运行体验（耗时、token、模型回退）的论断来自文档与第三方实测，课程已标明"文档所述"。
- `automations/benny/` 内部文件与 `statechart` 的脚本实现未逐行阅读：课程只覆盖到指南与 SKILL.md 层。
- pstack 更新以天计：下一轮学习前需重新核对版本与技能数量。
