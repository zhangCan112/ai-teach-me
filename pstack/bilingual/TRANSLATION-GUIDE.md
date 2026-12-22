# 翻译与排版规范
# Translation and Layout Guide

本文件规定 `pstack/bilingual/` 的排版格式、术语口径与翻译标准；它同时也是格式示例。所有译文文件都遵循同一套规范。

This file defines the layout, terminology, and translation standard for `pstack/bilingual/`. It doubles as a worked example of the format. Every translated file follows the same rules.

## 底本与范围
## Source Baseline and Scope

底本为上游 `cursor/plugins` 仓库的 `pstack/` 目录，提交 `559923e0c8236ab1ca43d0ccf56a634248053548`（2026-12-22），`plugin.json` 版本 `0.15.51`。译文目录与底本目录逐文件一一对应，相对路径完全相同。

The source is the `pstack/` directory of upstream `cursor/plugins` at commit `559923e0c8236ab1ca43d0ccf56a634248053548` (2026-12-22), `plugin.json` version `0.15.51`. The bilingual tree mirrors the source tree one-to-one with identical relative paths.

覆盖范围：根目录 `README.md`；`skills/` 下全部 `SKILL.md`、22 个 playbook、`worker.md`、全部 `references/` 文档；`agents/` 两个子代理；`docs/guide/` 全部 11 篇与 `docs/harness/claude-code.md`；`automations/benny/` 休眠自动化包的全部 Markdown。`skills/statechart/scripts/test/**/report.md` 是脚本测试夹具的自动生成输出，不属于技能正文，未收录。

Coverage: root `README.md`; every `SKILL.md`, the 22 playbooks, `worker.md`, and every `references/` document under `skills/`; both subagents under `agents/`; all 11 pages under `docs/guide/` plus `docs/harness/claude-code.md`; and every Markdown file of the dormant `automations/benny/` pack. `skills/statechart/scripts/test/**/report.md` are auto-generated fixtures for script tests rather than skill prose, so they are not included.

## 总原则
## General Principles

信：完整、准确、不增删。原文的每一个标题、段落、列表项、表格行、代码块和链接都要有对应译文，不概括、不跳过、不擅自补充原文没有的解释。情态动词（must、never、only、default 等）与条件、数字、路径、模型名一律不得弱化或改动。

Faithful: complete and accurate with nothing added or removed. Every heading, paragraph, list item, table row, code block, and link in the source must have a counterpart. Never summarize, skip, or add explanations the source does not contain. Modality (must, never, only, default), conditions, numbers, paths, and model names must not be weakened or altered.

达：用自然、克制的现代汉语技术写作。原文是直截了当的祈使句和短句，译文也保持这种语气，不写成冗长的书面腔，不堆“的”字，不照搬英文语序。长句可以按中文习惯拆分，但逻辑关系必须保留。

Expressive: natural, restrained modern Chinese technical prose. The source uses direct imperatives and short sentences; keep that voice instead of stiff, wordy prose or English word order. Long English sentences may be split where Chinese reads better, but the logical relations must survive.

雅：术语前后一致，句式干净，标点规范。中文行使用全角标点（，。；：！？、“”），英文原文行保留原文标点与大小写，一字不改。

Elegant: consistent terminology, clean sentences, proper punctuation. Chinese lines use full-width punctuation (，。；：！？、“”); English original lines keep the source punctuation and capitalization verbatim.

## 交替规则
## Alternating Rule

中文在前，英文原文在后。每个逻辑块都是“一行（或一段）中文，一行（或一段）英文原文”成对出现，英文原文逐字保留，便于对照与回查。

Chinese comes first, the English original second. Every logical block appears as a pair: the Chinese line (or paragraph), then the English original line (or paragraph) verbatim, so the two can be compared and checked.

### 标题
### Headings

中文标题行在上，紧跟同级别的英文原标题行，中间不空行；英文标题之后空一行。

The Chinese heading goes first, immediately followed by the original English heading at the same level with no blank line between them; leave one blank line after the English heading.

```markdown
## 不可协商项
## Non-negotiables

下面的“原则”一节是每一条触发规则的依据。

The Principles section below grounds every trigger.
```

标题里的行内代码、链接原样保留。原文没有一级标题的技能文件，译文也不新增标题。

Inline code and links inside headings stay intact. When a source skill file has no H1, the translation adds none.

### 段落
### Paragraphs

中文译文段落在前，空一行，英文原文段落在后，再空一行。英文原文不重新折行。

The Chinese paragraph comes first, then one blank line, then the English original paragraph, then another blank line. Do not reflow the English original.

```markdown
在回复中，点名每条影响了决策的原则，并说明它具体改变了哪个选择。

In your reply, name each principle that shaped a decision and the specific choice it changed.
```

### 列表
### Lists

列表保持原来的标记与缩进层级。每个列表项先在原标记后写中文，下一行缩进对齐写英文原文；嵌套列表在各自层级重复同一规则。

Keep the original markers and indentation. In each list item, write the Chinese after the original marker, then put the English original on the next line aligned with the Chinese text; repeat the same rule at each nesting level.

```markdown
- **目标。** 说明哪里不对，或者你想要什么。
  **The goal.** Say what's wrong, or what you want.
- 一个靠动手跑一下就能定夺的分叉：按 `playbooks/prototype.md` 做原型，不要发问。
  A fork you could settle by running something: prototype it per `playbooks/prototype.md` instead of asking.

1. 第一步中文译文
   English original first step.
   - 子项中文译文
     English original sub-item.
```

### 引用块
### Blockquotes

引用块每行仍以 `>` 开头；中文引用在上，中间一行只有 `>`，英文原文在下。

Each blockquote line still starts with `>`. Put the Chinese quote first, a bare `>` line in the middle, and the English original last.

```markdown
> 你正在为一位资深工程师撰写架构说明。
>
> You are writing an architectural explanation for a senior engineer.
```

### 表格
### Tables

保持行列结构与列数不变。表头行和每个数据行里，每个单元格写成“中文译文`<br>`英文原文”；分隔行原样保留。链接在中文和英文两侧都保留，目标地址不变。单元格内不得出现未转义的 `|`。

Keep the row and column structure and column count unchanged. In the header row and every data row, each cell is written as Chinese translation `<br>` English original; keep separator rows verbatim. Links keep the same targets on both the Chinese and English side. Never leave an unescaped `|` inside a cell.

```markdown
| 剧本<br>playbook | 用途<br>for |
|---|---|
| [调查](./skills/poteto-mode/playbooks/investigation.md)<br>[investigation](./skills/poteto-mode/playbooks/investigation.md) | 只读问题。<br>a read-only question. |
```

### Frontmatter（YAML 元数据）
### Frontmatter (YAML Metadata)

技能与子代理文件顶部的 YAML frontmatter 原样保留，所有字段和取值都不得改动。只在 `description:` 原行下方增加一行 YAML 注释，给出中文翻译：`# description（中文）：……`。注释必须写成单行，不能换行，也不能改动原字段。

Keep the YAML frontmatter at the top of skill and agent files verbatim; do not change any field or value. Add exactly one YAML comment line directly below the original `description:` line with the Chinese translation: `# description（中文）：...`. The comment stays on a single line and does not alter the original fields. When the original description is a folded block scalar (`description: >-`, as in `skills/make-bot-ui/SKILL.md`), place the comment after the folded block ends and before the next key so the YAML stays parseable.

```yaml
---
name: principle-prove-it-works
description: "Apply after completing a task, before declaring done. Verify against the real artifact, not a proxy, self-report, or 'it compiles.'"
# description（中文）：在完成任务之后、宣布完成之前使用。要对照真实产物验证，不要拿代理指标、自述或“能编译”当证明。
disable-model-invocation: true
---
```

### 代码块
### Code Blocks

代码块的外围围栏、语言标记、缩进和代码内容全部原样保留，包括 `bash`、`ts`、`tsx`、`json`、`yaml`、`sh`、`css`、`mermaid`、`markdown` 等。代码内的注释不翻译。

Keep every fence, language tag, indentation, and code line verbatim, including `bash`, `ts`, `tsx`, `json`, `yaml`, `sh`, `css`, `mermaid`, and `markdown` blocks. Do not translate comments inside code.

`text` 围栏（或无语言标记的围栏）如果装的是自然语言示例或提示词，则在围栏内成对翻译：每条中文译文行在前，英文原行在后，命令前缀、占位符、标识符不变。多行英文示例按逻辑行配对，中文在上、英文原行在下。纯命令行、配置键、占位符（如 `/add-plugin pstack`、`{{BENNY_CONFIG_PATH}}`、`[benny:bug]`）不翻译，原样保留一次。

When a `text` fence (or an untagged fence) holds natural-language examples or prompts, translate inside the fence in pairs: each Chinese line comes first, its English original next, with command prefixes, placeholders, and identifiers unchanged. Pair multi-line examples by logical line, Chinese above and English below. Pure commands, config keys, and placeholders such as `/add-plugin pstack`, `{{BENNY_CONFIG_PATH}}`, or `[benny:bug]` stay verbatim once.

原文：

```text
/poteto-mode users get two notifications after a retry. repro first, then fix and verify.
```

译文：

```text
/poteto-mode 用户在重试后会收到两条通知。先复现，再修复并验证。
/poteto-mode users get two notifications after a retry. repro first, then fix and verify.
```

### 图片、HTML 与链接
### Images, HTML, and Links

图片只保留一行：替代文本写成“中文`<br>`英文原文”，路径不变。`<details>`、`</details>` 原样保留；`<summary>` 写成 `<summary>中文<br>English original</summary>`。普通链接在中文行翻译链接文字、保留原地址；英文原行一字不改。

Keep an image on a single line: write its alt text as Chinese `<br>` English original, with the path unchanged. Keep `<details>` and `</details>` verbatim; write `<summary>` as `<summary>Chinese<br>English original</summary>`. For ordinary links, translate the link text in the Chinese line and keep the URL; the English original line stays untouched.

```markdown
![中文描述<br>A dispatcher pulls a switch lever ...](./images/router.jpg)
```

## 术语口径
## Terminology

下表是统一译名；中文行里首次出现时可附英文原词，之后直接使用中文。反引号里的命令、技能名、文件路径、字段名、模型 slug、产品名一律不译。

The table below fixes the shared translations. In Chinese lines you may gloss the English term on first use, then use the Chinese term alone. Commands, skill names, file paths, field names, model slugs, and product names in backticks are never translated.

| 英文<br>English | 中文<br>Chinese |
|---|---|
| playbook<br>playbook | 剧本<br>playbook |
| workflow skill<br>workflow skill | 功能技能<br>workflow skill |
| principle<br>principle | 原则<br>principle |
| router<br>router | 路由器<br>router |
| skill<br>skill | 技能<br>skill |
| subagent<br>subagent | 子代理<br>subagent |
| agent<br>agent | agent（保留原词）<br>agent (keep as is) |
| harness<br>harness | harness（宿主环境）<br>harness (host environment) |
| operator<br>operator | 操作者<br>operator |
| worker<br>worker | worker（保留原词）<br>worker (keep as is) |
| kickoff<br>kickoff | 启动指令（kickoff）<br>kickoff brief |
| brief<br>brief | 任务简报（brief）<br>brief |
| ownership line<br>ownership line | 所有权宣言<br>ownership line |
| reply contract<br>reply contract | 证据契约<br>reply contract |
| Non-negotiables<br>Non-negotiables | 不可协商项<br>Non-negotiables |
| gate<br>gate | 闸门<br>gate |
| todolist<br>todolist | todo 列表 / `todolist` 工具<br>todo list / the `todolist` tool |
| worktree<br>worktree | worktree（工作树）<br>worktree |
| diff<br>diff | diff（差异）<br>diff |
| stack<br>stack | PR 栈（堆叠的 PR）<br>stack (stacked PRs) |
| shipping<br>shipping | 交付上线<br>shipping |
| babysit<br>babysit | 看护<br>babysit |
| hillclimb<br>hillclimb | 指标爬坡（hillclimb）<br>hillclimb |
| baseline<br>baseline | 基线<br>baseline |
| rubric<br>rubric | 评分标准（rubric）<br>rubric |
| judge<br>judge | 裁判<br>judge |
| candidate<br>candidate | 候选方案<br>candidate |
| eval<br>eval | 评测（eval）<br>eval |
| ablation<br>ablation | 消融<br>ablation |
| verification skill<br>verification skill | 验证技能<br>verification skill |
| feature map<br>feature map | 功能地图<br>feature map |
| formal verification<br>formal verification | 形式化验证<br>formal verification |
| statechart<br>statechart | 状态图（statechart）<br>statechart |
| evidence<br>evidence | 证据<br>evidence |
| predicate<br>predicate | 谓词<br>predicate |
| done predicate<br>done predicate | 完成谓词<br>done predicate |
| falsifiable<br>falsifiable | 可证伪的<br>falsifiable |
| blind / blinded<br>blind / blinded | 盲测 / 盲评<br>blind / blinded |
| transcript<br>transcript | 转录本<br>transcript |
| checkout<br>checkout | checkout（工作副本）<br>checkout (working copy) |
| pre-register<br>pre-register | 预登记<br>pre-register |
| instrumentation<br>instrumentation | 插桩<br>instrumentation |
| repro<br>repro | 复现（repro）<br>repro |
| root cause<br>root cause | 根因<br>root cause |
| slop<br>slop | slop（AI 味的低质产出）<br>slop (low-quality AI-flavored output) |
| unslop<br>unslop | 去 AI 腔（`unslop`）<br>unslop |
| deslop<br>deslop | 清理代码赘余（`deslop`）<br>deslop |
| Comment Sicko<br>Comment Sicko | Comment Sicko（保留专名）<br>Comment Sicko (proper noun) |
| gate (verb)<br>gate (verb) | 把关<br>gate |

## 22 个剧本的定名
## Fixed Names for the 22 Playbooks

| 英文<br>English | 中文<br>Chinese |
|---|---|
| Investigation<br>Investigation | 调查<br>Investigation |
| Bug fix<br>Bug fix | 修复缺陷<br>Bug fix |
| Perf issue<br>Perf issue | 性能问题<br>Perf issue |
| Hillclimb<br>Hillclimb | 指标爬坡<br>Hillclimb |
| Runtime forensics<br>Runtime forensics | 运行时取证<br>Runtime forensics |
| Trace forensics<br>Trace forensics | 追踪取证<br>Trace forensics |
| Feature<br>Feature | 新功能<br>Feature |
| Refactoring<br>Refactoring | 重构<br>Refactoring |
| Prototype<br>Prototype | 原型<br>Prototype |
| Visual parity<br>Visual parity | 视觉一致性<br>Visual parity |
| Authoring a skill<br>Authoring a skill | 编写技能<br>Authoring a skill |
| Eval<br>Eval | 评测<br>Eval |
| Babysit<br>Babysit | 看护<br>Babysit |
| Shipping<br>Shipping | 交付上线<br>Shipping |
| Autonomous run<br>Autonomous run | 自主运行<br>Autonomous run |
| Autopilot-full<br>Autopilot-full | 全自动驾驶<br>Autopilot-full |
| Autopilot-stack<br>Autopilot-stack | 自动驾驶栈<br>Autopilot-stack |
| Session pickup<br>Session pickup | 会话接手<br>Session pickup |
| Pause safely<br>Pause safely | 安全暂停<br>Pause safely |
| Multi-phase plan<br>Multi-phase plan | 多阶段计划<br>Multi-phase plan |
| Worktree cleanup<br>Worktree cleanup | 工作树清理<br>Worktree cleanup |
| Opening a PR<br>Opening a PR | 发起 PR<br>Opening a PR |

## 24 条原则的规范译名
## Canonical Chinese Names for the 24 Principles

这些译名与课程 `GLOSSARY.md` 和专题课 A 保持一致。中文行里提到原则时使用中文名；如果原文用反引号或粗体给出 kebab-case 标识（如 `principle-prove-it-works` 或 **prove-it-works**），标识本身保留不动。

These names match the course `GLOSSARY.md` and Lesson 3A. Use the Chinese name in Chinese lines; when the source gives a kebab-case identifier in backticks or bold (such as `principle-prove-it-works` or **prove-it-works**), keep the identifier as is.

| 英文<br>English | 中文<br>Chinese |
|---|---|
| Laziness Protocol<br>Laziness Protocol | 懒惰协议<br>Laziness Protocol |
| Foundational Thinking<br>Foundational Thinking | 根基思维<br>Foundational Thinking |
| Redesign from First Principles<br>Redesign from First Principles | 从第一性原理重新设计<br>Redesign from First Principles |
| Attack the Premise<br>Attack the Premise | 攻击前提<br>Attack the Premise |
| Subtract Before You Add<br>Subtract Before You Add | 先减后加<br>Subtract Before You Add |
| Minimize Reader Load<br>Minimize Reader Load | 最小化读者负担<br>Minimize Reader Load |
| Outcome-Oriented Execution<br>Outcome-Oriented Execution | 以终态为导向的执行<br>Outcome-Oriented Execution |
| Experience First<br>Experience First | 体验优先<br>Experience First |
| Exhaust the Design Space<br>Exhaust the Design Space | 穷尽设计空间<br>Exhaust the Design Space |
| Build the Lever<br>Build the Lever | 造杠杆<br>Build the Lever |
| Model the Domain<br>Model the Domain | 为领域建模<br>Model the Domain |
| Boundary Discipline<br>Boundary Discipline | 边界纪律<br>Boundary Discipline |
| Type System Discipline<br>Type System Discipline | 类型系统纪律<br>Type System Discipline |
| Make Operations Idempotent<br>Make Operations Idempotent | 让操作幂等<br>Make Operations Idempotent |
| Migrate Callers Then Delete Legacy APIs<br>Migrate Callers Then Delete Legacy APIs | 先迁调用者，再删旧 API<br>Migrate Callers Then Delete Legacy APIs |
| Separate Before Serializing Shared State<br>Separate Before Serializing Shared State | 先分离，再串行化共享状态<br>Separate Before Serializing Shared State |
| Prove It Works<br>Prove It Works | 证明它真的能用<br>Prove It Works |
| Fix Root Causes<br>Fix Root Causes | 修根因<br>Fix Root Causes |
| Sequence Work into Verifiable Units<br>Sequence Work into Verifiable Units | 把工作切成可验证单元<br>Sequence Work into Verifiable Units |
| Test Behavior, Not Implementation<br>Test Behavior, Not Implementation | 测行为，不测实现<br>Test Behavior, Not Implementation |
| Explain the Number<br>Explain the Number | 解释这个数字<br>Explain the Number |
| Guard the Context Window<br>Guard the Context Window | 守住上下文窗口<br>Guard the Context Window |
| Never Block on the Human<br>Never Block on the Human | 不阻塞在人身上<br>Never Block on the Human |
| Encode Lessons in Structure<br>Encode Lessons in Structure | 把教训编码进结构<br>Encode Lessons in Structure |

## 容易译错的细节
## Details That Easily Go Wrong

- `You own ...` 是所有权宣言：译成“你负责……”或“你拥有……”，保持断言语气，不要弱化成“建议你……”。
  `You own ...` is an ownership line: render it as a firm claim (“你负责……”, “你拥有……”), never soften it into a suggestion.
- `**Reply:**` 是契约标题：中文行写成 `**回复（Reply）：** ……`，让读者能对回原文的 `**Reply:**`。
  `**Reply:**` is a contract label: write `**回复（Reply）：** ...` in Chinese lines so readers can map it back to `**Reply:**`.
- 原文全小写的英文（README 与部分文档）在译文里按正常中文书写处理，英文原行仍保持全小写。
  The all-lowercase English of the README and some docs becomes ordinary Chinese prose; the English original line stays lowercase.
- 模型 slug、工具名、命令、路径、环境变量、分支名、占位符一律原样保留，不翻译、不改大小写。
  Model slugs, tool names, commands, paths, environment variables, branch names, and placeholders stay exactly as written.
- 不要让中文行“解释得比原文更多”。原文说 A，译文就说 A；需要加注时只能在译文内用最短的括注，不得展开成长段说明。
  Never let the Chinese line explain more than the source. If the source says A, the translation says A; at most add a very short parenthetical gloss, never a long explanation.
- 中文行中引用技能名或原则名时保持原文的粗体、反引号等标记，不要把它们译没。
  Keep bold, backticks, and other markup around skill or principle names in Chinese lines.
- 校验脚本不依赖本机绝对路径：取上游 `cursor/plugins` 的 `pstack/` 快照（提交 `559923e`）后，用 `python tools/validate_bilingual.py --source <pstack 目录>` 或环境变量 `PSTACK_SOURCE` 运行。
  The validator carries no machine-specific paths: check out upstream `cursor/plugins` at `pstack/` (commit `559923e`) and run `python tools/validate_bilingual.py --source <pstack-dir>` or set `PSTACK_SOURCE`.
