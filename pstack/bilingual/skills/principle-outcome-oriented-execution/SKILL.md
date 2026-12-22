---
name: principle-outcome-oriented-execution
description: "Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code."
# description（中文）：在具有明确阶段边界的计划性重写和迁移期间使用。收敛到目标架构；不要用一次性的兼容代码去维持中间状态的平稳。
disable-model-invocation: true
---

# 以终态为导向的执行
# Outcome-Oriented Execution

优化的目标应当是预期的、可验证的终态，而不是维持中间状态的平稳。

Optimize for the intended, verifiable end state rather than preserving smooth intermediate states.

**为什么：** 让每个中间步骤都保持完全稳定，往往会产生临时兼容代码，而它们会变成长期债务。收敛到目标架构，并在明确的验证边界上证明正确性。

**Why:** Keeping every intermediate step fully stable often creates temporary compatibility code that becomes long-lived debt. Converge on the target architecture and prove correctness at explicit verification boundaries.

**核心规则：**

**Core rule:**

- 终态完整性优先于过渡期稳定性
  Prioritize end-state integrity over transitional stability
- 中间阶段的破坏只要是有计划的、有范围的、可逆的，就是可以接受的
  Intermediate breakage is acceptable when it is planned, scoped, and reversible

**护栏：**

**Guardrails:**

- 用于具有明确阶段边界的计划性重写和迁移
  Use this for planned rewrites and migrations with explicit phase boundaries
- 声明哪里允许临时破坏
  Declare where temporary breakage is acceptable
- 迁移期间，对正在改动的区域保留高信号检查
  Keep high-signal checks for actively touched areas while migrating
- 计划完成时要求完整的静态与运行时验证
  Require full static and runtime verification at plan completion
