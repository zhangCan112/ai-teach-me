# PStack 学习课程：土豆姐的 Playbook 思路与提示词逐个精读

> 状态：✅ 已完成（9 课 + 专题课 A + 6 份参考文档）· 路线：理论先行 → 逐词精读 → 动手写自己的版本 · 版本基线 **pstack v0.15.51**（2026-12-18 核对上游 `cursor/plugins/pstack`；底本为 `backnotprop/pstack` 镜像并已补全 git 历史）

## 先校正两个名字

- **土豆姐** = Lauren Tan（[@poteto](https://x.com/poteto)），不是"土豆岛姐"（你已更正）。
- **"Piecebag" → Playbook（剧本）**：pstack 与 noodle 仓库全文检索 `piecebag / piece bag / piece-bag` 均 0 命中；按发音和上下文，你指的是 pstack 的核心概念 **22 个 Playbook**。第 2 课专讲。

## 你的两条学习需求，分别在哪里被回答

| 需求 | 主课 | 配套参考 |
|---|---|---|
| **1. 学 Playbook 思路** | [第 2 课 · Playbook 思路](lessons/0002-playbook-thinking.html)（核心）、第 5 课（建造类逐个精读） | [0002 Playbook 手册](reference/0002-playbook-handbook.html)（22 个逐个） |
| **2. 逐个学他的提示词，分析每个提示词教了什么** | 第 3 课（路由器）、第 4 课（公开提示词心法）、第 5–7 课（playbook 与功能技能逐个）、第 8 课（24 原则） | [0003 提示词图谱](reference/0003-prompt-atlas-skills.html)（36 技能 + 2 子代理 + worker.md）、[0004 24 原则](reference/0004-principles-24.html)、[0005 公开提示词解码](reference/0005-lauren-prompts-decoded.html) |
| 总纲学习文档 | [0001 学习文档：想快，先深](reference/0001-pstack-handbook.html) | [0006 术语速查](reference/0006-glossary.html) / [GLOSSARY.md](GLOSSARY.md) |

## 课程路线（9 课）

| # | 课题 | 时长 | 状态 |
|---|------|------|------|
| 1 | [pstack 是什么：想快，先深](lessons/0001-what-is-pstack.html) | 15 分钟 | ✅ |
| 2 | [Playbook 思路：把流程从提示词里拿走](lessons/0002-playbook-thinking.html) | 20 分钟 | ✅ 核心 |
| 3 | [路由器提示词精读：`/poteto-mode` 的五节宪法](lessons/0003-poteto-mode-router.html) | 20 分钟 | ✅ |
| 3A | [**专题课 A · 24 条原则逐条精讲：含义、来源与用法**](lessons/0003b-principles-24-explained.html) | 30 分钟 | ✅ 应学员要求加课（2026-12-22）：每条原则的命名逻辑、具体做法、例子与三层来源（pstack / noodle 前身 / 一般背景） |
| 4 | [土豆姐的提示词心法：五要素、留白与实证](lessons/0004-lauren-prompt-craft.html) | 20 分钟 | ✅ |
| 5 | [建造类 Playbook 逐个精读：先钉事实，再做改动](lessons/0005-build-playbooks-decoded.html) | 25 分钟 | ✅ |
| 6 | [动手前的工具箱：理解、对齐与设计技能](lessons/0006-understand-and-design-skills.html) | 25 分钟 | ✅ |
| 7 | [验证、交付与清理：让工作自己证明](lessons/0007-verify-ship-and-cleanup.html) | 25 分钟 | ✅ |
| 8 | [24 条原则：用名字纠偏的词汇表](lessons/0008-principles-24.html) | 20 分钟 | ✅ |
| 9 | [信任、过夜循环与终课：写出你自己的版本](lessons/0009-trust-loops-and-capstone.html) | 25 分钟 | ✅ 终课 |

每课结构一致：**知识点 → 原文摘录与出处 → 练习（带可展开答案）→ 一分钟复述 → 5–6 道即时反馈小测 → 主资源 → 下一课预告**。小测选项尽量等长、正确项位置分散，解析带来源链接。

## 参考文档（可打印，长期回查）

| 文档 | 内容 | 什么时候翻 |
|---|---|---|
| [0001 · 学习文档：想快，先深](reference/0001-pstack-handbook.html) | 总纲：一分钟看懂、核心命题、五层结构、一次请求的旅程、Playbook 十条设计动作、提示词心法总表、逐词读法、取舍与批评、与 gstack/dsh 对比 | 开学第一遍；复习时看第二、五、八节 |
| [0002 · Playbook 手册](reference/0002-playbook-handbook.html) | 22 个 playbook 逐个：所有权句、闸门、Reply 证据契约、原文摘录、教了什么 | 想知道"这类活该按什么顺序做"时 |
| [0003 · 提示词图谱](reference/0003-prompt-atlas-skills.html) | 36 个功能技能 + 2 个子代理 + worker.md + prompting.md + recipes.md：做什么、原文、教了什么 | 想用一个具体技能、或研究某个提示词写法时 |
| [0004 · 24 原则卡片](reference/0004-principles-24.html) | 五组 24 条原则 + 触发时机 + 纠偏句 + "症状 → 喊哪条"速查 | 想一句话纠偏 agent 时 |
| [0005 · 公开提示词解码](reference/0005-lauren-prompts-decoded.html) | 12 条公开心法：原文、中文、教了什么、不装 pstack 怎么用；三段模板 | 写提示词前；不装 pstack 时 |
| [0006 · 术语速查](reference/0006-glossary.html) | 全部术语的一句话定义（与 GLOSSARY.md 同步） | 随时 |

## 全文双语精读版（2026-12-22 新增）

- [bilingual/INDEX.md](bilingual/INDEX.md) —— 土豆姐 pstack 技能集**全文双语对照**（一行中文、一行英文原文）：以作者原版上游 `cursor/plugins/pstack`（提交 `559923e`，v0.15.51，2026-12-22）为底本，117 个正文 Markdown 文件逐文件对译（约 7.36 万英文词），覆盖 60 个技能、22 个 playbook、24 条原则、子代理、官方指南与休眠 benny 自动化包。排版规范与术语表见 [bilingual/TRANSLATION-GUIDE.md](bilingual/TRANSLATION-GUIDE.md)；校验脚本 `bilingual/tools/validate_bilingual.py` 接受 `--source <上游 pstack 快照目录>` 或环境变量 `PSTACK_SOURCE`。
- `bilingual/` 是精读用的对照文本，不替代本课程；建议配合本页“建议的学习顺序”逐课使用。

## 建议的学习顺序（离线自学）

1. **第 1 天**：读 0001 学习文档总纲（约 20 分钟）→ 第 1 课 → 第 2 课（核心：Playbook 思路）。
2. **第 2 天**：第 3 课（路由器）→ 专题课 A（24 条原则逐条精讲）→ 第 4 课（公开心法）；把第 4 课的改写工坊三题动手做完。
3. **第 3 天**：第 5 课 + 0002 手册里你最常用的两三个 playbook 原文。
4. **第 4 天**：第 6 课 + 第 7 课（可拆成两天）。
5. **第 5 天**：第 8 课 + 0004 卡片中挑 3 条原则读叶文件。
6. **第 6 天**：第 9 课 + 终课四项作业（自己的 5 行提示词、自创 playbook、三条原则、取舍清单）。
7. **间隔复习**：第 1、3、7 天后，只重做各课小测的错题 + 背诵 24 原则名与 22 playbook 名。费劲的回忆才建立长期记忆。

> 不想按顺序？也可以先读 [0001 总纲](reference/0001-pstack-handbook.html) 的第五、六、八节，再直接做第 2、4、9 课。

## 这个课程回答的问题

1. pstack 是什么、不是什么？"if you want to go fast, go deep first" 到底在说什么？
2. **Playbook 是什么思路？** 为什么流程不写在提示词里？为什么步骤要原文抄进 todo？所有权宣言、闸门、`Reply` 证据契约各起什么作用？
3. **每个提示词到底教了什么？** `/poteto-mode` 的五节宪法、22 个 playbook、36 个功能技能、24 条原则、`poteto-agent` 与 `comment-sicko`、`worker.md`、`prompting.md`、`recipes.md`，以及 12 条公开发布的提示词心法。
4. 哪些能直接搬走、哪些依赖 Cursor 或烧 token？作者自己后来改了什么看法（对抗评审、缩短技能、pstack 会消失）？
5. 怎么把这些变成你自己的：一条五要素提示词、一份自创 playbook、三条要固化的原则、一张取舍清单。

## 目录结构

```
pstack/
├── README.md                  ← 本文件（课程入口）
├── MISSION.md                 ← 任务书
├── NOTES.md                   ← 教师笔记（含语音判读、来源基线、下一轮提示）
├── RESOURCES.md               ← 全部来源（一手 / 二手 / 社区 / 缺口）
├── GLOSSARY.md                ← 术语表（规范语言）
├── learning-records/
│   └── 0001-mission-and-source-baseline.md
├── lessons/                   ← 9 课（自包含 HTML，互相链接）
│   ├── 0001-what-is-pstack.html
│   ├── 0002-playbook-thinking.html
│   ├── 0003-poteto-mode-router.html
│   ├── 0003b-principles-24-explained.html   ← 专题课 A（2026-12-22 加课）
│   ├── 0004-lauren-prompt-craft.html
│   ├── 0005-build-playbooks-decoded.html
│   ├── 0006-understand-and-design-skills.html
│   ├── 0007-verify-ship-and-cleanup.html
│   ├── 0008-principles-24.html
│   └── 0009-trust-loops-and-capstone.html
├── reference/                 ← 6 份参考文档（打印友好）
│   ├── 0001-pstack-handbook.html
│   ├── 0002-playbook-handbook.html
│   ├── 0003-prompt-atlas-skills.html
│   ├── 0004-principles-24.html
│   ├── 0005-lauren-prompts-decoded.html
│   └── 0006-glossary.html
└── assets/
    ├── lesson.css             ← 共享样式（工作区 dsh 样式 + prompt/tag 等扩展）
    └── quiz.js                ← 可复用测验组件（DSHQuiz.mount）
```

## 版本与来源声明

- 一手底本：`backnotprop/pstack` 镜像（2026-12-17 同步）逐文件阅读；上游 `cursor/plugins/pstack` 于 2026-12-18 核对 `plugin.json` = **0.15.51**。
- 版本数字（0.15.51）：60 个 skill 目录 = 24 原则 + 36 功能技能；59 个 `disable-model-invocation: true`（仅 `setup-pstack` 例外）；22 个 playbook；2 个子代理；10 章指南；`benny` 自动化包休眠。模型名（如 `claude-opus-5-5-xhigh-fast`）只作该版本示例，随时会变。
- 公开推文原文转引自 [lauren-tan-ai 索引](https://ythx-101.github.io/lauren-tan-ai/index.html) 与 [Vint 推文拆解](https://vintlin.com/posts/poteto-recent-tweets-analysis)（附原帖链接），本环境未直接访问 X，文中标"转引"；作者自述的 PR 数、token 数等未当作已核实事实。
- pstack 与 Linux 的 `pstack` 命令无关。
- 课程间互不绑定：根目录 dsh 课程、`gstack/`、`icm/`、`ios-migration-analysis/` 与本 `pstack/` 各自独立。

## 配套文件

- [MISSION.md](MISSION.md) —— 本课程的任务书（两条学习需求、成功标准、约束、不做的事）
- [NOTES.md](NOTES.md) —— 教师笔记（用户偏好、语音判读、来源基线、给下一轮接手的提示）
- [RESOURCES.md](RESOURCES.md) —— 全部来源（带注释、二手标注、社区、Gaps）
- [GLOSSARY.md](GLOSSARY.md) —— 术语表
- `learning-records/` —— 学习记录（目前 1 条：使命与来源基线）

## 随时提问

我是你的老师。任何术语、某段英文原文的意思、想把某个 playbook 改成你自己的版本、或者终课作业想让人逐条反馈——直接发给我。
