---
name: create-formal-verification-skill
description: "Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the least, in any language, with whichever verification tool fits. Use for /create-formal-verification-skill, \"model-check this race\", \"prove this invariant\", or when concurrency, retries, state machines, parsers, or unsafe code need more than tests."
# description（中文）：生成一个项目本地的技能，在缺陷代价最高、测试覆盖最少的地方对代码做形式化验证——不限语言，选用最合适的验证工具。用于 /create-formal-verification-skill、“对这条竞态做模型检测”、“证明这条不变量”，或当并发、重试、状态机、解析器或不安全代码需要测试之外的手段时。
disable-model-invocation: true
---

# 创建形式化验证技能
# Create a formal verification skill

测试检查的是有人想到要写的那些用例。形式化验证检查的是一个明确范围内的所有情况：模型里步骤的所有顺序、限定范围内的所有输入，或所有输入。本技能找出仓库里这件事最重要的部分，验证它的一个性质，并留下一个项目本地技能，让下一个 agent 能用该性质检查改动。写这份技能时，读者是一个在改动中途、毫无准备、从未见过你工作的 agent。用户必须能够信任结果并据此行动，而无需学习验证语言。

A test checks the cases that someone thought to write. Formal verification checks every case in a stated scope: every order of steps in a model, every input up to a bound, or every input. This skill finds the part of the repo where that matters most, verifies one property of it, and leaves a project-local skill that lets the next agent check a change against that property. Write that skill for an agent who reads it cold, mid-change, and has never seen your work. The user must be able to trust the result and act on it without learning the verification language.

## 从代码中选目标
## Choose the target from the code

从代码库里找答案，只向用户询问你观察不到的事。如果用户点名了某个领域或某个缺陷，就从那里开始。

Answer from the codebase, and ask the user only what you cannot observe. If the user named an area or a bug, start there.

好的目标是代码做出的一个承诺：违反它会伤害用户，而测试很少触及会打破它的情形。选仓库里最强的这类目标，而不是最好验证的那个。

A good target is a promise the code makes, where a break harms users and tests rarely reach the case that breaks it. Choose the strongest such target in the repo, not the one that is easiest to verify.

## 让问题选择工具
## Let the question choose the tool

选能以最低成本回答问题的工具：模型检测器、证明助手、基于 SMT 的验证器，或其他工具。问“事件是否可能以糟糕的顺序发生”，通常适合在设计的小模型上用模型检测器，而且无论什么语言，TLA+ 都是这类问题的默认选择。问“代码本身是否对每个输入都表现正确”，比如内存安全、溢出或数据结构不变量，通常适合直接在代码上运行的验证器。如果没有验证器能跑在这门语言上，就明说，并用生成的输入测试真实代码，而不是函数的手工模型。必须在任意规模下都成立、有界检查不够的性质，可能需要证明。优先选仓库开发者能安装并运行的工具，并告诉用户你为什么选它。

Pick the tool that answers the question at the lowest cost: a model checker, a proof assistant, an SMT-backed verifier, or another tool. Whether events can happen in a bad order usually suits a model checker over a small model of the design, and TLA+ is the default for that in any language. Whether the code itself behaves for every input, as with memory safety, overflow, or a data-structure invariant, usually suits a verifier that runs on the code. If no verifier runs on this language, say so, and test the real code with generated inputs, not a hand model of the function. A property that must hold at every size, where a bound is not enough, can need a proof. Prefer a tool that the repo's developers can install and run, and tell the user why you chose it.

## 怎样才算好
## What makes it good

- **忠实于代码。** 模型或证明的每一部分都指向评审者能打开查看的代码。验证视为一个不可分割步骤的，在代码里就是一个不可分割的步骤。命名取自本仓库。
  **True to the code.** Every part of the model or proof points to code that a reviewer can open. What the verification treats as one indivisible step is one indivisible step in the code. Names come from this repo.
- **能够失败。** 你从未见它失败过的检查证明不了任何东西。让每个性质都在它所守护代码的一个损坏变体上失败给你看，比如删掉一项检查或调换步骤顺序。
  **Able to fail.** A check that you have never seen fail proves nothing. Show each property failing on a broken variant of the code it guards, such as a removed check or a reordered step.
- **发现就只是发现。** 当前代码打破性质时，用代码的语言给出反例并报告它。不要为了让检查通过而弱化性质或模型，用户没有要求就不要改动产品代码。
  **Findings stay findings.** When the current code breaks the property, report it with the counterexample in the code's terms. Do not weaken the property or the model until it passes, and do not change product code unless the user asks.
- **对范围诚实。** 说明验证了什么、在哪些边界和假设之下、以及遗漏了什么。一次通过覆盖的是模型或边界，不是整个系统。
  **Honest about scope.** Say what is verified, under which bounds and assumptions, and what is left out. A pass covers the model or the bound, not the whole system.
- **不懂工具也能读懂。** 用各一句平实的话说明性质和危害。用代码的语言把反例讲成一串简短的步骤。
  **Readable without the tool.** State the property and the harm in one plain sentence each. Tell a counterexample as a short sequence of steps in the code's words.
- **重跑成本低。** 一条命令、可复现的工具版本，运行要短到下一个 agent 愿意在每次相关改动上使用它。
  **Cheap to rerun.** One command, a reproducible tool version, and a run short enough that the next agent will use it on every relevant change.
- **与代码保持同步。** 记录每项检查覆盖哪些文件和函数，以及你最近一次确认验证描述了这些代码时的 commit。被覆盖的代码在那次 commit 之后发生变化时，下一个 agent 能看出这项验证需要再看一眼。
  **Kept in step with the code.** Record which files and functions each check covers, and the commit at which you last confirmed that the verification describes them. When the covered code changes after that commit, the next agent can see that the verification needs another look.

## 生成验证技能
## Generate the verify skill

写一个项目本地技能，frontmatter 写明它针对的领域以及何时使用。没有 frontmatter，技能永远不会注册。只看这份技能，下一个 agent 就必须能判断一次改动是否触及被验证的代码、运行检查、区分真实缺陷和建模错误，并在改动的意图本就如此时更新验证。把覆盖记录和同步 commit 放进技能里，并告诉下一个 agent，只有在确认验证描述了新 commit 的代码之后，才能把同步 commit 前移。使用本仓库真实的命令、路径和名词，不留下任何占位符。

Write a project-local skill with frontmatter that names the area and says when to use it. Without frontmatter, the skill never registers. From the skill alone, the next agent must be able to tell whether a change touches the verified code, run the check, tell a real bug from a modeling error, and update the verification when a change is intended. Put the coverage record and the sync commit in the skill, and tell the next agent to move the sync commit forward only after it confirms that the verification describes the code at the new commit. Use this repo's real commands, paths, and nouns, and leave no placeholders.

如果检查是一个 TLA+ 模型，就告诉下一个 agent 用 pstack 的 [`/statechart`](../statechart/SKILL.md) 技能来读每一个结果。它会把检查器发现的每次不变量违反，用平实的语言呈现为最短路径。检查通过时，`/statechart` 会画出一张图，展示系统如何在状态之间迁移。只按名字引用 `/statechart`。它的命令、选项和文件路径会随版本和机器而变化，所以一个也不要复制进生成的技能或其脚本里。

If the check is a TLA+ model, tell the next agent to read every result with the pstack [`/statechart`](../statechart/SKILL.md) skill. It shows each invariant violation the checker finds as its shortest path in plain words. When the check passes, `/statechart` draws a chart of how the system moves between states. Refer to `/statechart` by name. Its commands, options, and file paths change between releases and machines, so copy none of them into the generated skill or its scripts.

## 交付前先证明它
## Prove it before you hand off

像下一个 agent 那样，按生成的技能在真实代码上做一个打破该性质的临时改动，完整走一遍。它必须抓住这个破坏。然后撤掉临时改动，确认检查回到起点时的状态：通过，或只在你将要报告的发现上失败。从未运行过的验证技能只是草稿。如果技能漏掉了这个破坏，或有步骤跑不起来，修技能或修验证，而不是修那个临时改动。

Follow the generated skill once, as the next agent would, on a scratch change that breaks the property in the real code. It must catch the break. Then drop the scratch change and confirm that the check is back where it started: passing, or failing only on the findings you will report. A verify skill that was never run is a draft. If the skill misses the break or a step does not run, fix the skill or the verification, not the scratch change.

## 移交
## Hand off

告诉用户你验证了什么、用了哪个工具及原因、边界是什么、检查用平实的话发现了什么、如何运行，以及它不覆盖什么。只有发现了邻近的第二个目标时才建议它。向用户指明 `/maintain-formal-verification-skill`，用于在没有重新检查验证的改动之后，把验证重新对齐。

Tell the user what you verified, which tool you used and why, the bounds, what the check found in plain words, how to run it, and what it does not cover. Suggest a second target only if you found a close one. Point the user at `/maintain-formal-verification-skill` for bringing the verification back in line after changes that did not recheck it.
