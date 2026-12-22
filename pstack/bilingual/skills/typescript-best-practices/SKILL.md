---
name: typescript-best-practices
description: TypeScript best practices. Use when reading or editing any .ts or .tsx file.
# description（中文）：TypeScript 最佳实践。在阅读或编辑任何 .ts 或 .tsx 文件时使用。
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

# TypeScript 最佳实践
# TypeScript best practices

先应用 **type-system-discipline** 原则技能。

Apply the **type-system-discipline** principle skill first.

| 规则<br>Rule | 摘要<br>Summary |
|------|---------|
| 可辨识联合<br>Discriminated unions | 用 `kind` 字面量判别字段来建模各个变体，让不可能的状态无法表示。不要用装满可选字段的袋子。<br>Model variants with a `kind` literal discriminant so impossible states can't be represented. No optional-field bags. |
| 品牌类型<br>Branded types | 用 `& { readonly __brand: "X" }` 给原始类型打上品牌，让它们不会被混用。在边界处验证一次。品牌只能来自经过验证的类型守卫（`input is AgentId`），绝不能来自 `as`。<br>Brand primitives with `& { readonly __brand: "X" }` so they can't be mixed up. Validate once at the boundary. A brand comes from a verifying type guard (`input is AgentId`), never from `as`. |
| 构造式建模<br>Constructive modeling | 把形状设计成非法值根本构造不出来。非空用 `[T, ...T[]]`，偶数长度用 `[T, T][]`，范围用 `start` 加 `duration`。不靠运行时守卫，也不指望精化类型。<br>Build the shape so the illegal value can't be constructed. `[T, ...T[]]` for non-empty, `[T, T][]` for even length, `start` plus `duration` for a range. Not a runtime guard, not a wish for refinement types. |
| 最简单的全定义类型<br>Simplest total type | 只要对 `T[]` 的每个操作都保持全定义，就保留 `T[]`。只有当宽松类型迫使你写 `!`、类型转换或“should never happen”异常时，才加强为 `NonEmpty<T>`。<br>Keep `T[]` while every operation on it stays total. Strengthen to `NonEmpty<T>` only where the loose type forces `!`, a cast, or a "should never happen" throw. |
| `unknown` 优于 `any`<br>`unknown` over `any` | 外部数据是 `unknown`。<br>External data is `unknown`. |
| schema 先于守卫<br>Schemas before guards | 在手工编写逐属性的类型守卫之前，先用仓库的运行时 schema 库，并从 schema 推断类型，比如 `z.infer`。<br>Before hand-writing a property-by-property type guard, use the repository's runtime schema library and infer the type from the schema, such as `z.infer`. |
| 不用 `as` 类型转换<br>No `as` casts | 每一个 `as` 都是等着发生的运行时崩溃。只在验证之后再转换。<br>Every `as` is a runtime crash waiting. Cast only after validation. |
| 收窄层级<br>Narrowing hierarchy | 判别字段的 switch > `in` 运算符 > `typeof`/`instanceof` > 用户定义的类型守卫 > `as`。<br>Discriminant switch > `in` operator > `typeof`/`instanceof` > user-defined type guard > `as`. |
| 类型守卫<br>Type guards | 必须验证所声明的结论。说谎的类型守卫比 `as` 更糟，因为 bug 藏在一个声称安全的名称后面。命名为 `isX` 或 `hasX`。<br>Must verify the claim. A lying guard is worse than `as` because the bug hides behind a name that says it's safe. Name them `isX` or `hasX`. |
| 穷尽性检查<br>Exhaustiveness | 在 default 分支里内联 `const _exhaustive: never = x;`，这样新增变体时编译器会报错。<br>Inline `const _exhaustive: never = x;` in default arms so the compiler errors when a new variant is added. |
| `satisfies` 优于 `as`<br>`satisfies` over `as` | 验证值，同时不拓宽字面量类型。<br>Validates the value without widening literal types. |
| 边界验证<br>Boundary validation | 在数据进入的边界处解析为具名的领域类型。`Record<string, unknown>`（无论怎么拼写）到那次解析为止。内部信任类型。见 **boundary-discipline** 原则技能。<br>Parse where data crosses in, into a named domain type. `Record<string, unknown>` (however spelled) stops at that parse. Trust types inside. See the **boundary-discipline** principle skill. |
| 从 schema 派生的类型<br>Schema-derived types | 在声明新接口之前，先用 `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof`。<br>Reach for `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof` before declaring a new interface. |
| 对象参数<br>Object args | 传对象，不传位置参数，让参数顺序自解释。热路径上跳过（逐帧渲染、分词器、解析器）。<br>Pass objects, not positional, so argument order is self-documenting. Skip on hot paths (per-frame render, tokenizers, parsers). |
| 真实测试<br>Real tests | 能跑起来的就不要 mock。优先用框架提供的真实测试原语，配合泄漏/可释放性检查；UI 在运行中的构建里验证。只 mock 本地跑不起来的东西。<br>Don't mock what you can run. Prefer the framework's real test primitives with leak/disposable checks, and verify UI in a running build. Mock only what you can't run locally. |
| 结构化遥测<br>Structured telemetry | 优先使用结构化的日志诊断，上下文要足以凭一个 id 排查问题。交付的代码里不用 `console.log`。<br>Prefer structured logger diagnostics with enough context to debug from an id. No `console.log` in shipped code. |

示例见 `references/patterns.md`。

Examples: `references/patterns.md`.
