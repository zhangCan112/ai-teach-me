# 用原则名来引导
# Steer with principle names

pstack 把 24 条原则作为独立技能一起发布。`/poteto-mode` 在每个多步骤任务开始时读取它们的索引，应用任务所触发的那些原则，并在回复中点名每条被应用的原则，以及它改变的那个决定。

pstack ships 24 principles as individual skills. `/poteto-mode` reads their index at the start of every multi-step task, applies the ones the task triggers, and names each applied principle in its reply along with the decision it changed.

原则不是拿来调用的，而是用名字来引导的。每个名字都指向一条 agent 已经读过的完整规则，所以一个短语就能比一整段指令更精准地扭转工作方向。

You don't invoke principles. You use their names to steer. Each name points at a complete rule the agent has already read, so one phrase redirects the work more precisely than a paragraph of instructions.

## 引导实践
## Steering in practice

假设 agent 正要给三个现有的适配器硬装上一个新适配器：

Say the agent is about to bolt a new adapter onto three existing ones:

```text
先减后加。先删掉过时的适配器，再设计剩下的部分。
use subtract before you add. delete the obsolete adapters first, then design what's left.
```

假设它因为构建通过就宣称成功：

Say it claims success because the build passed:

```text
应用“证明它真的能用”。跑一遍真实的导入流程，把写出的记录给我看。
apply prove it works. run the real import flow and show me the written records.
```

假设两个并行尝试正要写入同一个分支：

Say two parallel attempts are about to write to the same branch:

```text
先分离，再串行化共享状态。给每个尝试自己的 worktree，不要加锁。
separate before serializing shared state. give each attempt its own worktree, no locks.
```

每个短语都能奏效，是因为它背后的规则足够具体。agent 仍然必须在回复里说明这条规则改变了哪个决定。引用了原则却看不出它改变了哪个决定，就说明 agent 只是点了规则的名字，并没有应用它。

Each phrase lands because the rule behind it is specific. The agent still has to say, in its reply, which decision the rule changed. A principle citation with no decision behind it means the agent named the rule without applying it.

## 24 条原则速览
## The 24, briefly

核心原则决定该做多少东西，以及什么时候重新审视设计：

The core principles decide how much to build and when to rethink the design:

- [懒惰协议](../../skills/principle-laziness-protocol/SKILL.md) 倾向于删除，倾向于用能解决问题的最小改动。
  [Laziness Protocol](../../skills/principle-laziness-protocol/SKILL.md) prefers deletion and the smallest change that solves the problem.
- [根基思维](../../skills/principle-foundational-thinking/SKILL.md) 在写逻辑之前先选定核心数据结构。
  [Foundational Thinking](../../skills/principle-foundational-thinking/SKILL.md) chooses the core data structures before writing logic.
- [从第一性原理重新设计](../../skills/principle-redesign-from-first-principles/SKILL.md) 把新需求整合进来，就像它从第一天起就在那里一样。
  [Redesign from First Principles](../../skills/principle-redesign-from-first-principles/SKILL.md) integrates a new requirement as if it had been there from day one.
- [攻击前提](../../skills/principle-attack-the-premise/SKILL.md) 写下两个或更多失败修复所共有的前提，并在下一次修复前直接检验它。
  [Attack the Premise](../../skills/principle-attack-the-premise/SKILL.md) writes down the premise that two or more failed fixes shared and tests it directly before the next fix.
- [先减后加](../../skills/principle-subtract-before-you-add/SKILL.md) 在往上叠加之前先移除死重。
  [Subtract Before You Add](../../skills/principle-subtract-before-you-add/SKILL.md) removes dead weight before building on top of it.
- [最小化读者负担](../../skills/principle-minimize-reader-load/SKILL.md) 折叠掉读者必须在脑子里记住的层次和隐藏状态。
  [Minimize Reader Load](../../skills/principle-minimize-reader-load/SKILL.md) collapses layers and hidden state a reader must hold in their head.
- [以终态为导向的执行](../../skills/principle-outcome-oriented-execution/SKILL.md) 让重写向目标设计收敛，而不是保留一次性的兼容状态。
  [Outcome-Oriented Execution](../../skills/principle-outcome-oriented-execution/SKILL.md) converges rewrites on the target design instead of preserving throwaway compatibility states.
- [体验优先](../../skills/principle-experience-first/SKILL.md) 选择用户得到的结果，而不是实现上的便利。
  [Experience First](../../skills/principle-experience-first/SKILL.md) chooses the user's result over implementation convenience.
- [穷尽设计空间](../../skills/principle-exhaust-the-design-space/SKILL.md) 在没有先例时，做出两三个相互竞争的原型。
  [Exhaust the Design Space](../../skills/principle-exhaust-the-design-space/SKILL.md) builds two or three competing prototypes when there's no precedent.
- [造杠杆](../../skills/principle-build-the-lever/SKILL.md) 造出能完成或证明这项工作的脚本，让评审者可以重跑它。当 agent 反复手工做同一件事时，让它写出自己希望拥有的工具或技能。如果某一步能由脚本每次都按同样的方式完成，就用脚本，把 agent 留给需要判断的场合。
  [Build the Lever](../../skills/principle-build-the-lever/SKILL.md) builds the script that does or proves the work, so a reviewer can rerun it. When an agent keeps doing the same thing by hand, have it write the tool or skill it wishes it had. If a script can do a step the same way every time, use the script, and save agents for the judgment calls.

架构原则决定状态、校验和兼容性放在哪里：

The architecture principles decide where state, validation, and compatibility live:

- [为领域建模](../../skills/principle-model-the-domain/SKILL.md) 把重复的规则编码进一个结构，而不是散落各处的条件分支。
  [Model the Domain](../../skills/principle-model-the-domain/SKILL.md) encodes repeated rules in one structure, not scattered conditionals.
- [边界纪律](../../skills/principle-boundary-discipline/SKILL.md) 在边界处校验，信任内部类型。
  [Boundary Discipline](../../skills/principle-boundary-discipline/SKILL.md) validates at the boundary and trusts internal types.
- [类型系统纪律](../../skills/principle-type-system-discipline/SKILL.md) 让非法状态无法表示。
  [Type System Discipline](../../skills/principle-type-system-discipline/SKILL.md) makes illegal states unrepresentable.
- [让操作幂等](../../skills/principle-make-operations-idempotent/SKILL.md) 让重试收敛到同一个终态。
  [Make Operations Idempotent](../../skills/principle-make-operations-idempotent/SKILL.md) converges retries on the same end state.
- [先迁调用者，再删旧 API](../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) 在同一波里完成迁移和删除。
  [Migrate Callers Then Delete Legacy APIs](../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) migrates and deletes in one wave.
- [先分离，再串行化共享状态](../../skills/principle-separate-before-serializing-shared-state/SKILL.md) 在添加协调之前先消除共享。
  [Separate Before Serializing Shared State](../../skills/principle-separate-before-serializing-shared-state/SKILL.md) removes the sharing before adding coordination.

验证原则界定什么才算证明：

The verification principles define what counts as proof:

- [证明它真的能用](../../skills/principle-prove-it-works/SKILL.md) 验证真实产物，而不是代理指标。
  [Prove It Works](../../skills/principle-prove-it-works/SKILL.md) verifies the real artifact, not a proxy.
- [修根因](../../skills/principle-fix-root-causes/SKILL.md) 在改代码之前先复现并追踪到原因。
  [Fix Root Causes](../../skills/principle-fix-root-causes/SKILL.md) reproduces and traces to the cause before changing code.
- [把工作切成可验证单元](../../skills/principle-sequence-verifiable-units/SKILL.md) 每个小单元都以一次检查收尾，再开始下一个。
  [Sequence Work into Verifiable Units](../../skills/principle-sequence-verifiable-units/SKILL.md) ends each small unit in a check before starting the next.
- [测行为，不测实现](../../skills/principle-test-behavior-not-implementation/SKILL.md) 断言代码的使用者能观察到的行为，这样该行为一坏测试就失败，而内部实现改动时测试依然通过。
  [Test Behavior, Not Implementation](../../skills/principle-test-behavior-not-implementation/SKILL.md) asserts what the code's users can observe, so a test fails when that behavior breaks and survives a change to the internals.
- [解释这个数字](../../skills/principle-explain-the-number/SKILL.md) 在任何人信任或上报一个测得的数字之前，先指出是什么在限制它，并排除它其实测的是别的东西。[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 把它变成七个问题，用真实运行来回答。
  [Explain the Number](../../skills/principle-explain-the-number/SKILL.md) names what limits a measured number and rules out that it measured something else, before anyone trusts or reports it. [`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) turns it into seven questions you answer from real runs.

委派原则让并行工作保持正常有序：

The delegation principles keep parallel work sane:

- [守住上下文窗口](../../skills/principle-guard-the-context-window/SKILL.md) 把大批量阅读交给子代理，把发现留在主对话里。
  [Guard the Context Window](../../skills/principle-guard-the-context-window/SKILL.md) routes bulk reading to subagents and keeps findings in the main chat.
- [不阻塞在人身上](../../skills/principle-never-block-on-the-human/SKILL.md) 在可逆的工作上继续推进，并呈现结果。
  [Never Block on the Human](../../skills/principle-never-block-on-the-human/SKILL.md) proceeds on reversible work and presents the result.

还有一条元原则：

And one meta principle:

- [把教训编码进结构](../../skills/principle-encode-lessons-in-structure/SKILL.md) 把你重复讲过两遍的建议变成一条 lint 规则、检查或脚本。[`/correct`](../../skills/correct/SKILL.md) 把它应用到整个仓库，示例见[让它成为你的](./09-make-it-yours.md#fix-the-environment-with-correct)。
  [Encode Lessons in Structure](../../skills/principle-encode-lessons-in-structure/SKILL.md) turns advice you've repeated twice into a lint, check, or script. [`/correct`](../../skills/correct/SKILL.md) applies it to a whole repo, as shown in [Make it yours](./09-make-it-yours.md#fix-the-environment-with-correct).

不用死记这份清单。现在先浏览一遍，等哪天你发现 agent 做了某个这里的名字本来能防住的动作，再回来查。词汇就是这样记牢的。

Don't memorize the list. Skim it now, then come back when you catch the agent doing something a name here would have prevented. That's how the vocabulary sticks.

下一章：[让它成为你的](./09-make-it-yours.md)。

Next: [Make it yours](./09-make-it-yours.md).
