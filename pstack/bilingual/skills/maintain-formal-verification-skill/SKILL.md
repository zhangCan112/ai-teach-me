---
name: maintain-formal-verification-skill
description: "Bring a project's formal verification back in line with the code after the code changes: find the commits that touched verified code, update the model, harness, or properties to describe the code as it is now, rerun, and say whether each failure is drift in the verification or a bug in the code. Use for /maintain-formal-verification-skill, \"is the model still true to the code\", or after merges and refactors that touched verified code without rechecking it."
# description（中文）：代码改动之后，让项目的形式化验证重新与代码对齐：找出触及被验证代码的 commit，更新模型、harness 或性质以描述当前的代码，重新运行，并说明每个失败是验证的漂移还是代码的缺陷。用于 /maintain-formal-verification-skill、“模型是否仍与代码一致”，或在触及被验证代码却未重新检查的合并与重构之后。
disable-model-invocation: true
---

# 维护形式化验证技能
# Maintain a formal verification skill

形式化检查证明的是它所描述之物的一个性质。代码变了而验证没变时，检查可以继续通过，同时描述的却是不复存在的代码。这种“通过”才是最危险的情况，因为它看起来像一份证明。本技能是维护循环，服务于 `/create-formal-verification-skill` 生成的验证技能，或任何针对具名代码运行模型检测器、证明器或代码级验证器的项目本地技能。项目本地技能处理 agent 在使用它时所做的改动。本技能处理绕过了它的改动：合并、未使用该技能所做的编辑，以及跨多个 commit 累积起来的漂移。

A formal check proves a property of what it describes. When the code changes and the verification does not, the check can keep passing while it describes code that no longer exists. That pass is the dangerous case, because it looks like a proof. This skill is the upkeep loop for a verify skill that `/create-formal-verification-skill` generated, or for any project-local skill that runs a model checker, prover, or code-level verifier against named code. The project-local skill handles a change that an agent makes while it uses that skill. This skill handles the changes that skipped it: merges, edits made without the skill, and drift that builds up across many commits.

## 结果
## Outcomes

给每项检查定一个结果，并说明是哪一个：

Give each check one outcome, and say which:

- **in sync**：自上次同步以来没有任何改动改变检查所描述的内容，并且检查通过。
  **in sync**: no change since the last sync alters what the check describes, and the check passes.
- **updated**：代码变了，验证现在描述新代码，并且检查通过。
  **updated**: the code changed, the verification now describes the new code, and the check passes.
- **bug**：验证描述的是当前代码，而代码打破了性质。这是关于代码的发现，不是漂移。
  **bug**: the verification describes the current code, and the code breaks the property. This is a finding about the code. It is not drift.
- **blocked**：检查无法重新对齐，或无法运行。明确指出原因。
  **blocked**: the check could not be brought back in line or could not run. Say exactly why.

一项检查可以同时是 updated 和 bug：更新让验证重新描述了代码，然后性质在它上面失败。

A check can be both updated and bug: the update makes the verification describe the code again, and then the property fails on it.

## 编辑范围
## Edit scope

只编辑验证本身：模型、harness、性质文件以及验证技能自身。运行期间绝不编辑产品代码，除非用户要求你这么做。性质在当前代码上失败时，不要为了让检查通过而弱化性质或模型。报告失败。

Edit only the verification: models, harnesses, property files, and the verify skill itself. Never edit product code during a run, unless the user asks you to. When a property fails on the current code, do not weaken the property or the model to make it pass. Report the failure.

## 一轮巡检
## Pass

1. **找出各项检查。** 验证技能没有固定的名字，所以按它做什么来找：一个针对具名代码运行模型检测器、证明器或其他验证器的项目技能。读你找到的每一个，或用户点名的那一个。对每项检查，收集：性质、它覆盖的代码、边界与假设、运行它的命令，以及最近一次确认它描述这些代码时的 commit。如果不存在验证技能，停下来指向 `/create-formal-verification-skill`。如果技能没有记录同步 commit，就用最后一次改动验证文件的 commit，并说明你是这么做的。
   **Find the checks.** A verify skill has no fixed name, so find it by what it does: a project skill that runs a model checker, a prover, or another verifier against named code. Read each one you find, or the one the user named. For each check, collect the property, the code it covers, the bounds and assumptions, the command that runs it, and the commit where it was last confirmed to describe the code. If no verify skill exists, stop and point at `/create-formal-verification-skill`. If the skill does not record a sync commit, use the last commit that changed the verification files, and say that you did.

2. **按原样运行。** 在改动任何东西之前，先把每项检查各跑一次并记录结果。这里的通过并不说明代码正确，只说明旧的描述仍然成立。这里的失败可能是漂移，也可能是缺陷。到第 5 步之前不要下结论。
   **Run it as it is.** Run each check once before you change anything, and record the result. A pass here does not tell you that the code is correct. It tells you that the old description still holds. A failure here can be drift or a bug. Do not decide which until step 5.

3. **读完被覆盖代码的每一处改动。** 对从同步 commit 到当前 commit 之间的被覆盖文件做 diff，并阅读每条 commit message。还要留意移动过的代码：被覆盖的函数即使改了名、被拆分或移到另一个文件，仍然是被覆盖的代码。也要留意触及某项检查所守护状态的新代码，比如写入相同字段的新函数。对每处改动，判定它属于以下哪一种：
   **Read every change to covered code.** Diff the covered files from the sync commit to the current commit, and read each commit message. Also look for code that moved: a covered function that is renamed, split, or moved to another file is still covered code. Also look for new code that touches the state that a check guards, such as a new function that writes the same fields. For each change, decide which of these it is:
   - **无影响。** 改动没有改变验证所描述的任何东西，比如格式、注释，或验证不覆盖的代码路径。对照模型或 harness 来判断，而不是对照 commit message。
     **No effect.** The change does not alter anything the verification describes, such as formatting, comments, or code paths that the verification does not cover. Check this against the model or harness, not against the commit message.
   - **验证不再描述这段代码。** 原本一个不可分割的动作现在变成了两个、增删了一个分支、一项检查被移动、一条新路径到达了受守护的状态，或某个值的范围变了。模型或 harness 必须改。
     **The verification no longer describes the code.** A step that was one indivisible action is now two, a branch was added or removed, a check moved, a new path reaches the guarded state, or a value now has a different range. The model or harness must change.
   - **承诺被有意改变了。** 改动改变了代码的承诺，且改动中的证据表明这是有意的：文档注释、测试、changelog 或 commit message。性质必须改，而且你必须引用该证据。
     **The promise changed on purpose.** The change alters what the code promises, and evidence in the change says that this is intended: the doc comment, the tests, the changelog, or the commit message. The property must change, and you must cite that evidence.
   - **承诺可能被打破了。** 代码变了，且没有任何证据表明承诺变了。把随后出现的失败当作缺陷候选。
     **The promise may be broken.** The code changed, and no evidence says that the promise changed. Treat a failure that follows as a bug candidate.

4. **依据代码更新，而不是依据结果。** 改模型或 harness，让每个变化的部分重新指向评审者能打开查看的代码，并把代码里一个不可分割的步骤保持为验证里的一个步骤。在重跑之前就依据代码写好更新，不要按照怎样才能让检查通过来塑形它。只有对有意改变的承诺才修改性质。写下旧措辞、新措辞和证据。除非改动使边界不再正确，否则保留边界。如果必须缩小某个边界，在报告里说明。
   **Update from the code, not from the result.** Change the model or harness so that each changed part again points to code that a reviewer can open, and keep one indivisible step in the code as one step in the verification. Write the update from the code before you rerun, and do not shape it by what makes the check pass. Change a property only for a promise that changed on purpose. Write down the old wording, the new wording, and the evidence. Keep the bounds unless the change makes them wrong. If you must reduce a bound, say so in the report.

5. **重跑并判定每个结果。**
   **Rerun and judge each result.**
   - **通过：** 现在检查可能在一个已经失去失败能力的描述上通过。按性质所防范的方式破坏新代码，比如删掉一项新检查或调换一个新步骤的顺序，确认检查能抓住它。然后撤掉破坏。
     **Pass:** the check can now pass on a description that has lost the ability to fail. Break the new code the way the property guards against, such as removing a new check or reordering a new step, and confirm that the check catches it. Then drop the break.
   - **失败：** 拿反例在真实代码上逐步重放。如果某一步在代码里不可能发生，那是验证错了。修好验证，并说明错在哪里。如果每一步都可能发生，那就是一个缺陷。指出引入它的 commit，用代码自己的语言把反例讲成一串步骤，并用一句话说明危害。如果一个针对真实代码的低成本测试或复现能展示这个缺陷，把它作为证据加入报告。不要把它提交进产品代码。
     **Fail:** replay the counterexample against the real code, step by step. If a step cannot happen in the code, the verification is wrong. Fix the verification, and say what was wrong. If every step can happen, it is a bug. Name the commit that introduced it, tell the counterexample as a sequence of steps in the code's own words, and state the harm in one sentence. If a cheap test or reproduction against the real code shows the bug, add it to the report as evidence. Do not commit it to the product code.

6. **更新验证技能。** 更新每项检查覆盖的代码、命令、边界、假设和同步 commit。把同步 commit 设为刚刚检查的 commit。不要为 blocked 的检查前移同步 commit，并在报告里说明。然后像下一个 agent 那样完整走一遍验证技能，确认它的步骤仍然能跑。
   **Update the verify skill.** Update the code that each check covers, the commands, the bounds, the assumptions, and the sync commit. Set the sync commit to the commit that you checked. Do not move the sync commit for a blocked check, and say so in the report. Then follow the verify skill once as the next agent would, so that you know its steps still run.

## 报告
## Report

对每项检查，告诉用户：

Tell the user, for each check:

- 结果，以及你读过的 commit；
  the outcome, and the commits that you read;
- 验证里改了什么、为什么，每处改动给一条简短理由：代码形状变了，或承诺被有意改变了（附证据）；
  what changed in the verification and why, with a short reason for each change: the code changed shape, or the promise changed on purpose (with the evidence);
- 重跑结果，以及你用来证明更新后的检查仍然能失败的那个破坏；
  the rerun result, and the break that you used to show the updated check can still fail;
- 每个缺陷，用平实的话说明：用代码自己的语言把反例讲成步骤、危害，以及引入它的 commit；
  each bug, in plain words: the counterexample as steps in the code's words, the harm, and the commit that introduced it;
- 验证仍然不覆盖什么，包括它本应覆盖却没有覆盖的新代码。
  what the verification still does not cover, including new code that it should cover and does not.

直接说明哪些失败是验证的漂移，哪些是代码的缺陷。对于更新前通过、更新后失败的检查，要说明旧的那次通过是基于过期的描述。

Say outright which failures were drift in the verification and which were bugs in the code. For a check that passed before you updated it and fails after, say that the old pass was on a stale description.

把验证更新放进一个单独的改动，与任何产品修复分开。

Put the verification updates in a change of their own, separate from any product fix.
