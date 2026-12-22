---
name: correct
description: "Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct."
# description（中文）：找出 agent 在这个仓库里反复犯的错误，让每一个都不可能再犯。先试架构，再试类型，然后是报错信息指明修法的 lint，再是测试，文档放在最后。证明每项检查都会在一个真实的历史错误上失败。每次操作者纠正你时都重复这一流程。用于 /correct。
disable-model-invocation: true
---

# 纠正
# Correct

操作者一直在为同样的问题纠正这个仓库里的 agent。改造仓库，让下一个 agent 没法再犯这些错。

The operator keeps correcting agents in this repo for the same mistakes. Change the repo so the next agent can't make them.

假设每位贡献者都是 agent：它只看得到自己打开的文件，会照抄最近的示例，并走最省事、能编译通过的路径。把仓库设计成：从单个文件看是对的改动，对整个仓库也是对的。

Assume every contributor is an agent that sees only the files it opened, copies the nearest example, and takes the shortest path that compiles. Design the repo so a change that looks right from one file is right for the whole repo.

## 找出错误类别
## Find the mistake classes

先读最近的提交、回滚、评审意见、agent 指令文件，以及解释变通做法的注释。把错误归类。同一类错误发生过两次，才算成立。

First, read recent commits, reverts, review comments, agent instruction files, and comments that explain workarounds. Group the mistakes into classes. A class counts once it has happened twice.

## 在能奏效的最高层级修复每一类错误
## Fix each class at the highest level that works

1. **用架构消除它。** 让每份状态只有一个所有者，每项任务只有一种受支持的做法。隐藏内部实现，让错误的 import 直接失败。把手工同步的列表替换为单一事实来源。删掉旧做法和 agent 会照抄的死代码。
   **Eliminate it with architecture.** Give each piece of state one owner and each task one supported way. Hide internals so the wrong import fails. Replace hand-synced lists with one source of truth. Delete old ways and dead code an agent would copy.
2. **用类型强制约束，让坏状态根本写不出来。** 如果坏代码仍能编译，就加一条 lint 或 CI 检查，让报错点名应改用的文件、类型或函数。如果这种模式已经很普遍，只在某次改动新增此类代码时才失败。
   **Enforce it with types so the bad state can't be written.** If bad code still compiles, add a lint or CI check whose error names the file, type, or function to use instead. If the pattern is already common, fail only when a change adds more.
3. **测试行为。** 任何测试，如果它检查的行为坏掉了测试却仍然通过，或者仅仅内部实现变化测试就失败，那就修复或删除它。
   **Test the behavior.** Fix or delete any test that still passes when the behavior it checks breaks, or that fails when only the internals change.
4. **把文档或 agent 规则放在最后写，只针对需要判断的取舍。** agent 跳过它们时，不会有任何东西报错。
   **Write docs or agent rules last, only for judgment calls.** Nothing fails when an agent skips them.

## 修复并证明
## Fix and prove

然后现在就修复最常见的几类错误，每类一个提交。证明每项新检查都会在一个真实的历史错误上失败。在本地和 CI 运行同一条命令。例外写在违规行上，并附上原因、到期日期和人类批准。

Then fix the most frequent classes now, one commit each. Prove each new check fails on a real past mistake. Run the same command locally and in CI. Exceptions go on the offending line with a reason, an expiry date, and a human's approval.

## 维护规则表
## Keep the rule table

最后，在 agent 指令文件里维护一张表，把每条规则与强制执行它的机制配对。当操作者纠正你时，修复错误并添加规则。如果规则早就在那里却没有任何东西强制执行，那就是重复犯错，要在同一次改动中按最高层级修复。一旦某类错误不可能再发生，就删掉对应的规则。

Last, keep a table in the agent instruction file that pairs each rule with what enforces it. When the operator corrects you, fix the mistake and add the rule. If the rule was already there and nothing enforces it, that's a repeat, so fix it at the highest level in the same change. Drop a rule once its mistake can't happen.

**回复（Reply）：** 每类错误都要给出证据、你选择的层级，以及为什么更高层级行不通。

**Reply:** each class with its evidence, the level you picked, and why a higher level didn't work.
