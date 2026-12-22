# pstack 双语精读版 · 总索引
# pstack Bilingual Study Edition · Master Index

本目录是土豆姐（Lauren Tan，@poteto）开源的 **pstack** 技能集全文双语对照版。每个源文件对应一份“一行（段）中文、一行（段）英文原文”的 Markdown，英文原文逐字保留，可逐段精读、对照与回查。目录结构与上游 `pstack/` 逐文件一致。

This directory is a complete bilingual edition of **pstack**, the open-source skill set by Lauren Tan (@poteto). Every source file maps to one Markdown file with alternating Chinese and verbatim English blocks, built for close reading and cross-checking. The tree mirrors upstream `pstack/` file by file.

## 底本与规模
## Source Baseline and Size

- 底本：`cursor/plugins` 仓库 `pstack/`，提交 `559923e0c8236ab1ca43d0ccf56a634248053548`（2026-12-22 抓取），`plugin.json` 版本 **0.15.51**。
- Source: `pstack/` in `cursor/plugins`, commit `559923e0c8236ab1ca43d0ccf56a634248053548` (fetched 2026-12-22), `plugin.json` version **0.15.51**.
- 收录：上游 `pstack/` 全部 117 个正文 Markdown 文件，约 7.36 万英文词，逐文件全文对译。
- Coverage: all 117 substantive Markdown files in upstream `pstack/`, about 73,600 English words, translated in full file by file.
- 构成：根 `README.md` 1 篇；60 个技能目录（`poteto-mode` 路由器 1 + 功能技能 35 + 原则 24）；22 个 playbook；`worker.md` 与全部 `references/`；子代理 2 个；官方指南 11 篇 + Claude Code 适配文档 1 篇；休眠自动化包 `automations/benny/` 的 11 个 Markdown 文件。
- Composition: 1 root `README.md`; 60 skill directories (1 `poteto-mode` router + 35 workflow skills + 24 principles); 22 playbooks; `worker.md` and every `references/` document; 2 subagents; 11 guide pages plus 1 Claude Code adapter doc; 11 Markdown files of the dormant `automations/benny/` pack.
- 未收录：`skills/statechart/scripts/test/**/report.md` 共 43 个脚本测试夹具的自动生成报告（不属于技能正文），以及非 Markdown 的脚本、配置、模板；为保持图片与配置链接可用，已原样复制 `docs/guide/images/` 的 6 张插图与 `automations/benny/templates/configuration.example.yaml`。
- Not included: the 43 auto-generated `report.md` fixtures under `skills/statechart/scripts/test/` (test output, not skill prose) and non-Markdown scripts/configs. The 6 images in `docs/guide/images/` and `automations/benny/templates/configuration.example.yaml` are copied verbatim so relative links still work.

## 怎么读
## How to Read

排版规范见 [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md)：中文在前、英文原文在后；标题上下成对；段落之间空行；列表项内中文在上、英文在下；表格每格“中文`<br>`English”；frontmatter 原样保留并在 `description` 下加一行中文注释；代码块原样保留，`text` 提示词围栏内成对翻译。可用 `python tools/validate_bilingual.py --source <上游 pstack 快照目录>` 重新校验任意文件与英文底本的逐行对应关系。

See [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md) for the layout rules: Chinese first, English verbatim second; paired headings; paired paragraphs; paired list items; each table cell holds Chinese `<br>` English; frontmatter stays verbatim with a Chinese `description` comment; code stays verbatim, and natural-language `text` prompt fences carry paired translations inside the fence. Run `python tools/validate_bilingual.py --source <upstream-pstack-snapshot>` to re-check line-by-line coverage against the English source.

## 总览
## Overview

- [README.md](README.md) — pstack 官方 README 全文双语：定位、安装、22 个 playbook、全部技能、24 条原则、子代理、设计取舍。
- [README.md](README.md) — the full bilingual official pstack README: positioning, install, 22 playbooks, all skills, 24 principles, subagents, and design trade-offs.

## 路由器与 Playbook 核心
## Router and Playbook Core

- [skills/poteto-mode/SKILL.md](skills/poteto-mode/SKILL.md) — `/poteto-mode` 路由器宪法：不可协商项、原则索引、自主权、子代理、回复写作、剧本路由。
- [skills/poteto-mode/SKILL.md](skills/poteto-mode/SKILL.md) — the `/poteto-mode` router constitution: Non-negotiables, Principles index, Autonomy, Subagents, Writing the reply, and playbook routing.
- [skills/poteto-mode/worker.md](skills/poteto-mode/worker.md) — 每个被派出 agent 开场第一条必读的工人守则。
- [skills/poteto-mode/worker.md](skills/poteto-mode/worker.md) — the worker rules every spawned agent must read first.
- [skills/poteto-mode/references/bugbot-triage.md](skills/poteto-mode/references/bugbot-triage.md) — Bugbot 与评审自动化评论的分诊手册。
- [skills/poteto-mode/references/bugbot-triage.md](skills/poteto-mode/references/bugbot-triage.md) — triage reference for Bugbot and review-automation comments.

### 22 个 Playbook
### The 22 Playbooks

| Playbook<br>Playbook | 用途<br>For | 文件<br>File |
|---|---|---|
| 调查<br>Investigation | 只读问题：x 怎么运作、y 为什么这样造、我们确定吗<br>a read-only question: how x works, why y was built this way, are we sure | [investigation.md](skills/poteto-mode/playbooks/investigation.md) |
| 修复缺陷<br>Bug fix | 复现缺陷、定位根因、用运行时证据修复<br>reproduce a defect, root-cause it, fix with runtime evidence | [bug-fix.md](skills/poteto-mode/playbooks/bug-fix.md) |
| 性能问题<br>Perf issue | 追踪已测到的变慢，对照基线改进<br>trace a measured slowness and improve it against a baseline | [perf-issue.md](skills/poteto-mode/playbooks/perf-issue.md) |
| 指标爬坡<br>Hillclimb | 围绕一个目标持续、科学地改进单一指标<br>sustained, scientific improvement of one metric against a target | [hillclimb.md](skills/poteto-mode/playbooks/hillclimb.md) |
| 运行时取证<br>Runtime forensics | 通过插桩诊断线上症状（泄漏、空转、闪烁）<br>diagnose a live symptom from instrumentation | [runtime-forensics.md](skills/poteto-mode/playbooks/runtime-forensics.md) |
| 追踪取证<br>Trace forensics | 诊断已抓取的性能剖析产物（cpuprofile、trace、spindump、堆快照）<br>diagnose a captured profiling artifact | [trace-forensics.md](skills/poteto-mode/playbooks/trace-forensics.md) |
| 新功能<br>Feature | 从命名好的数据形状出发，实现新增或变更的行为<br>new or changed behavior, built from a named data shape | [feature.md](skills/poteto-mode/playbooks/feature.md) |
| 重构<br>Refactoring | 保持行为不变的结构或形状调整<br>a behavior-preserving change to structure or shape | [refactoring.md](skills/poteto-mode/playbooks/refactoring.md) |
| 原型<br>Prototype | 用丢弃式草图低成本定设计或行为决策<br>a throwaway sketch to settle a design or behavioral decision cheaply | [prototype.md](skills/poteto-mode/playbooks/prototype.md) |
| 视觉一致性<br>Visual parity | 两套实现之间像素级 UI 等价<br>pixel-exact UI equivalence between two implementations | [visual-parity.md](skills/poteto-mode/playbooks/visual-parity.md) |
| 编写技能<br>Authoring a skill | 撰写或修改 `SKILL.md`<br>writing or editing a SKILL.md | [authoring-a-skill.md](skills/poteto-mode/playbooks/authoring-a-skill.md) |
| 评测<br>Eval | 盲测技能或提示词改动如何影响 agent 行为<br>test how a skill or prompt change affects agent behavior, blinded | [eval.md](skills/poteto-mode/playbooks/eval.md) |
| 看护<br>Babysit | 把 PR 或 PR 栈推到可合并：冲突、评审线程、CI<br>drive a PR or stack to merge-ready: conflicts, review threads, CI | [babysit.md](skills/poteto-mode/playbooks/babysit.md) |
| 交付上线<br>Shipping | 独立验证绿栈，再从底向上合并连续验证过的 PR<br>independently verify a green stack, then land the contiguous verified run bottom-up | [shipping.md](skills/poteto-mode/playbooks/shipping.md) |
| 自主运行<br>Autonomous run | 不停机地把长任务推到完成<br>drive a long task to completion without stopping | [autonomous-run.md](skills/poteto-mode/playbooks/autonomous-run.md) |
| 全自动驾驶<br>Autopilot-full | 每个 PR 一个 owner，把独立 PR 推进到合并<br>run independent PRs to merged with one owner per PR | [autopilot-full.md](skills/poteto-mode/playbooks/autopilot-full.md) |
| 自动驾驶栈<br>Autopilot-stack | 同上但不合并，构建并验证 PR 交给人评审<br>autopilot-full without the merge; build and verify PRs for the operator | [autopilot-stack.md](skills/poteto-mode/playbooks/autopilot-stack.md) |
| 会话接手<br>Session pickup | 恢复或接手前一个 agent 的在途工作<br>resume or take over a prior agent's in-flight work | [session-pickup.md](skills/poteto-mode/playbooks/session-pickup.md) |
| 安全暂停<br>Pause safely | 干净地暂停在途工作，方便之后恢复<br>suspend in-flight work cleanly so it can be resumed later | [pause-safely.md](skills/poteto-mode/playbooks/pause-safely.md) |
| 多阶段计划<br>Multi-phase plan | 跨阶段或堆叠 PR 的工作<br>work that spans phases or stacked PRs | [multi-phase-plan.md](skills/poteto-mode/playbooks/multi-phase-plan.md) |
| 工作树清理<br>Worktree cleanup | 安全回收磁盘：清理已合并或废弃的 worktree 与过期模拟器<br>reclaim disk by pruning merged or abandoned worktrees safely | [worktree-cleanup.md](skills/poteto-mode/playbooks/worktree-cleanup.md) |
| 发起 PR<br>Opening a PR | 用小的有序提交、Conventional Commits 标题和简报式正文发起 ready PR<br>open a ready PR from small ordered commits with a briefing-style body | [opening-a-pr.md](skills/poteto-mode/playbooks/opening-a-pr.md) |

## 24 条原则
## The 24 Principles

| 原则<br>Principle | 组<br>Group | 文件<br>File |
|---|---|---|
| 懒惰协议<br>Laziness Protocol | 核心<br>core | [SKILL.md](skills/principle-laziness-protocol/SKILL.md) |
| 根基思维<br>Foundational Thinking | 核心<br>core | [SKILL.md](skills/principle-foundational-thinking/SKILL.md) |
| 从第一性原理重新设计<br>Redesign from First Principles | 核心<br>core | [SKILL.md](skills/principle-redesign-from-first-principles/SKILL.md) |
| 攻击前提<br>Attack the Premise | 核心<br>core | [SKILL.md](skills/principle-attack-the-premise/SKILL.md) |
| 先减后加<br>Subtract Before You Add | 核心<br>core | [SKILL.md](skills/principle-subtract-before-you-add/SKILL.md) |
| 最小化读者负担<br>Minimize Reader Load | 核心<br>core | [SKILL.md](skills/principle-minimize-reader-load/SKILL.md) |
| 以终态为导向的执行<br>Outcome-Oriented Execution | 核心<br>core | [SKILL.md](skills/principle-outcome-oriented-execution/SKILL.md) |
| 体验优先<br>Experience First | 核心<br>core | [SKILL.md](skills/principle-experience-first/SKILL.md) |
| 穷尽设计空间<br>Exhaust the Design Space | 核心<br>core | [SKILL.md](skills/principle-exhaust-the-design-space/SKILL.md) |
| 造杠杆<br>Build the Lever | 核心<br>core | [SKILL.md](skills/principle-build-the-lever/SKILL.md) |
| 为领域建模<br>Model the Domain | 架构<br>architecture | [SKILL.md](skills/principle-model-the-domain/SKILL.md) |
| 边界纪律<br>Boundary Discipline | 架构<br>architecture | [SKILL.md](skills/principle-boundary-discipline/SKILL.md) |
| 类型系统纪律<br>Type System Discipline | 架构<br>architecture | [SKILL.md](skills/principle-type-system-discipline/SKILL.md) |
| 让操作幂等<br>Make Operations Idempotent | 架构<br>architecture | [SKILL.md](skills/principle-make-operations-idempotent/SKILL.md) |
| 先迁调用者，再删旧 API<br>Migrate Callers Then Delete Legacy APIs | 架构<br>architecture | [SKILL.md](skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) |
| 先分离，再串行化共享状态<br>Separate Before Serializing Shared State | 架构<br>architecture | [SKILL.md](skills/principle-separate-before-serializing-shared-state/SKILL.md) |
| 证明它真的能用<br>Prove It Works | 验证<br>verification | [SKILL.md](skills/principle-prove-it-works/SKILL.md) |
| 修根因<br>Fix Root Causes | 验证<br>verification | [SKILL.md](skills/principle-fix-root-causes/SKILL.md) |
| 把工作切成可验证单元<br>Sequence Work into Verifiable Units | 验证<br>verification | [SKILL.md](skills/principle-sequence-verifiable-units/SKILL.md) |
| 测行为，不测实现<br>Test Behavior, Not Implementation | 验证<br>verification | [SKILL.md](skills/principle-test-behavior-not-implementation/SKILL.md) |
| 解释这个数字<br>Explain the Number | 验证<br>verification | [SKILL.md](skills/principle-explain-the-number/SKILL.md) |
| 守住上下文窗口<br>Guard the Context Window | 委派<br>delegation | [SKILL.md](skills/principle-guard-the-context-window/SKILL.md) |
| 不阻塞在人身上<br>Never Block on the Human | 委派<br>delegation | [SKILL.md](skills/principle-never-block-on-the-human/SKILL.md) |
| 把教训编码进结构<br>Encode Lessons in Structure | 元原则<br>meta | [SKILL.md](skills/principle-encode-lessons-in-structure/SKILL.md) |

## 35 个功能技能
## The 35 Workflow Skills

| 技能<br>Skill | 用途<br>What it does | 文件<br>File |
|---|---|---|
| `/architect` | 写代码前先勾画类型、签名与模块结构<br>sketch types, signatures, and module structure before code | [SKILL.md](skills/architect/SKILL.md) |
| `/arena` | 同一任务并行多方案，跨厂商裁判评分，选底座并嫁接亮点<br>N parallel attempts at one brief, judged across vendors, merged into the best | [SKILL.md](skills/arena/SKILL.md) |
| `/automate-me` | 从历史对话挖掘你的工作习惯，生成你自己的 `-mode` 技能<br>mine your transcripts and draft your own `-mode` skill | [SKILL.md](skills/automate-me/SKILL.md) |
| `/benchmark-checklist` | 实测数字的七问体检<br>seven-question check for a measured number | [SKILL.md](skills/benchmark-checklist/SKILL.md) |
| `/blast-radius` | 找小改动在 diff 之外还可能弄坏什么，并跑代码验关键事实<br>what a small change could break outside itself, proven by running code | [SKILL.md](skills/blast-radius/SKILL.md) |
| `/bro` | 用大白话重说上一条回复<br>restate the last message in plain human language | [SKILL.md](skills/bro/SKILL.md) |
| `/correct` | 从历史错误挖出重复错误类别，在最高层根治<br>mine history for repeated mistake classes and fix them at the highest level | [SKILL.md](skills/correct/SKILL.md) |
| `/create-formal-verification-skill` | 为测试难覆盖的性质生成项目级形式化验证技能<br>create a project-level formal verification skill for properties tests rarely reach | [SKILL.md](skills/create-formal-verification-skill/SKILL.md) |
| `/create-verification-skill` | 生成 `verify-<app>` 项目技能，驱动真实应用并留证<br>generate a project-local verification skill that drives the real app and keeps evidence | [SKILL.md](skills/create-verification-skill/SKILL.md) |
| `/figure-it-out` | 没有现成剧本时，设计一次性、可审计的严谨流程<br>design a rigorous, auditable one-off playbook when no bundled one fits | [SKILL.md](skills/figure-it-out/SKILL.md) |
| `/how` | 讲清子系统当前如何运作<br>walk through how a subsystem works now | [SKILL.md](skills/how/SKILL.md) |
| `/in-your-own-words` | 让 agent 先用自己的话复述你的目标与问题<br>restate your goal and problem in its own words before starting | [SKILL.md](skills/in-your-own-words/SKILL.md) |
| `/interrogate` | 多模型对抗评审 diff，只留能复现的发现<br>have different models try to break a diff, keeping only findings a run proves | [SKILL.md](skills/interrogate/SKILL.md) |
| `/ketchup` | 汇报自上次发言以来的变化与待你拍板的事项<br>what changed since your last message, with every waiting call decidable | [SKILL.md](skills/ketchup/SKILL.md) |
| `/ketchup-video` | 把 `/ketchup` 汇报做成带字幕的短视频<br>the `/ketchup` catch-up as a short subtitled video of slides | [SKILL.md](skills/ketchup-video/SKILL.md) |
| `/maintain-formal-verification-skill` | 代码变更后把形式化验证拉回同步，区分漂移与 bug<br>bring formal verification back in line after code changes, separating drift from bugs | [SKILL.md](skills/maintain-formal-verification-skill/SKILL.md) |
| `/maintain-verification-skill` | 把验证技能与功能地图拉回与真实应用一致<br>bring a verification skill and its feature map back in line with the app | [SKILL.md](skills/maintain-verification-skill/SKILL.md) |
| `/make-bot-ui` | 生成按钮通过 webhook 唤醒 Grok Bot 的页面或仪表盘<br>build a page or dashboard whose buttons wake a Grok Bot over a webhook | [SKILL.md](skills/make-bot-ui/SKILL.md) |
| `/no-comments` | 评审前清注释，派出只读的 Comment Sicko<br>strip comments before review with the read-only Comment Sicko | [SKILL.md](skills/no-comments/SKILL.md) |
| `/no-prose` | 审计面向 agent 的散文，把规则编码成检查，其余盲测消融<br>audit agent-facing prose, encode enforceable rules, ablate the rest | [SKILL.md](skills/no-prose/SKILL.md) |
| `/poteto-help` | 帮你判断该用哪个技能、剧本或原则<br>find out which skill, playbook, or principle fits | [SKILL.md](skills/poteto-help/SKILL.md) |
| `/recall` | 从聊天历史与共享记忆重建某主题的近期上下文<br>rebuild recent context on a topic from your chat history and shared memory | [SKILL.md](skills/recall/SKILL.md) |
| `/reflect` | 把一次会话的教训变成对现有技能的修改提案<br>turn lessons from a finished task into proposed skill edits | [SKILL.md](skills/reflect/SKILL.md) |
| `/reframe` | 从你的文件与话语出发，帮你把目标说清楚<br>name what you are building from your files and words | [SKILL.md](skills/reframe/SKILL.md) |
| `/setup-pstack` | 检测可用模型，按角色配置模型与推理预算<br>detect available models and configure them per role | [SKILL.md](skills/setup-pstack/SKILL.md) |
| `/sharpen` | 把提示词改深不加大：专家做法、原始材料、外部验证<br>make a prompt deeper, not bigger: expert practice, raw material, outside checks | [SKILL.md](skills/sharpen/SKILL.md) |
| `/show-me-your-work` | 记录只追加的决策日志，交付前自审并请他厂商复核<br>keep an append-only decision log, self-audit, and get another vendor's review | [SKILL.md](skills/show-me-your-work/SKILL.md) |
| `/statechart` | 把 TLA+ 模型或 Lean 4 证明画成 Mermaid 图并指出最短违规路径<br>draw a TLA+ model or Lean 4 proof as Mermaid charts with shortest paths to breaks | [SKILL.md](skills/statechart/SKILL.md) |
| `/swarm` | 独立切片或竞赛分给 N 个 worker，各带完成谓词，汇总一份报告<br>fan out independent slices or races to N workers with done predicates and one report | [SKILL.md](skills/swarm/SKILL.md) |
| `/tdd` | 有廉价本地测试路径时，先写失败测试再修复<br>write the failing test first when a cheap local test path exists | [SKILL.md](skills/tdd/SKILL.md) |
| `/teach` | 结合 how + why 真正教会你一个改动或子系统<br>make you actually understand a change or subsystem using how and why | [SKILL.md](skills/teach/SKILL.md) |
| `/technical-writing` | 分层文档标准（Diátaxis + Google 开发者风格 + STE + Global English）<br>layered doc standard for docs, RFCs, READMEs, PR descriptions, commits | [SKILL.md](skills/technical-writing/SKILL.md) |
| `/typescript-best-practices` | 落地类型系统纪律的 TypeScript 规则与模式<br>TypeScript rules and patterns that ground type-system-discipline | [SKILL.md](skills/typescript-best-practices/SKILL.md) |
| `/unslop` | 去除文字里的 AI 腔（稳定编号规则）<br>remove AI tells from writing (stable numbered rules) | [SKILL.md](skills/unslop/SKILL.md) |
| `/why` | 从提交与 PR 讨论的历史记录回答“为什么这样写”<br>answer why code is shaped this way from the written record | [SKILL.md](skills/why/SKILL.md) |

## 技能参考文档与示例
## Skill References and Examples

- [skills/poteto-help/references/prompting.md](skills/poteto-help/references/prompting.md) — 官方“怎么写提示词”：五要素、留白、先加载上下文、先设计后计划、短跟进、离席前、一句话纠偏。
- [skills/poteto-help/references/prompting.md](skills/poteto-help/references/prompting.md) — the official guide to wording a prompt.
- [skills/poteto-help/references/recipes.md](skills/poteto-help/references/recipes.md) — 值得照抄的提示词清单。
- [skills/poteto-help/references/recipes.md](skills/poteto-help/references/recipes.md) — prompt recipes worth copying.
- [skills/typescript-best-practices/references/patterns.md](skills/typescript-best-practices/references/patterns.md) — TypeScript 类型模式示例。
- [skills/typescript-best-practices/references/patterns.md](skills/typescript-best-practices/references/patterns.md) — TypeScript pattern examples.
- [skills/statechart/references/render.md](skills/statechart/references/render.md) — statechart 渲染器参考。
- [skills/statechart/references/render.md](skills/statechart/references/render.md) — statechart renderer reference.
- [skills/create-verification-skill/references/feature-map-example/README.md](skills/create-verification-skill/references/feature-map-example/README.md) — 功能地图示例索引。
- [skills/create-verification-skill/references/feature-map-example/README.md](skills/create-verification-skill/references/feature-map-example/README.md) — feature-map example index.
- [skills/create-verification-skill/references/feature-map-example/create-note.md](skills/create-verification-skill/references/feature-map-example/create-note.md) — 示例：创建笔记。
- [skills/create-verification-skill/references/feature-map-example/create-note.md](skills/create-verification-skill/references/feature-map-example/create-note.md) — example: create a note.
- [skills/create-verification-skill/references/feature-map-example/search.md](skills/create-verification-skill/references/feature-map-example/search.md) — 示例：搜索。
- [skills/create-verification-skill/references/feature-map-example/search.md](skills/create-verification-skill/references/feature-map-example/search.md) — example: search.

## 子代理
## Subagents

- [agents/poteto-agent.md](agents/poteto-agent.md) — 委派子代理：干活前必须先读完 `poteto-mode` 全文（含内联原则索引）。
- [agents/poteto-agent.md](agents/poteto-agent.md) — delegate subagent that reads `poteto-mode` in full before any work.
- [agents/comment-sicko.md](agents/comment-sicko.md) — 只读、厌恶注释的评论家，通常经 `/no-comments` 调用。
- [agents/comment-sicko.md](agents/comment-sicko.md) — the read-only comment-hating reviewer, usually invoked through `/no-comments`.

## 官方指南（docs/guide）
## Official Guide (docs/guide)

- [docs/guide/README.md](docs/guide/README.md) — 指南总览与阅读路线。
- [docs/guide/README.md](docs/guide/README.md) — guide overview and reading path.
- [docs/guide/01-setup.md](docs/guide/01-setup.md) — 安装与 `/setup-pstack`。
- [docs/guide/01-setup.md](docs/guide/01-setup.md) — setup and `/setup-pstack`.
- [docs/guide/02-poteto-mode.md](docs/guide/02-poteto-mode.md) — 用 `/poteto-mode` 路由工作，以及怎么写一个好提示词。
- [docs/guide/02-poteto-mode.md](docs/guide/02-poteto-mode.md) — route work through `/poteto-mode` and write a good prompt.
- [docs/guide/03-understand.md](docs/guide/03-understand.md) — 理解：`/how`、`/why`、`/teach`、`/recall` 等。
- [docs/guide/03-understand.md](docs/guide/03-understand.md) — understand: `/how`, `/why`, `/teach`, `/recall`, and friends.
- [docs/guide/04-design.md](docs/guide/04-design.md) — 设计：先原型、先定形状，再写计划。
- [docs/guide/04-design.md](docs/guide/04-design.md) — design before you write code.
- [docs/guide/05-build-and-clean.md](docs/guide/05-build-and-clean.md) — 构建与清理。
- [docs/guide/05-build-and-clean.md](docs/guide/05-build-and-clean.md) — build and clean.
- [docs/guide/06-verify-and-ship.md](docs/guide/06-verify-and-ship.md) — 验证与交付上线。
- [docs/guide/06-verify-and-ship.md](docs/guide/06-verify-and-ship.md) — verify and ship.
- [docs/guide/07-overnight.md](docs/guide/07-overnight.md) — 过夜运行与自主循环。
- [docs/guide/07-overnight.md](docs/guide/07-overnight.md) — overnight runs and autonomous loops.
- [docs/guide/08-principles.md](docs/guide/08-principles.md) — 用原则名纠偏：24 条原则简表。
- [docs/guide/08-principles.md](docs/guide/08-principles.md) — steer with principle names: the 24 in brief.
- [docs/guide/09-make-it-yours.md](docs/guide/09-make-it-yours.md) — 变成你自己的：`/automate-me`、`/setup-pstack`、`/correct`。
- [docs/guide/09-make-it-yours.md](docs/guide/09-make-it-yours.md) — make it yours.
- [docs/guide/10-recipes-and-pitfalls.md](docs/guide/10-recipes-and-pitfalls.md) — 配方与坑。
- [docs/guide/10-recipes-and-pitfalls.md](docs/guide/10-recipes-and-pitfalls.md) — recipes and pitfalls.
- [docs/harness/claude-code.md](docs/harness/claude-code.md) — Claude Code 适配：Cursor 名称与 Claude Code 工具、模型、路径的映射。
- [docs/harness/claude-code.md](docs/harness/claude-code.md) — Claude Code adapter: mapping Cursor names to Claude Code tools, models, and paths.

## 休眠自动化包（automations/benny）
## Dormant Automation Pack (automations/benny)

- [automations/benny/README.md](automations/benny/README.md) — benny 自动化包说明。
- [automations/benny/README.md](automations/benny/README.md) — benny automation pack overview.
- [automations/benny/FOR_AGENTS.md](automations/benny/FOR_AGENTS.md) — 安装与运行 benny 的入口说明。
- [automations/benny/FOR_AGENTS.md](automations/benny/FOR_AGENTS.md) — setup entry point for agents installing and running benny.
- [automations/benny/skills/setup-benny/SKILL.md](automations/benny/skills/setup-benny/SKILL.md) — 配置 benny 及其分诊、复现自动化。
- [automations/benny/skills/setup-benny/SKILL.md](automations/benny/skills/setup-benny/SKILL.md) — configure benny and its triage and repro automations.
- [automations/benny/skills/triage-issue-reports/SKILL.md](automations/benny/skills/triage-issue-reports/SKILL.md) — 分诊 Slack 问题报告。
- [automations/benny/skills/triage-issue-reports/SKILL.md](automations/benny/skills/triage-issue-reports/SKILL.md) — triage Slack issue reports.
- [automations/benny/skills/triage-issue-reports/references/routing.example.md](automations/benny/skills/triage-issue-reports/references/routing.example.md) — 路由配置示例。
- [automations/benny/skills/triage-issue-reports/references/routing.example.md](automations/benny/skills/triage-issue-reports/references/routing.example.md) — routing configuration example.
- [automations/benny/skills/reproduce-and-fix-issues/SKILL.md](automations/benny/skills/reproduce-and-fix-issues/SKILL.md) — 通过应用控制适配器复现已分诊的缺陷并验证修复。
- [automations/benny/skills/reproduce-and-fix-issues/SKILL.md](automations/benny/skills/reproduce-and-fix-issues/SKILL.md) — reproduce triaged bugs through an app-control adapter and verify fixes.
- [automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md](automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md) — 控制适配器参考。
- [automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md](automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md) — control adapter reference.
- [automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md](automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md) — 功能地图示例。
- [automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md](automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md) — feature-map example.
- [automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md](automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md) — 验证已有修复的参考步骤。
- [automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md](automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md) — reference for verifying an existing fix.
- [automations/benny/templates/reproduce-automation-prompt.md](automations/benny/templates/reproduce-automation-prompt.md) — 复现自动化提示词模板。
- [automations/benny/templates/reproduce-automation-prompt.md](automations/benny/templates/reproduce-automation-prompt.md) — reproduce automation prompt template.
- [automations/benny/templates/triage-automation-prompt.md](automations/benny/templates/triage-automation-prompt.md) — 分诊自动化提示词模板。
- [automations/benny/templates/triage-automation-prompt.md](automations/benny/templates/triage-automation-prompt.md) — triage automation prompt template.

## 规范与校验
## Conventions and Validation

- [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md) — 排版规范、术语表、22 个剧本定名与 24 条原则规范译名。
- [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md) — layout rules, terminology, fixed playbook names, and canonical principle names.
- [tools/validate_bilingual.py](tools/validate_bilingual.py) — 校验英文原行是否齐全有序、每段是否有中文配对，并统计中文覆盖量。先取上游 `cursor/plugins` 的 `pstack/` 快照（提交 `559923e`），再运行 `python tools/validate_bilingual.py --source <pstack 目录>`（或设环境变量 `PSTACK_SOURCE`）。
- [tools/validate_bilingual.py](tools/validate_bilingual.py) — checks that every English source line appears in order with a Chinese pair and reports Chinese coverage. Check out upstream `cursor/plugins` at `pstack/` (commit `559923e`), then run `python tools/validate_bilingual.py --source <pstack-dir>` (or set `PSTACK_SOURCE`).
