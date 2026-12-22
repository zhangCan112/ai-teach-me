---
name: no-prose
description: "Audit unstructured agent-facing prose, replace enforceable rules with code, types, lints, and tests, and prune remaining text by blinded ablation. Use for /no-prose."
# description（中文）：审查面向 agent 的非结构化散文，把可强制执行的规则替换为代码、类型、lint 和测试，并通过盲测消融删减剩余文字。用于 /no-prose。
disable-model-invocation: true
---

# 不要散文
# No prose

审查范围内面向 agent 的非结构化文本，把可强制执行的规则替换为可执行代码、类型、lint 或测试，只保留在盲测消融中证明了自己价值的散文。

Audit unstructured agent-facing text in scope, replace enforceable rules with executable code, types, lints, or tests, and keep only prose that proves its value under blinded ablation.

范围默认为仓库根目录，或调用者指定的目录与文件。

Scope defaults to the repository root, or to the directories and files the caller names.

## 1. 清点并分类
## 1. Inventory and classify

列出范围内每个面向 agent 的非结构化文件，包括 `AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**`，以及架构或规格文档。多文件审查时，记录编辑前后每个文件的字节数和总字节数。对每一条具体论断（而不只是整个文件）分类：属于复述代码或类型、可机械强制执行，还是不可化约的判断取舍。

List every unstructured agent-facing file in scope, including `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, `.cursor/skills/**`, and architecture or spec docs. For multi-file audits, record each file's byte size and total bytes before and after edits. Classify each individual claim, not just whole files, into restates code or types, mechanically enforceable, or irreducible judgment call.

## 2. 先强制执行，再删除死文字
## 2. Enforce first and delete dead prose

在消融任何散文之前，先应用 **principle-encode-lessons-in-structure** 技能。

Apply the **principle-encode-lessons-in-structure** skill before ablating any prose.

1. 删除那些只是复述代码、类型、包脚本，或现有 linter 或编译器检查已经强制执行的规则的论断。
   Delete claims that restate code, types, package scripts, or rules an existing linter or compiler check already enforces.
2. 把范围内其余可机械强制执行的论断转成类型、带类型的 API、报错信息点名替代做法的 lint，或测试。验证每项新检查都会在一个真实违规上失败，然后彻底删除被替代的散文。绝不要在检查旁边留下重复的散文。
   Convert remaining mechanically enforceable claims in scope into types, typed APIs, lints whose error messages name the replacement, or tests. Verify each new check fails on a real violation, then delete the replaced prose completely. Never leave duplicate prose beside the check.
3. 绝不要依据针对你未检查、未编辑代码的臆测草图，删除运维、运行时或安全规则。在真正起强制作用的代码出现并通过验证之前，保留运维、风险和政策护栏。
   Never delete an operational, runtime, or security rule based on a speculative sketch for code you did not inspect or edit. Keep operational, risk, and policy guardrails until real enforcing code exists and passes verification.
4. 把 `AGENTS.md` 和 `CLAUDE.md` 这类始终生效的根文件缩减到只留检查抓不住的简洁幸存内容。把任务相关的判断取舍留在按需加载的技能或按路径生效的规则中，而不是搬进始终生效的根文件。
   Shrink always-on root files such as `AGENTS.md` and `CLAUDE.md` to concise survivors that checks cannot catch. Keep task-specific judgment calls in on-demand skills or path-scoped rules instead of moving them into always-on root files.

如果第 2 步之后没有任何散文幸存，或者你审查的是单个短文件、唯一幸存的是简洁且无法编码的运维或政策护栏，就到此为止，简明回复，不要额外的消融章节或字节数仪式。当调用者只要求审查、而删减涉及多篇文档中的多个文件时，结尾只需简短指向第 3 步，说明对幸存散文的下一步，不要在回复里塞一份没跑过的计划。

If zero prose survives Step 2, or if you are reviewing a single short file whose only survivors are concise unencodable operational or policy guardrails, stop here and reply concisely without adding an ablation section or byte-count ceremony. When the caller only asked for an audit and pruned files across multiple docs, close with a brief next-step pointer to Step 3 for the surviving prose instead of padding the reply with an unrun plan.

## 3. 对幸存散文运行盲测消融评测
## 3. Run a blinded ablation eval on surviving prose

只要还有幸存散文需要证明其价值，就遵循 **poteto-mode** 技能的 [评测剧本](../poteto-mode/playbooks/eval.md) 来做好盲测与评分的卫生规范。

Follow the [Eval playbook](../poteto-mode/playbooks/eval.md) of the **poteto-mode** skill for blinding and grading hygiene whenever surviving prose remains to justify.

1. 从仓库中挑 1 到 2 个有代表性的真实任务，每个都有客观的评分标准（rubric）和自动化压力测试或探针测试。
   Pick 1 or 2 representative real tasks from the repository, each with an objective rubric and automated stress or probe tests.
2. 在运行任何实验臂（arm）之前预登记删减规则。例如：除非较大文本组的中位数比小组高出至少 2 分且没有探针回退，否则删掉较大文本组。
   Pre-register the prune rule before running any arm. For example, drop the larger text set unless its median beats the smaller set by at least 2 points with no probe regressions.
3. 在仅所测文本不同的干净提交上，每个条件运行 3 次全新隔离的重复：
   Run 3 fresh isolated replicates per condition on clean commits that differ only in the text under test:
   - 条件 A 使用完整的当前指令和技能。
     Condition A has the full current instructions and skills.
   - 条件 B 只使用领域指令。
     Condition B has domain-only instructions.
   - 条件 C 只使用最小根指令，零技能、零额外文档。
     Condition C has minimal root instructions only, with zero skills and zero extra docs.
4. 审查每次运行的原始转录本，核对实际打开的文件和泄漏。区分 agent 真正打开的文件和只是躺在系统提示里的文件，并标记任何跨条件读取 git 历史、兄弟分支或其他运行的行为。
   Audit every run's raw transcript for actual file opens and leaks. Distinguish files the agent actually opened from files merely sitting in the system prompt, and flag any cross-condition read of git history, sibling branches, or other runs.
5. 只对盲化后的 diff 和构建产物评分。评分前剥离分支名、提交 SHA 和 agent 备注。用自动化探针测试加上来自另一供应商的独立裁判模型打分，成对比较时平衡顺序。
   Grade blinded diffs and built artifacts only. Strip branch names, commit SHAs, and agent notes before grading. Score with automated probe tests plus a separate judge model from another vendor, counterbalancing order for pairwise comparisons.

## 4. 汇报、按规则删减，并把失败编码
## 4. Report, prune by the rule, and encode failures

1. 报告条件 A、B、C 的记分卡，包含中位数、重复间离散度、探针通过率，以及前后字节数。
   Report the scorecard across Conditions A, B, and C with medians, replicate spreads, probe pass rates, and byte sizes before and after.
2. 列出所有从未被打开过的文档和技能、转录本或产物中发现的每个泄漏或盲化缺陷，以及每个额外文本带来帮助或损害的案例。
   List every doc and skill that was never opened, every leak or blinding defect found in transcripts or artifacts, and every case where extra text helped or hurt.
3. 删除每个未通过预登记删减规则的文档、规则或技能。绝不要为保留未达标的散文找理由。
   Delete every doc, rule, or skill that fails the pre-registered prune rule. Never rationalize keeping prose that missed the bar.
4. 把在多次重复中反复出现的每种失败模式转成测试、类型或 lint，而不是添加新的散文。
   Convert every recurring failure mode seen across replicates into a test, type, or lint instead of adding new prose.
