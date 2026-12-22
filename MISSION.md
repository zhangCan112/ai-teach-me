# Mission: DeepSeek Harness (dsh) 与 Cordis 插件架构

## Why
用户要全面掌握 DeepSeek Harness：既会用它搭建自己的 AI Agent 工作流，也要能给它写插件（dsh-plugin），还要能读懂其源码、学习架构设计（Cordis 的"时空可组合"编程范式），并能与 Claude Code / OpenCode 等其他 agent 框架做架构级对比。学习路线偏好：理论先行——先懂原理，再看代码，最后动手。

## Success looks like
- 能向别人讲清楚 dsh 的"万物皆插件"架构：profile / bundle / patch 分层、ctx 服务键、事件系统、可逆效果
- 能独立写出并安装一个 dsh 插件（自定义工具、事件监听、服务）
- 能读懂 packages/core 下 agent-loop / session / tools 等核心子系统的源码
- 能从架构设计取舍的角度对比 dsh 与其他 agent harness

## Constraints
- 理论路线优先：先原理、后实践；中文教学
- 有一定 TypeScript / agent 框架基础，不必从零讲编程
- dsh 处于 developer preview，API 可能破坏性变更；课程内容须注明来源与日期
- 所有知识来自 RESOURCES.md 的高信任来源，不凭模型记忆编造

## Out of scope
- Cordis 之外的通用前端框架知识
- DeepSeek 模型本身的训练 / 微调

## 课程状态（2026-12-09）
- 理论篇 0001–0005 已完成（harness 概念 → Cordis 五概念 → turn flow → 能力接缝 → patch 与组合）
- 下一步：动手篇——安装运行、写第一个插件、读 packages/core 源码、框架对比收束
- 本工作区下另有独立课程：`gstack\`（多 Agent 团队原理，8 课）、`icm\`（文件夹结构即 Agent 架构，7 课规划，第 1 课已就位）、`pstack\`（土豆姐 pstack：Playbook 思路 + 提示词逐个精读，9 课 + 6 份参考，2026-12-18 完成）。课程互不绑定，各自的 MISSION 在其子目录
