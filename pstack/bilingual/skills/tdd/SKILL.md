---
name: tdd
description: "Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an obvious cheap local test target. Skip when the test path is unclear, expensive, integration-heavy, or not requested."
# description（中文）：仅当用户明确要求 TDD、失败测试或回归测试，或者该缺陷有一个显而易见且廉价的本地测试目标时才使用。当测试路径不清晰、成本高昂、集成成分重或用户没有要求时跳过。
disable-model-invocation: true
---

# TDD 缺陷修复
# TDD Bug Fix

修复有清晰、廉价测试路径的缺陷时，在改动生产代码之前，先把出错的行为变成可执行的测试。目标是写一个聚焦的回归测试：修复前失败，修复后通过。

When fixing a bug with a clear, cheap test path, make the broken behavior executable before changing production code. The goal is a focused regression test that fails before the fix and passes after it.

不切实际时，不要硬写测试。如果现成的测试需要大范围搭建 harness（宿主环境）、脆弱的 mock、缓慢的端到端基础设施、仅生产环境才有的状态、含糊的复现步骤，或大量无关的 fixture 改动，就跳过新增测试，改用最接近的有效验证方式。

Do not force a test when it would be impractical. If the available test would require broad harness setup, brittle mocks, slow end-to-end infrastructure, production-only state, vague reproduction steps, or large unrelated fixture churn, skip adding a new test and use the closest useful verification instead.

## 工作流程
## Workflow

1. **理解缺陷。** 找出预期行为、当前行为、受影响的路径，以及最小的可观察复现。
   **Understand the bug.** Identify the intended behavior, current behavior, affected path, and smallest observable reproduction.
2. **选择最窄的可执行检查。** 优先使用该代码路径上已经在用的最接近的单元测试、组件测试、集成测试或回归测试。如果没有显而易见的实用测试路径，不要为了满足流程而从零造一个。
   **Choose the narrowest executable check.** Prefer the closest unit, component, integration, or regression test already used for that codepath. If no practical test path is obvious, do not create one from scratch just to satisfy the workflow.
3. **先写失败测试。** 添加最小的聚焦测试，它本应能抓住这个缺陷。测试应当编码预期行为，而不是照抄当前实现。
   **Write the failing test first.** Add the smallest focused test that would have caught the bug. The test should encode intended behavior, not mirror the current implementation.
4. **修复前先运行新测试。** 确认它因预期的原因失败。如果它通过了，或因无关原因失败，就先修正测试或复现，再改实现。
   **Run the new test before fixing.** Confirm it fails for the intended reason. If it passes or fails for an unrelated reason, correct the test or reproduction before editing the implementation.
5. **修复缺陷。** 做最小的生产代码改动，满足预期行为，同时保住邻近的契约。
   **Fix the bug.** Make the smallest production change that satisfies the intended behavior while preserving nearby contracts.
6. **重跑回归测试。** 确认测试现在通过。
   **Rerun the regression test.** Confirm the test now passes.

## 如果失败测试不切实际
## If a Failing Test Is Impractical

改用最接近的可执行回归检查：定向脚本、手动复现命令、浏览器自动化、快照对比、日志断言或聚焦的集成检查。

Use the closest executable regression check instead: a targeted script, manual reproduction command, browser automation, snapshot comparison, log assertion, or focused integration check.

宁可不要新测试，也不要坏测试。坏测试是指：主要在测 mock、把当前实现细节写死、依赖时序或无关的全局状态、为一个小修复需要昂贵的基础设施，或在证明修复后马上就会被删掉。

Prefer no new test over a bad test. A bad test is one that mostly tests mocks, encodes current implementation details, depends on timing or unrelated global state, needs expensive infrastructure for a small fix, or would be deleted immediately after proving the fix.

## 护栏
## Guardrails

- 不要仅仅为了让测试匹配一个错误实现而修改测试。
  Do not change tests merely to match a wrong implementation.
- 不要削弱现有断言，除非预期行为确实变了且原因清楚。
  Do not weaken existing assertions unless the expected behavior has genuinely changed and the reason is clear.
- 让回归测试聚焦于这个缺陷。避免大范围的 fixture 改动或无关的覆盖率扩张。
  Keep the regression test focused on the bug. Avoid broad fixture churn or unrelated coverage expansion.
- 如果缺陷是偶发的，尽可能让测试具有确定性，并记录下被锁定的信号。
  If the bug is flaky, make the test deterministic where possible and document the signal being locked down.
- 如果缺陷暴露了更广的一类失败，先落地聚焦的回归路径，再考虑补充同类覆盖。
  If the bug exposes a broader class of failures, first land the focused regression path, then consider additional sibling coverage.

## 最终回复
## Final Response

汇报证据，而不只是结果：

Report the evidence, not just the outcome:

- 写明修复前失败的测试或可执行检查，以及它产生的失败。
  Name the failing-before test or executable check and the failure it produced.
- 写明修复后通过的测试运行，以及做过的任何邻近验证。
  Name the passing-after test run and any nearby validation performed.
- 如果无法展示“修复前失败”的证据，说明原因，并描述改用过的最接近的回归检查。
  If failing-before evidence could not be demonstrated, state why and describe the closest regression check used instead.
