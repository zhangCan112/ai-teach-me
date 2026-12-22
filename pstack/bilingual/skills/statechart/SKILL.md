---
name: statechart
description: "Check a TLA+ model with TLC or a Lean 4 proof and draw it as Mermaid. Report shortest bug paths for TLA+, and plain-English lemma graphs, proof trees, gaps, failing steps, native code, and custom axioms for Lean 4. Use for /statechart."
# description（中文）：用 TLC 检查 TLA+ 模型，或用 Lean 4 证明来检查，并把它画成 Mermaid 图。对 TLA+ 报告最短缺陷路径；对 Lean 4 报告平实英文的引理图、证明树、缺口、失败步骤、原生代码和自定义公理。用于 /statechart。
disable-model-invocation: true
---

# 状态图（statechart）
# Statechart

用操作者的语言，画出 TLA+ 系统如何在状态之间迁移，或 Lean 4 证明如何运作。

Draw how a TLA+ system moves between states or how a Lean 4 proof works, in the operator's words.

## 运行
## Run

`scripts/statechart` 使用 Node 22.18 至 22.x、Node 23.6 或更高版本、Bun 1.1.5 或更高版本，或 Deno 2.0 或更高版本来运行 `scripts/statechart.ts`。在原生 Windows 上，使用 Node 22.18 至 22.x，或 Node 23.6 或更高版本，运行 `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts`。第一个位置参数选择 TLA+ 或 Lean 4 模式。两种模式下，`--out DIR` 都必须是新目录或空目录。

`scripts/statechart` runs `scripts/statechart.ts` with Node 22.18 to 22.x, Node 23.6 or later, Bun 1.1.5 or later, or Deno 2.0 or later. On native Windows, run `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts` with Node 22.18 to 22.x, or Node 23.6 or later. The first positional argument picks TLA+ or Lean 4 mode. `--out DIR` must be new or empty in both modes.

### TLA+ 模型
### TLA+ models

在仓库之外的临时文件夹中工作，编写 TLA+ 规约及其配置，然后运行：

Work in a scratch folder outside the repo, write a TLA+ spec and its config, and run:

```sh
<skill dir>/scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]
```

首次运行 TLA+ 时会用 mise 安装 TLC 和 Java，并且需要网络访问。`--tactics` 只适用于 `.lean` 文件，遇到 `.tla` 输入时退出码为 2。

The first TLA+ run installs TLC and Java with mise and needs network access. `--tactics` applies only to `.lean` files and exits 2 on `.tla` inputs.

### Lean 4 证明
### Lean 4 proofs

针对固定为 Lean `v4.34.1` 的 `.lean` 文件运行，或针对没有 `lean-toolchain` 的独立 `.lean` 文件运行：

Run against a `.lean` file pinned to Lean `v4.34.1`, or a standalone `.lean` file with no `lean-toolchain`:

```sh
<skill dir>/scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]
```

- `THEOREM` 接受完整声明名，或 `FILE.lean` 中唯一的点分后缀。不安全声明和非定理定义会以退出码 2 退出。
  `THEOREM` takes a full declaration name or a unique dotted suffix in `FILE.lean`. Unsafe declarations and non-theorem definitions exit 2.
- 把 `--out` 指向仓库之外的临时文件夹，让图表不进入你的 checkout（工作副本）。不传 `--out` 时，输出写到 `FILE.lean` 旁边的 `<short-theorem>-proof`。
  Point `--out` at a scratch folder outside the repo so charts stay out of your checkout. Without `--out`, output goes to `<short-theorem>-proof` beside `FILE.lean`.
- `--view FILE` 把一个平实英文的视图模块应用到 `lemmas.mmd` 和 `proof.mmd`。
  `--view FILE` applies a plain-English view module to `lemmas.mmd` and `proof.mmd`.
- `--tactics` 在 `proof.mmd` 的方框内显示原始 Lean 策略（tactic）行。
  `--tactics` shows raw Lean tactic lines inside `proof.mmd` boxes.
- `--config` 仅适用于 TLA+ 规约，遇到 `.lean` 输入时退出码为 2。
  `--config` applies only to TLA+ specs and exits 2 on `.lean` inputs.
- 工具链查找依次检查 `LEAN_SYSROOT`，从包根目录检查 `PATH` 上的 `lean` 和 `lake`，再检查 `mise` 为 `v4.34.1` 固定的 `http:lean` 安装。每个解析出的二进制文件都必须报告 `v4.34.1`。任何其他固定版本或版本都会以退出码 2 退出。
  Toolchain lookup checks `LEAN_SYSROOT`, then `lean` and `lake` on `PATH` from the package root, then a pinned `mise` `http:lean` install for `v4.34.1`. Every resolved binary must report `v4.34.1`. Any other pin or version exits 2.
- 针对 Lake 包运行时，会就地调用 `lake setup-file`。`lake setup-file` 会写入被 git 忽略的 `.lake/` 文件夹，当包中没有 `lake-manifest.json` 时还可能创建它。请先把 Lake 包复制到临时文件夹，以免 `.lake/` 进入你的 checkout（工作副本）。
  Runs on a Lake package call `lake setup-file` in place. `lake setup-file` writes the gitignored `.lake/` folder and may create `lake-manifest.json` when the package has none. Copy the Lake package into a temporary folder first so `.lake/` stays out of your checkout.

## TLA+ 工作流
## TLA+ workflow

### 编写规约
### Write the spec

- 把操作者认可的每条规则写成 `INVARIANT`。规则可以检查屏幕、结果、存储值或消息。规则需要什么变量就添加什么变量，绝不要为了让规则成立而削弱规则。
  Write each rule the operator agrees to as an `INVARIANT`. A rule can check a screen, a result, a stored value, or a message. Add any variable a rule needs, and never weaken a rule to make it hold.
- 把 `Next` 写成动作的析取，例如 `YouPressPlay \/ YouPressStop`。否则 TLC 会把每个步骤都命名为 `Next`。
  Write `Next` as a disjunction of actions, such as `YouPressPlay \/ YouPressStop`. Otherwise TLC names every step `Next`.
- 没有出边的状态会违反 `NoDeadlock`，即使它是合法的终态。如果 `INVARIANT` 或 `PROPERTY` 已经使用了 `NoDeadlock`，规则名就是 `CHECK_DEADLOCK`。在 `Next` 中添加一个无操作的终态动作，例如 `Done == phase \in {"paid", "failed"} /\ UNCHANGED vars`，并在 `step()` 中给它加标签。
  A state with no step out breaks `NoDeadlock`, even when it is a valid end state. If an `INVARIANT` or `PROPERTY` already uses `NoDeadlock`, the rule name is `CHECK_DEADLOCK`. Add a no-op end-state action to `Next`, such as `Done == phase \in {"paid", "failed"} /\ UNCHANGED vars`, and label it in `step()`.

### 选择 TLA+ 图表
### Pick the TLA+ chart

把操作者的状态标签、箭头标签、阶段、颜色和标题放进 `--view FILE` 模块。它的 `state(vars)` 导出决定图表的形态：

Put the operator's state labels, arrow labels, phases, colors, and title in a `--view FILE` module. Its `state(vars)` export picks the chart shape:

- 返回字符串时画扁平图：`export const state = (v) => (v.paid ? "Paid" : "Paying");`
  A string draws a flat chart: `export const state = (v) => (v.paid ? "Paid" : "Paying");`
- 返回数组时画父状态：`export const state = (v) => v.main.split(".");`
  An array draws parent states: `export const state = (v) => v.main.split(".");`
- 返回对象时，每个键画一个并行区域：`export const state = (v) => ({ Playback: v.playback, Volume: v.volume });`
  An object draws one parallel region per key: `export const state = (v) => ({ Playback: v.playback, Volume: v.volume });`

用操作者看到或关心的内容给状态加标签，例如“Paying”或“Lease held, write pending”，不要用变量名。在 `vars` 中，TLA+ 序列是从 1 开始键控的对象，所以 `v.pc[1]` 对应 `pc[1]`。集合是数组。

Label states with what the operator sees or cares about, such as "Paying" or "Lease held, write pending", without variable names. In `vars`, a TLA+ sequence is an object keyed from 1, so `v.pc[1]` is `pc[1]`. A set is an array.

导出 `step(action, from, to)`，根据 TLC 动作名以及变化前后的 `vars` 给箭头加标签。写操作者看到发生了什么，例如“you press play”或“the connect fails”，不要写代码或 TLA+ 动作名。如果两个动作产生相同的图表迁移，就给它们相同的标签，让它们共用一条箭头。

Export `step(action, from, to)` to label arrows from the TLC action name and the before and after `vars`. Write what the operator sees happen, such as "you press play" or "the connect fails", without code or TLA+ action names. Give two actions the same label when they produce the same chart transition so they share one arrow.

当步骤需要条件时，用操作者的语言把条件加在方括号里，例如 `you press play [while the file loads]`。在区域图中，省略其他区域的条件方括号。命令会自动补上其他区域的条件，例如 `[when Offline]`，而自定义的方括号会覆盖它们。当某个未标注的值决定目标状态时，在标签里写明结果，例如“the roster read fails”。

When a step requires a condition, append it in brackets in the operator's words, such as `you press play [while the file loads]`. In a regions chart, omit brackets for other regions. The command adds other-region conditions automatically, such as `[when Offline]`, and custom brackets overwrite them. When an unlabeled value decides the target state, name the outcome in the label, such as "the roster read fails".

视图还可以导出三个可选属性：

The view can also export three optional properties:

- `group(vars)` 返回阶段名。当一个图表状态对应的模型状态属于不同分组时，该图表状态没有颜色。
  `group(vars)` returns a phase name. A chart state gets no color when its model states belong to different groups.
- `colors` 把每个分组名映射到 `blue`、`orange`、`purple`、`yellow`、`teal`、`tan` 或 `pink`。
  `colors` maps each group name to `blue`, `orange`, `purple`, `yellow`, `teal`, `tan`, or `pink`.
- `title` 设置图表标题。
  `title` sets the chart heading.

让 `state()`、`group()` 和 `step()` 只依赖各自的参数。命令对每个模型状态最多调用一次 `state()` 和 `group()`，对每个步骤最多调用一次 `step()`，并在图表和 `report.md` 中复用这些结果。

Make `state()`, `group()`, and `step()` depend only on their arguments. The command calls `state()` and `group()` at most once per model state, calls `step()` at most once per step, and reuses those answers for both the chart and `report.md`.

图表会省略停留在同一个状态标签内部的步骤。如果操作者必须看到这类步骤，就拆分标签。

The chart omits steps that stay inside one state label. Split a label when the operator must see such a step.

尽量控制在 20 条箭头以内。先粗化 `state()` 标签。合并行为相似的值，去掉操作者不需要的细节，例如返回后不改变任何东西的进行中调用。保留每个缺陷路径状态和每个标记。绝不要把 `breaks` 状态变成 `mayBreak`，也不要合并违反不同规则的状态。如果图表仍然过于繁杂，就对不需要的步骤从 `step()` 返回 `null`，例如全局重置或重复的箭头。隐藏步骤时，遵循四条规则：

Aim for 20 arrows or fewer. First coarsen `state()` labels. Merge values that behave alike, and drop details the operator does not need, such as an in-flight call whose return changes nothing. Keep every bug-path state and every mark. Never turn a `breaks` state into `mayBreak` or merge states that break different rules. If the chart is still too busy, return `null` from `step()` for unneeded steps, such as a universal reset or a duplicate arrow. When you hide steps, follow four rules:

- 确保每个图表状态都能通过箭头从某个起始状态到达。
  Keep every chart state reachable by arrows from a start state.
- 模型中能够迁移的每个图表状态都至少保留一条出边箭头。
  Keep at least one outgoing arrow from every chart state that can step in the model.
- 要么隐藏某条箭头背后的全部步骤，要么一个都不隐藏，以免收窄它的条件。
  Hide all steps behind an arrow, or none of them, so you do not narrow its condition.
- 在交接中列出被隐藏的步骤。
  List the hidden steps in the hand-off.

### 阅读 TLA+ 报告
### Read the TLA+ report

- 当一个图表状态对应的所有模型状态都违反规则时，该状态得到 `breaks`；只有部分模型状态违反时，得到 `mayBreak`。图例按标记列出被违反的规则，多条规则会合并到同一个标记上，所以要在交接中写明哪个状态违反了哪条规则。在区域图中，只要包含某区域状态的每种组合都可能违反某条规则，该区域状态就得到一个标记。当某个组合可能违反某条规则、但其中没有任何状态带标记时，这个组合里的每个状态都会得到一个标记。
  A state gets `breaks` when every model state behind it breaks a rule, and `mayBreak` when only some do. The Legend lists broken rules per mark and merges multiple rules onto one mark, so state in the hand-off which state breaks which rule. In a regions chart, a state gets a mark when every combination of region states that includes it can break a rule. When a combination can break a rule and none of its states has a mark, every state in that combination gets a mark.
- TLC 会继续探索违反规则之后的状态，因此图表会包含缺陷发生后的状态，无界模型则可能永远运行下去。把常量设小，或添加一个 `CONSTRAINT`。
  TLC explores past broken states, so the chart includes post-bug states and an unbounded model can run forever. Keep constants small or add a `CONSTRAINT`.
- 使用 `VIEW` 或 `SYMMETRY` 时，TLC 会把等价状态折叠成一个代表。箭头可能指向这个代表，而不是该步骤实际到达的状态；出现这种情况时，`report.md` 会注明。
  With `VIEW` or `SYMMETRY`, TLC collapses equivalent states into one representative. An arrow can point to that representative instead of the state the step reached, and `report.md` notes when it does.
- TLC 会在超出 `CONSTRAINT` 或 `ACTION_CONSTRAINT` 的状态上检查规则，但不会探索这些状态，也不会检查它们是否死锁。只有当某条最短缺陷路径终止于越过边界的状态时，图表才会画出该状态，`report.md` 会给出这条路径。TLC 还会在 `ACTION_CONSTRAINT` 排除的步骤之后检查规则，即使另一条路径能到达下一个状态。只有当某条最短缺陷路径以被排除的步骤结束时，图表才会画出该步骤。
  TLC checks rules on states past a `CONSTRAINT` or `ACTION_CONSTRAINT`, but does not explore them or check them for deadlock. The chart draws a past-bound state only when a shortest bug path ends there, and `report.md` gives that path. TLC also checks rules after steps excluded by `ACTION_CONSTRAINT`, even when another path reaches the next state. The chart draws an excluded step only when a shortest bug path ends with it.
- 命令按原样配置、用单个 worker 运行 TLC。当某条规则被违反时，它会去掉这条规则并重跑 TLC，直到没有规则被违反。第一次发现有规则被违反后的重跑，会停在 100,000 个不同状态处。如果重跑达到这个上限或因错误而停止，`report.md` 会在“Rules not checked”下列出被跳过的规则，而图表不会为它们加标记。这些规则可能成立，也可能被违反。请从配置中移除被违反的规则，或缩小模型后再检查它们。由于上限模块会改变 TLC 的变量顺序，`PROPERTY` 重跑可能返回不同的反例。
  The command runs TLC with one worker on the config as written. When a rule breaks, it drops that rule and reruns TLC until no rule breaks. Reruns after the first break stop at 100,000 distinct states. If a rerun hits that cap or stops on an error, `report.md` lists skipped rules under "Rules not checked" and the chart leaves them unmarked. Those rules may hold or break. Remove broken rules from the config or shrink the model to check them. Because the cap module changes TLC's variable order, a `PROPERTY` rerun can return a different counterexample.
- `tlc.out` 保存按原样配置运行 TLC 的输出。当图表省略了某条被违反规则的缺陷路径时，`tlc-RULE.out` 保存找到这条路径的那次运行的输出。当 Java 以 `-XX:+UseParallelGC` 运行且 TLC 重复其第一条警告时，`tlc.out` 只记录一次该警告，因为 TLC 会从 `-tool` 输出中省略重复项。
  `tlc.out` holds TLC's output on the config as written. When the chart omits a broken rule's bug path, `tlc-RULE.out` holds the output of the run that found it. When Java runs with `-XX:+UseParallelGC` and TLC repeats its first warning, `tlc.out` records that warning once because TLC omits the duplicate from `-tool` output.

## Lean 4 工作流
## Lean 4 workflow

一次运行只对 `FILE.lean` 做一次展开（elaborate），并最多向 `--out` 写入四个文件：

One run elaborates `FILE.lean` once and writes up to four files into `--out`:

- `lemmas.mmd` 用 `flowchart TD` 画定理依赖图，最多 60 个节点。每个引理节点先显示 docstring 摘要（按词或分句边界截断），位于短名上方；图例注明 `Arrows mean uses`。实线边只跨越编译器辅助项。标有 `via def` 的虚线边跨越用户定义、opaque 或归纳类型。粗边追踪最短的未证明路径。
  `lemmas.mmd` draws the theorem dependency `flowchart TD`, capped at 60 nodes. Each lemma leads with its docstring summary, clipped on word or clause boundaries, above its short name, and the legend notes `Arrows mean uses`. Solid edges cross compiler auxiliaries only. Dotted `via def` edges cross user definitions, opaques, or inductives. Thick edges trace shortest unproven paths.
- 当定理含有策略步骤时，`proof.mmd` 用 `flowchart TD` 画证明树，最多 40 个块。方框省略类型和绑定器前缀，并去掉嵌套拆分中重复的父前缀（如 `mp.`）。方框会把标准 Lean case 标签 `mp`、`mpr`、`inl`、`inr`、`zero`、`succ`、`nil`、`cons`、`true` 和 `false` 翻译成平实英文。不用 `--tactics` 时，方框省略原始策略脚本，只显示断言、新的局部假设、调用的引理和结果：`Proven`、`Unproven gap (sorry)`、`Failing step`、`Open goal` 或 `Depends on unproven gap`。
  `proof.mmd` draws the proof tree `flowchart TD` when the theorem has tactic steps, capped at 40 blocks. Boxes omit type and binder preambles and strip repeated parent prefixes like `mp.` from nested splits. They translate the standard Lean case tags `mp`, `mpr`, `inl`, `inr`, `zero`, `succ`, `nil`, `cons`, `true`, and `false` into plain English. Without `--tactics`, boxes omit raw tactic scripts and show claims, new local assumptions, invoked lemmas, and outcomes: `Proven`, `Unproven gap (sorry)`, `Failing step`, `Open goal`, or `Depends on unproven gap`.
- `report.md` 列出审计判定、最短未证明路径、完整公理列表、未截断的假设、目标、每个块的策略脚本、引理陈述，以及限定于目标定理的 Lean 诊断信息。
  `report.md` lists the audit verdict, shortest unproven paths, full axiom list, untruncated hypotheses, goals, and tactic scripts per block, lemma statements, and Lean diagnostics scoped to the target theorem.
- `facts.json` 保存来自 `scripts/lean/Extract.lean` 的 `format: 1` JSON。
  `facts.json` stores `format: 1` JSON from `scripts/lean/Extract.lean`.

### 编写 Lean 4 视图
### Write a Lean 4 view

把平实英文的标题、断言摘要、分组名和分支描述放进 `--view FILE` 模块：

Put plain-English titles, claim summaries, group names, and branch descriptions in a `--view FILE` module:

- `title` 是字符串，或 `{ lemmas?: string, proof?: string }`。
  `title` is a string or `{ lemmas?: string, proof?: string }`.
- `lemma(info)` 返回平实英文字符串、`{ label, group?, hide? }`、用于隐藏无问题支撑引理的 `null`，或 `undefined`。
  `lemma(info)` returns a plain-English string, `{ label, group?, hide? }`, `null` to hide a clean supporting lemma, or `undefined`.
- `group(info)` 返回用于替换原始模块名的平实英文子图标题、`null` 或 `undefined`。
  `group(info)` returns a plain-English subgraph title to replace raw module names, `null`, or `undefined`.
- `branch(info)` 为证明树节点返回平实英文字符串或 `{ label, detail? }`。`info` 携带稳定的 `id` 值（如 `"root"` 和 `"root.0"`），以及 `goal`、`newHyps`、`tactics`、`lemmas`、`status`、`caseTag`、`rawCaseTag`、`depth`、`isRoot`、`isLeaf` 和 `times`。当 `times > 1` 折叠了目标不同的分支时，`info.goal` 为 `""`，`info.newHyps` 为空。
  `branch(info)` returns a plain-English string or `{ label, detail? }` for a proof-tree node. `info` carries stable `id` values like `"root"` and `"root.0"`, plus `goal`, `newHyps`, `tactics`, `lemmas`, `status`, `caseTag`, `rawCaseTag`, `depth`, `isRoot`, `isLeaf`, and `times`. When `times > 1` folds branches with different goals, `info.goal` is `""` and `info.newHyps` is empty.
- `caseLabel(tag, info)` 为拆分出的分支返回平实英文的边标签，或 `undefined`。
  `caseLabel(tag, info)` returns a plain-English edge label for a split branch, or `undefined`.

编译器强制执行三条健全性规则：

The compiler enforces three soundness rules:

- 视图绝不能隐藏目标定理、任何带 `sorry` 或失败步骤的节点、任何自定义公理、任何原生计算节点，或任何依赖未证明缺口或公理的引理。如果视图试图隐藏其中任何一个，命令会以退出码 2 退出。
  A view can never hide the target theorem, any node with `sorry` or a failing step, any custom axiom, any native computation node, or any lemma that depends on an unproven gap or axiom. If a view tries to hide one, the command exits 2.
- 视图绝不能改变信任类别，也不能把未证明的分支变成绿色。状态类别、红色或琥珀色形状、粗边和信任徽章始终来自 Lean 事实。
  A view can never change trust classes or turn an unproven branch green. Status classes, red or amber shapes, thick edges, and trust badges always come from Lean facts.
- 当视图隐藏一个无问题的支撑引理时，编译器会跨过它桥接传递依赖边，保留所有公理，使 `checkAxioms` 仍与 `Lean.collectAxioms` 一致，并把隐藏数量记录在图表图例和 `report.md` 中。
  When a view hides a clean supporting lemma, the compiler bridges transitive dependency edges across it, preserves all axioms so `checkAxioms` still agrees with `Lean.collectAxioms`, and records the hidden count in the chart legend and `report.md`.

### 退出码与信任边界
### Exit codes and trust boundary

- 退出码 `0` 表示证明已闭合，且最多只用到 `propext`、`Classical.choice` 和 `Quot.sound`。
  Exit `0` means a closed proof that uses at most `propext`, `Classical.choice`, and `Quot.sound`.
- 退出码 `1` 表示有审计发现：`sorry`、目标定理中的失败步骤、未关闭的目标、未经检查的原生代码（如 `native_decide` 或 `Lean.ofReduceBool`），或自定义公理。
  Exit `1` means an audit finding: `sorry`, a failing step in the target theorem, an open goal, unchecked native code such as `native_decide` or `Lean.ofReduceBool`, or a custom axiom.
- 退出码 `2` 表示参数无效、`--view` 导出有误或违反健全性、不受支持的 Lean 版本固定、带 `module` 头的文件、定理缺失或有歧义，或 `checkAxioms`、`checkTree` 不变量失败。
  Exit `2` means invalid arguments, a bad `--view` export or soundness violation, an unsupported Lean pin, a `module`-header file, a missing or ambiguous theorem, or a `checkAxioms` or `checkTree` invariant failure.
- 退出码 `130` 或 `143` 表示 `SIGINT` 或 `SIGTERM` 终止了运行、杀死了 worker 进程组，且没有写入任何内容。
  Exit `130` or `143` means `SIGINT` or `SIGTERM` stopped the run, killed the worker process group, and wrote nothing.

策略提取会展开（elaborate）包代码，因此 Lean 图表用于解释证明，不能替代独立构建或公理验证闸门。

Tactic extraction elaborates package code, so Lean charts explain proofs and do not replace a standalone build or axiom verification gate.

## 展示图表
## Show the chart

对 TLA+ 展示 `chart.mmd`；对 Lean 4 先展示 `lemmas.mmd`，把 `proof.mmd` 作为可选的下钻内容。都以 `mermaid` 代码块展示。

Show `chart.mmd` for TLA+, or `lemmas.mmd` first with `proof.mmd` as an optional drill-down for Lean 4, as `mermaid` code blocks.

对 TLA+，图表预算为 500 个状态，按原样配置由 TLC 统计。超过 500 个状态时，命令只画缺陷路径；如果没有规则被违反，就不写 `chart.mmd`。它仍会检查每条规则，`report.md` 给出状态数和每条缺陷路径。要画出完整图，请缩小模型。

For TLA+, the chart budget is 500 states counted by TLC on the config as written. Above 500 states, the command draws only bug paths and writes no `chart.mmd` when no rule breaks. It still checks each rule, and `report.md` gives the state count and each bug path. Shrink the model to draw the whole graph.

当操作者要求图片，或图表太大难以按文本阅读时，按 `references/render.md` 用 Pele 渲染图表。除非操作者要求，否则不要使用其他渲染器。

Render charts with Pele per `references/render.md` when the operator asks for an image or a chart is too large to read as text. Do not use another renderer unless the operator asks for it.

## 交接
## Hand off

把每张图表、其 Mermaid 文本，以及把文件重新生成到新 `--out` 文件夹的命令交给操作者。

Give the operator each chart, its Mermaid text, and the command to regenerate the files into a new `--out` folder.

- 对 TLA+，每个缺陷加一行，写明规则、操作者对该规则的表述，以及 `report.md` 中带编号的路径。说明模型省略了什么，以及 `--view` 隐藏了哪些步骤。
  For TLA+, add one line per bug with the rule, the operator's sentence for that rule, and the numbered path from `report.md`. State what the model leaves out and any steps hidden by `--view`.
- 对 Lean 4，先给出平实英文的引理图 `lemmas.mmd`，并把 `proof.mmd` 作为可选的下钻内容附上。列出 `report.md` 中的每条未证明路径和退出判定，并注明 `--view` 隐藏了哪些支撑引理。
  For Lean 4, lead with the plain-English lemma chart `lemmas.mmd` and include `proof.mmd` as an optional drill-down. List each unproven path and the exit verdict from `report.md`, and note any supporting lemmas hidden by `--view`.

当 TLA+ 模型描述的是代码时，把每条缺陷路径对照真实代码重放为测试或实时复现（repro），每个动作对应一步。如果缺陷没有出现，就把模型视为有误，直到你证明并非如此。

When a TLA+ model describes code, replay each bug path against the real code as a test or live repro, one step per action. If a bug does not occur, treat the model as wrong until you prove otherwise.
