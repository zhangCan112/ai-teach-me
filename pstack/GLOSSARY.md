# PStack Glossary（术语表）

pstack（土豆姐 Lauren Tan 的 agent 技能包与工程原则，v0.15.51）课程用语的统一口径。**课程、速查表与后续学习记录一律使用这里的名字**；英文原名保留，方便直接对回仓库与提示词。

## 身份与总体

**pstack**:
Lauren Tan（@poteto，中文圈"土豆姐"）开源的 agent 技能包：一组纯 Markdown 的 Agent Skills（`skills/<name>/SKILL.md`）、22 个 playbook、2 个子代理，MIT 协议，上游在 `cursor/plugins/pstack`。名字在调侃 Gary Tan 的 gstack。核心口号：**if you want to go fast, go deep first**（想快，先深）。
_Avoid_: 进程栈工具 pstack；"插件框架"；"多开模板"

**poteto-mode（`/poteto-mode`）**:
pstack 的唯一总入口（router skill）。读请求 → 匹配 22 个 playbook 之一 → 把步骤原文抄进 todo → 按步骤路由其他技能；内联原则索引、不可协商项、自主权与子代理规则。绝大多数任务只打这一个命令。
_Avoid_: "主技能"、"总代理"

**Playbook（剧本）**:
`skills/poteto-mode/playbooks/<title>.md` 里的任务类型步骤清单，不是独立 slash 命令。结构固定：标题 → 一句**所有权宣言**（You own …）→ 少量理念/消歧 → 编号步骤（闸门、工具、委派）→ `**Reply:**` 证据契约。共 22 个。语音误写的 "Piecebag" 即指它。
_Avoid_: 工作流模板、SOP 文档、攻略

**Workflow skill（功能技能）**:
36 个非原则类技能目录中除 `poteto-mode` 外的可调用工具（如 `/how`、`/why`、`/architect`、`/arena`、`/interrogate`、`/tdd`、`/create-verification-skill`、`/correct`）。按需由 playbook 步骤调用，也可手动点名。
_Avoid_: 插件、工具函数

**Principle（原则）**:
24 个 `principle-*` 单规则技能（每条 10–20 行），在 `poteto-mode` 里以一句话索引内联，适用时再读叶文件。回复里必须点名"哪条原则改变了哪个决定"；用户用原则名一句话纠偏。
_Avoid_: 规范、口号、价值观

**disable-model-invocation**:
frontmatter 字段。60 个技能里 59 个设为 `true`：模型不得自行调用，只有用户输入 `/name` 或别的技能显式读取文件时才生效；唯一例外是 `setup-pstack`。防止技能"自作主张"触发，把入口收敛到 `/poteto-mode`。

**Subagent（子代理）**:
由主对话派出的独立上下文工人。pstack 的两个专用子代理是 `poteto-agent`（委派工人，必须先读完 `poteto-mode` 全文）与 `comment-sicko`（只读厌注释评论家）。主对话负责 plan / review / verify，并"拥有"子代理的全部产出。

**worker.md**:
技能文件夹里的 11 行工人守则。任何被派出的 agent，kickoff 第一行必须是 `Read <path>/worker.md before anything else.`。内容：你是为 operator 干活；kickoff 的门槛就是全部门槛；有问题只报告不阻塞；不调问人工具；PR 一律 ready；PR body 六标题。
_Avoid_: worker 提示词、子代理文档

**Non-negotiables（不可协商项）**:
`poteto-mode` 的硬性触发清单：首条消息先复述目标与最小改动；子代理开场必读 worker.md；能跑的事先原型不问人；写代码先命名数据形状；跨边界 → architect、扇出 → swarm、比稿 → arena、争议设计 → interrogate；散文必过 unslop；文档/PR/commit 走 technical-writing；提交前 deslop、评审前 no-comments；实测数字过 benchmark-checklist；长任务/无人值守用 show-me-your-work；回复点名原则。

**Ownership line（所有权宣言）**:
每个 playbook 标题下第一句加粗的 "You own …"：明确 lead agent 亲自负责、不可下放的那件事（如 Bug fix 的 "You own this task. Plan, review, verify."、Shipping 的 "You own what lands."、Hillclimb 的 "You own the metric and the experiment's integrity."）。

**Reply contract（`**Reply:**` 证据契约）**:
playbook 末尾一行规定最终回复必须包含的证据（如 Bug fix：逐字粘贴失败→通过的复现输出；Perf：baseline、post-fix、delta、artifact path）。没有证据不算完成。

**figuring-it-out（`/figure-it-out`）**:
没有现成 playbook 时设计一次性 playbook 的技能：先定可证伪的 done predicate、量化范围、定严格度，再拆原子可验证单元、设计验证 harness、跑假设循环、用 show-me-your-work 留审计线索。大型、跨切面、无人值守任务默认路由到这里。

## 验证与交付

**Verification skill（`verify-<app>`）**:
由 `/create-verification-skill` 生成的项目级技能：像用户一样启动、驱动、观察真实应用并留证据（Launch / Doctor / Drive / Evidence / Cleanup / Helpers + Feature Map）。官方指南称它是"全套收益第一"的基础设施；配 `/maintain-verification-skill` 每天校对。

**Feature Map**:
`verify-<app>/features/` 下的功能地图（README 索引 + 每功能一文件，四个固定 H2：Sub-features、How to get to it (user POV)、Driving it with `<harness>`、Gotchas）。作者称之为"物化记忆"——代码库记忆的压缩版。

**Formal verification skill（形式化验证技能）**:
由 `/create-formal-verification-skill` 生成的项目技能：针对测试难覆盖的性质（竞态、重试、状态机、解析器、unsafe），按问题选工具（TLA+ 建模 / 代码级验证器 / 证明助手），只验证一个性质，并且必须先在"坏变体"上看见它失败；配 `/statechart` 把 TLA+ 模型或 Lean 4 证明画成 Mermaid。配 `/maintain-formal-verification-skill` 在代码变更后把验证拉回同步。

**Prove It Works（原则）**:
完成前必须对着真实产物验证（跑功能、读真实值、看 diff），不能拿代理指标（"能编译"、自述、缓存输出）当证明。对应的 pstack 文化是**证据契约**：`PASS` / `PASS+NOTES` / `FAIL`、失败→通过输出、前后视频。

**Benchmark checklist（`/benchmark-checklist`）**:
实测数字的七问体检（为何不是两倍？调优了吗？突破物理极限了吗？出错了吗？可复现吗？端到端有意义吗？计时区内真干活了吗？），结论只能是 faster / slower / no measurable difference / inconclusive。

**Show me your work（`/show-me-your-work`）**:
只追加的决策日志 `decisions.tsv`（ts、phase、decision、why、evidence、result），长任务/无人值守每轮记一行；交付前对转录本自审，再由另一厂商模型复核并在回复末尾给 `Attention` 段。

## 评审与多代理

**arena（`/arena`）**:
同一份 brief 并行交给 N 个候选（默认来自不同模型家族），每个在独立 worktree/目录；跨厂商裁判按 rubric 打分；协调者通读所有候选，选一个底座（base），手工嫁接（graft）败者亮点，最后验证。

**swarm（`/swarm`）**:
把互相独立的工作切片或竞赛（race）分给 N 个 worker，各带完成谓词（PASS / ISSUES / BLOCKED），最后汇总一份报告。与 arena 的区别：arena 是同一任务多方案选优，swarm 是切片覆盖或竞赛。

**interrogate（`/interrogate`）**:
多模型对抗评审： adversary 只保留**用真实运行复现出来**的发现（命令 + 输出 + 与意图的矛盾），其余进 Dropped 列表；不自动改代码。

**blast-radius（`/blast-radius`）**:
找"小改动在 diff 之外还可能弄坏什么"，核心是找出那个"之所以安全"的关键事实并用**跑代码**证明它（五级把握阶梯：你说→你指→你推演→你跑→你在真实应用里复现）。

**Trust ladder（信任阶梯）**:
先能信任一个 agent 的深度（验证、证据、环境），再谈并行规模；"Trying to parallelize agents you don't trust yet is a huge waste of tokens."

**Guard the context window / Never block on the human / Separate before serializing shared state**:
三条多代理原则：大块阅读交给子代理只回摘要；可逆的事先做后报，只对不可逆动作停下来确认；并发写同一对象前先拆开（各自 worktree / 文件 / key），只有真不变量才串行化。

## 写作与自省

**slop / unslop / deslop**:
slop = AI 味的低质产出；`/unslop` 去除文字里的 AI 腔（不写长破折号、不堆三段式、不空泛归因等 30 条稳定编号规则）；`/deslop`（在 `cursor-team-kit`，不在 pstack 内）清代码里的赘述注释、死兼容路径与越界修改。

**Comment Sicko（`/no-comments`）**:
pstack 的第二个子代理：只读、厌恶注释的评论家。只放过许可证头、公共 API 文档注释、外部依赖/平台强制的行为、指向 issue/RFC 的链接；其余删除或标记 `MUST KILL`（需要重构根治），从不改代码。

**no-prose（`/no-prose`）**:
审计面向 agent 的散文（AGENTS.md、rules、skills、架构文档）：能编码成类型/lint/测试的先编码并删除原文；剩余文字做三组（全量 / 仅领域 / 极简）盲测消融，按预登记规则删除不达标者。

**correct（`/correct`）**:
从提交、回滚、review 评论里挖出重复两次以上的错误类别，按"架构 → 类型/lint/CI（报错要说出替代做法）→ 测试 → 文档（最后）"在最高层根治；每条新检查必须能在真实历史错误上先红。

**reflect（`/reflect`）与 automate-me（`/automate-me`）**:
`/reflect` 把一次会话里"能改变未来决定"的教训转成对现有技能的修改提案（Accepted / Rejected / Backlog，改前须批准）；`/automate-me` 从你的历史对话挖出你的工作习惯，生成你自己的 `<name>-mode` 技能（经 unslop、开 PR）。

**evals（`/evals` playbook）**:
给技能/提示词改动做的盲测实验：预登记阈值、净化目录名（不出现 eval/test/judge 等词）、有机提示词、并行候选、先确定性评分再交给另一厂商的盲裁判、从转录本核查"到底读了哪些文件"、读完全部输出再下结论。

**figure-it-out / prototype / sharpen / reframe / in-your-own-words**:
五个"动手前"技能：设计专属流程；用丢弃式原型替实验回答问题；把提示词改深不加大（专家会多做什么/最原始材料/方法工具/外部验证）；教你领域专业词并重写描述；让 agent 用大白话复述目标与问题。

**trust-before-loops / overnight contract（过夜契约）**:
把任务交给循环前必须先建立信任（你亲手做过或看 agent 做过、它有验证工具和信号、每阶段能自证并停线、你读过转录本并把重复失败变成检查）。过夜提示词固定要素：目标 + 可判定的 done + 隔离 worktree/云代理 + 决策日志 + 预先授权（别问我直接提交）+ 退出条件（真卡住就停下写原因）。

**loops**:
`/loop` 是 Cursor/Claude Code 内置命令（不是 pstack 技能）；pstack 的 `autonomous-run` playbook 给它装上"可证伪退出谓词 + 每轮最小改动 + 验证→提交/回滚 + 每轮记一行日志"的纪律。"时长不是完成条件。"

**pstack 的"消失"宣言**:
作者多次说 pstack 是正在消失的插件，模型越强、说明越短；最耐久的资产是 24 条短原则与通用流程，而不是越来越厚的规则文字。

## 24 条原则的规范中文译名（2026-12-22 起用）

与 `lessons/0003b-principles-24-explained.html`（专题课 A）和 `reference/0004-principles-24.html` 保持一致；英文名是纠偏时喊的名字，中文名帮助理解。

**Core（核心组）**
- **Laziness Protocol** —— 懒惰协议（对代码量的懒惰：最小且解决问题，不是偷懒）
- **Foundational Thinking** —— **根基思维**（先定数据形状、脚手架、并发共享；不是泛称"基础原则"）
- **Redesign from First Principles** —— **从第一性原理重新设计**（假设新需求第一天就在，重想整体、增量交付）
- **Attack the Premise** —— 攻击前提（同前提的多次失败 → 写下并测试前提）
- **Subtract Before You Add** —— 先减后加
- **Minimize Reader Load** —— 最小化读者负担
- **Outcome-Oriented Execution** —— 以终态为导向的执行
- **Experience First** —— 体验优先
- **Exhaust the Design Space** —— 穷尽设计空间
- **Build the Lever** —— 造杠杆（造工具）

**Architecture（架构组）**
- **Model the Domain** —— 为领域建模
- **Boundary Discipline** —— 边界纪律
- **Type System Discipline** —— 类型系统纪律
- **Make Operations Idempotent** —— 让操作幂等
- **Migrate Callers Then Delete Legacy APIs** —— 先迁调用者，再删旧 API
- **Separate Before Serializing Shared State** —— 先分离，再串行化共享状态（前身 noodle 旧版为 serialize-shared-state-mutations，后改向）

**Verification（验证组）**
- **Prove It Works** —— 证明它真的能用
- **Fix Root Causes** —— 修根因
- **Sequence Work into Verifiable Units** —— 把工作切成可验证单元
- **Test Behavior, Not Implementation** —— 测行为，不测实现
- **Explain the Number** —— 解释这个数字

**Delegation（委派组）**
- **Guard the Context Window** —— 守住上下文窗口
- **Never Block on the Human** —— 不阻塞在人身上

**Meta（元原则）**
- **Encode Lessons in Structure** —— 把教训编码进结构

**被淘汰的 noodle 原则**：`cost-aware-delegation`（按轮次预算估算委派成本）——未进入 pstack 的 24 条。
