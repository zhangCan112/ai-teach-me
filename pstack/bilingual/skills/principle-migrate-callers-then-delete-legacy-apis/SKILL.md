---
name: principle-migrate-callers-then-delete-legacy-apis
description: "Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers."
# description（中文）：在旧调用者仍然存在时引入新的内部 API 时使用。在同一波改动中迁移调用者并删除旧 API，而不是保留兼容层。
disable-model-invocation: true
---

# 先迁调用者，再删旧 API
# Migrate Callers Then Delete Legacy APIs

- 更新测试以断言新的契约，并删除只保护重构前实现细节的测试
  Update tests to assert the new contract, and delete tests that only protect pre-refactor implementation details

**适用条件：**

**When this applies:**

- 没有外部用户依赖向后兼容
  No external users depend on backward compatibility
- 项目能够承受需要协同的破坏性变更
  The project can absorb coordinated breaking changes
- 新 API 是一个简化或重构计划的一部分
  The new API is part of a simplification or refactor initiative
