---
name: principle-type-system-discipline
description: "Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas."
# description（中文）：在设计类型、评审函数签名，或用任何静态类型语言写代码时使用。让非法状态无法表示，给语义原语打上品牌标记，在边界解析外部数据，穷尽所有变体，从权威 schema 推导类型。
disable-model-invocation: true
---

# 类型系统纪律
# Type System Discipline

让编译器拒绝不可能的状态、类型不匹配的原语和未处理的变体。

Make the compiler reject impossible states, mismatched primitives, and unhandled variants.

- **给语义原语打上品牌标记。** 如果两个参数共享同一种原语类型但含义不同，就给各自一个独立的类型。在创建时校验一次。
  **Brand semantic primitives.** If two arguments share a primitive type but mean different things, give each its own type. Validate once at creation.
- **外部数据在解析之前都是无类型的。** JSON、RPC 负载、CLI 参数、配置、环境变量和数据库行，都要在边界经过一个返回类型化模型的解析函数。
  **External data is untyped until parsed.** JSON, RPC payloads, CLI args, config, environment variables, and database rows go through a parse function at the boundary that returns the typed model.
- **从权威 schema 推导类型。** 当某个 schema 文件拥有一份形状的定义时，从它推导类型，而不是手写一份平行的类型。
  **Derive types from authoritative schemas.** When a schema file owns a shape, derive the type from it instead of hand-rolling a parallel one.

TypeScript 语法方面，参见 **typescript-best-practices** 技能。

For TypeScript syntax, see the **typescript-best-practices** skill.
