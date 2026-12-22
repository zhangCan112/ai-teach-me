# Mission: GStack 原理课程 → 构建自己的多 Agent 团队

## Why
用户想系统学习 Garry Tan 的 gstack（github.com/garrytan/gstack），重点不是"装上就用"，而是**吃透它背后的原理与原则**，然后把这些原则迁移到自己动手构建的多 Agent 团队上。学习路线偏好延续本工作区传统：**理论先行——先懂原理，再读流程与契约，最后动手移植**。

## Success looks like
- 能向别人讲清楚 gstack 的核心命题：信任来自流程与证据，不是来自更强的模型
- 能画出七步冲刺循环（Think → Plan → Build → Review → Test → Ship → Reflect），并说出每一步对应的"角色"及其产出物
- 能解释证据文化的三个机制：PR 自带证据（receipt）、READY 契约、`Unverified:` 行
- 能解释度量文化：公开 evals、"删掉输家"（cut-skills）、以及那个诚实的阴性结果（gstack 不提升修复率）
- 能描述多 Agent 编队模型：owner / controller(Captain) / lane 三角色、文件所有权、一切经由控制器、READY 契约与 merge train
- 能把以上原则整理成一份"移植清单"，用在自己的多 Agent 团队设计上（最终产出）

## Constraints
- 理论路线优先；中文教学
- 所有事实性论断必须注明来源（gstack 仓库内文档 + gstack-evals）与查阅日期，不凭记忆编造
- gstack 迭代极快（v1.1xx，1616+ commits），课程里的数字（如 143k stars、eval 分数）都要带日期戳
- gstack 是 Claude Code 生态的 slash-command 工作流，不是 dsh 那种可编程 harness——对比时要讲清"提示词流程 vs 代码框架"这层差异

## Out of scope
- Claude Code / Bun / Capy 的安装运维细节（需要时查官方 docs/install.md）
- Aside 浏览器、iOS 系列、design-shotgun 等外围技能的逐个精讲（提及即可）
