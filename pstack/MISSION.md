# Mission: PStack（土豆姐 Lauren Tan）—— Playbook 思路与提示词逐个精读

## Why
用户要系统吃透土豆姐（Lauren Tan，[@poteto](https://x.com/poteto)）开源的 **pstack**（`cursor/plugins/pstack`，MIT）。需求两条，明确而具体：
1. **学会它的 Playbook 思路**——为什么用"任务类型 → 剧本"的路由，而不是让人在提示词里手写流程；
2. **逐个读它的提示词**——把 router、22 个 playbook、36 个功能技能、24 条原则、2 个子代理、worker.md 以及她公开发布的提示词心法逐个拆开，讲清每个提示词**到底教了什么、背后是什么思想**，最终能写出自己的版本。

用户在本轮结束后离线自学，因此交付物必须自解释：能独立阅读、有小测与练习、有可打印的速查资料。

> 语音来源说明：用户口述的"土豆岛姐"即"土豆姐"（用户已更正）；"Piecebag"按发音与上下文判为 **Playbook** 的语音误写，课程按 Playbook 思路展开（pstack 仓库中不存在 piecebag 一词，已全文检索确认）。

## Success looks like
- 能向别人讲清 pstack 的命题："if you want to go fast, go deep first"、少写但写对、先建信任再并行、用原则名纠偏。
- 能画出 pstack 的五层结构（Router / Playbook / Workflow Skill / Principle / Subagent），并说明为什么 59/60 个技能设了 `disable-model-invocation: true`。
- 能解释 **Playbook 思路** 的十条设计动作：按任务种类路由、步骤原文抄进 todo、步骤即闸门、每个 playbook 一句 ownership、行内点名原则、`**Reply:**` 证据契约、跳步留痕 `skip: reason`、不合适时交给 `/figure-it-out`、作者与裁判分离、提示词只写目标和验收而流程交给 playbook。
- 能任取一个 playbook / 功能技能 / 原则，说出它解决什么失败模式、关键提示词原文、教了什么思想、何时该用或不该用。
- 能背出并运用土豆姐公开的提示词心法：提示词五要素、留白三件事、"妄想目标 + empirical"、先复述再动手、一词纠偏、过夜契约、规则文字要过盲测。
- **终课产出**：写出自己的 5 行提示词、为自己的一个高频任务设计一份 playbook、选出 3 条要固化的原则，并给出一份"从 pstack 抄什么 / 不抄什么"的取舍清单。

## Constraints
- 中文教学，英文术语保留原文；理论先行——先原理，再逐词精读，最后动手写自己的版本。
- 一手来源基线：**pstack v0.15.51**（上游 `cursor/plugins` 于 2026-12-18 核对；阅读底本为 `backnotprop/pstack` 镜像，同步日期 2026-12-17）。pstack 迭代极快，所有数量与模型名都带版本戳。
- 公开推文原文取自第三方整理站（链接指向原帖），标明"二手整理、原文未独立抓取"；聚合站里的 PR 数、token 数一律视为作者自述，不当作已核实事实。
- 知识只来自 `RESOURCES.md` 所列来源，不凭模型记忆编造。
- 单轮交付：用户离线，不再追问；需要替用户做的判断（如"Piecebag"=Playbook）在 NOTES.md 记录。

## Out of scope
- Cursor / Claude Code / Grok Bot 的安装、计费与运维细节（命令提及即可）。
- TLA+ / Lean 4 的形式化语法细节（知道何时用哪种工具、为什么"能失败才算证明"即可）。
- `automations/benny/` 的内部实现与 `/make-bot-ui` 的 Tailscale 操作细节。
- 把 pstack 的 36 个技能在真实项目里逐个跑一遍（离线文本课程不依赖执行环境；终课用纸面设计替代）。
