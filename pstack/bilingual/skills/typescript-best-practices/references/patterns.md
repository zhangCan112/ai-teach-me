# TypeScript 模式
# TypeScript patterns

`SKILL.md` 中每条规则的代码示例。背后的原则与语言无关。见 **type-system-discipline** 和 **boundary-discipline** 原则技能。

Code examples for each rule in `SKILL.md`. The underlying principles are language-agnostic. See the **type-system-discipline** and **boundary-discipline** principle skills.

## 品牌类型
## Branded types

给原始类型打上品牌，让它们不会被混用。在边界处验证一次。下游代码信任这个类型。

Brand primitives so they can't be mixed up. Validate once at the boundary. Downstream code trusts the type.

```ts
type AgentId = string & { readonly __brand: "AgentId" };

function isAgentId(input: string): input is AgentId {
  return isUUID(input);
}

function parseAgentId(input: string): AgentId {
  if (!isAgentId(input)) throw new Error(`Invalid agent id: ${input}`);
  return input;
}

function focusAgent(id: AgentId): void {
  /* input is trusted */
}
```

沿用 `readonly __brand: 'X'` 这种形状。不要另造新约定。

Match the `readonly __brand: 'X'` shape. Don't invent a new convention.

## 可辨识联合
## Discriminated unions

用字面量判别字段来建模各个变体。每个变体共用这个字段名，且每个变体的取值各不相同，因此不可能的组态无法被表示。

Model variants with a literal discriminant. Every variant shares the field name and each variant's value is unique, so impossible combos can't be represented.

```ts
// Don't. Boolean + optionals lets contradictory states exist.
type DiffState = { loading: boolean; diff?: GitDiff; error?: string };

// Do. Only valid states exist.
type DiffState =
  | { kind: "loading" }
  | { kind: "ready"; diff: GitDiff }
  | { kind: "error"; error: string };
```

选定一个判别字段名（`kind`、`type`、`tag`），并一直沿用。

Pick one discriminant name (`kind`, `type`, `tag`) and stick to it.

## 构造式建模
## Constructive modeling

用全部合法的部件构造类型，而不是靠运行时检查去约束一个宽松类型。

Build the type from parts that are all legal instead of restricting a loose type with runtime checks.

非空，用可变参数元组表示：

Non-empty, via a variadic tuple:

```ts
type NonEmpty<T> = [T, ...T[]];

// Don't: T[] plus a length check every caller must repeat
function pickWinner(entries: string[]): string {
  if (entries.length === 0) throw new Error("no entries");
  return entries[Math.floor(Math.random() * entries.length)];
}

// Do: an empty value of the type can't exist
function pickWinner(entries: NonEmpty<string>): string {
  return entries[Math.floor(Math.random() * entries.length)];
}
```

普通 `T[]` 传进来时，用守卫收窄一次。这个事实随后就随类型一起传递：

Where a plain `T[]` arrives, narrow once with a guard. The fact then travels in the type:

```ts
const isNonEmpty = <T>(arr: T[]): arr is NonEmpty<T> => arr.length > 0;
```

偶数长度，用成对元组表示：

Even length, as pairs:

```ts
type Pairs<T> = [T, T][];
```

时间范围，用起点加时长表示：

A time range, as start plus duration:

```ts
// Don't: a comment holds the invariant
type TimeRange = { start: Date; end: Date }; // start <= end

// Do: a negative range can't be written; derive end when needed
type TimeRange = { start: Date; durationMs: number };
```

让 `durationMs` 保持普通数字。只有当原始数字可能被传到期望时长的位置时，才给它打品牌（参见“品牌类型”一节），不要条件反射地打。选择让坏状态无法构造的表示方式，再在其上暴露你需要的读取方式（`pairs.flat()`、`rangeEnd()` 辅助函数）。

Keep `durationMs` a plain number. Brand it (per Branded types) only if a raw number could be passed where a duration is expected, not by reflex. Pick the representation that makes the bad state unconstructable, then expose the reading you need on top (`pairs.flat()`, a `rangeEnd()` helper).

## 最简单的全定义类型
## Simplest total type

不要什么都加强。只要对 `T[]` 的每个操作都是全定义的，就保留 `T[]`：

Don't strengthen everything. Keep `T[]` when every operation on it is total:

```ts
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0); // [] is 0, fine
```

当宽松类型在某个使用处逼你说谎时，就要加强。破绽是 `!`、`arr[0] as T` 和“should never happen”异常：

Strengthen when the loose type forces a lie at a use site. The tells are `!`, `arr[0] as T`, and a "should never happen" throw:

```ts
// Don't: partiality smuggled past the compiler
function newestSession(sessions: Session[]): Session {
  return sessions.at(0)!;
}

// Do: strengthen the input; the assertion disappears
function newestSession(sessions: NonEmpty<Session>): Session {
  return sessions[0];
}
```

把结果弱化为 `Session | undefined` 是另一种全定义签名。

Weakening the result to `Session | undefined` is the other total signature.

## `unknown` 优于 `any`
## `unknown` over `any`

外部数据永远是 `unknown`。使用前先收窄。

External data is always `unknown`. Narrow before use.

```ts
// Don't
function handle(input: any) {
  return input.foo.bar;
}

// Do
function handle(input: unknown) {
  if (typeof input === "object" && input !== null && "foo" in input) {
    // narrowed; compiler verifies access
  }
}
```

外部来源包括 RPC 载荷、`JSON.parse`、`postMessage`、IPC、文件内容、环境变量、数据库结果。

External sources include RPC payloads, `JSON.parse`, `postMessage`, IPC, file contents, environment variables, database results.

## schema 先于手写守卫
## Schemas before hand-rolled guards

在为外部数据编写逐属性的类型守卫之前，先找仓库使用的运行时 schema 库和已有的 schema。让一个 schema 负责验证，并从中派生 TypeScript 类型。不要同时维护一个 schema、一份重复的接口和一个可能彼此漂移的守卫。

Before writing a property-by-property type guard for external data, look for the repository's runtime schema library and existing schemas. Let one schema own validation and derive the TypeScript type from it. Do not maintain a schema, a duplicate interface, and a guard that can drift apart.

```ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["admin", "member"]),
});

type User = z.infer<typeof UserSchema>;

function parseUser(input: unknown): User {
  return UserSchema.parse(input);
}
```

失败是预期分支时用 `safeParse`。仓库用的是其他 schema 库时，就用对应的推断辅助工具。不要为了一个守卫新增 schema 依赖。这条规则优先采用代码库已经信任的 schema 体系。

Use `safeParse` when failure is an expected branch. Use the equivalent inference helper when the repository uses another schema library. Do not add a new schema dependency for one guard. This rule prefers the schema system the codebase already trusts.

## 不用 `as` 类型转换
## No `as` casts

每个 `as` 都可能成为运行时崩溃。只在类型系统验证过这个断言之后再转换。

Every `as` is a potential runtime crash. Cast only after the type system has verified the claim.

```ts
import { z } from "zod";

// Don't
const user = data as User;

// Don't
function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null && "id" in data;
}

// Do
const userSchema = z.object({ id: z.string(), name: z.string() });
type User = z.infer<typeof userSchema>;

function parseUser(data: unknown): User {
  return userSchema.parse(data);
}
```

先有类型时，给验证器标注它所要证明的类型。这样一来，证明得比类型少的验证器会被编译器拒绝。把下面对象里的 `name` 删掉，这个赋值就编译不过。

When the type comes first, annotate the validator with the type it proves. The compiler then rejects a validator that proves less than the type. Remove `name` from the object below and the assignment fails to compile.

```ts
type User = { id: string; name: string };

const userSchema: z.ZodType<User> = z.object({ id: z.string(), name: z.string() });
```

从现有代码里重构掉一个 `as` 时，先弄清 TypeScript 为什么推断不出来：

When refactoring an `as` out of existing code, identify why TypeScript can't infer:

- 缺少判别字段：加一个，改成可辨识联合。
  Missing discriminant: add one, switch to a discriminated union.
- 源类型过宽（例如 `Record<string, unknown>`）：把它收窄。
  Overly wide source type (e.g. `Record<string, unknown>`): narrow it.
- 边界没有类型：用拥有该形状的 schema 解析。只在确实没有 schema 的地方才新增 schema。
  Untyped boundary: parse with the schema that owns the shape. Add a schema only where none exists.
- 确实无法表达：用品牌类型或 `satisfies`。
  Genuinely inexpressible: use a branded type or `satisfies`.

## 收窄层级
## Narrowing hierarchy

从最优到最后的备选：

From best to last-resort:

1. **可辨识联合的 switch / if。** 编译器自动收窄。
   **Discriminated union switch / if.** Compiler narrows automatically.
2. **`in` 运算符。** `"key" in obj` 会收窄到包含该键的变体。
   **`in` operator.** `"key" in obj` narrows to variants containing that key.
3. **`typeof` / `instanceof`。** 用于原始值和类实例。
   **`typeof` / `instanceof`.** For primitives and class instances.
4. **用户定义的类型守卫。** 上面几种不够用时使用。
   **User-defined type guard.** When the above aren't enough.
5. **`as` 类型转换。** 只在验证之后使用。
   **`as` cast.** Only after validation.

```ts
function area(s: Shape): number {
  if ("radius" in s) return Math.PI * s.radius ** 2; // narrowed to circle
  return s.width * s.height; // narrowed to rect
}
```

## 类型守卫
## Type guards

守卫必须真正验证所声明的结论。说谎的守卫比 `as` 更糟。

A guard must actually verify the claim. A lying guard is worse than `as`.

```ts
function isCircle(s: Shape): s is Shape & { kind: "circle" } {
  return s.kind === "circle";
}
```

能优先用判别字段收窄时就用它。

Prefer discriminant narrowing when possible.

## 穷尽性
## Exhaustiveness

在 default 分支里，把判别值赋给一个 `never` 类型的局部变量。

In default arms, assign the discriminant to a `never`-typed local.

```ts
// Value-returning switch
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.width * s.height;
    default: {
      const _exhaustive: never = s;
      return _exhaustive;
    }
  }
}

// Void switch
function handle(s: Shape): void {
  switch (s.kind) {
    case "circle":
      drawCircle(s);
      break;
    case "rect":
      drawRect(s);
      break;
    default: {
      const _exhaustive: never = s;
      void _exhaustive;
    }
  }
}
```

有返回值的 switch 用 return 风格，语句型 switch 用 void 风格。

Return-style in value-returning switches, void-style in statement switches.

## `satisfies` 优于 `as`
## `satisfies` over `as`

`satisfies` 只做验证，不拓宽字面量类型。

`satisfies` validates without widening literal types.

```ts
// Don't. Widens, loses literal types.
const config = { theme: "dark", cols: 3 } as Config;

// Do. Validates AND preserves literal types.
const config = { theme: "dark", cols: 3 } satisfies Config;
// config.theme is "dark" (literal), not string
```

## 边界验证
## Boundary validation

在数据进入的边界处验证一次。内部信任类型。见 **boundary-discipline** 原则技能。

Validate once where data crosses in. Trust types inside. See the **boundary-discipline** principle skill.

- **传输格式**（proto、JSON-RPC）：解析时用 `ignoreUnknownFields`，让向前兼容的变更不会破坏旧客户端。
  **Wire formats** (proto, JSON-RPC): parse with `ignoreUnknownFields` so forward-compatible changes don't break old clients.
- **持久化的 JSON：** 带版本号的 blob，并在解析外包裹 try/catch。
  **Persisted JSON:** versioned blob with a try/catch around the parse.
- **不要重复验证**：不要在调用链深处再做验证。
  **Don't re-validate** deep in call chains.

## 从 schema 派生的类型
## Schema-derived types

当 `.proto`、OpenAPI 规范、GraphQL schema 或数据库迁移已经定义了一种形状时，从生成的类型派生，不要重复声明。

When a `.proto`, OpenAPI spec, GraphQL schema, or database migration already defines a shape, derive from the generated types instead of duplicating them.

```ts
// Don't. Duplicate shape, drifts when the schema changes.
type CheckSummary = {
  totalCount: number;
  checks: { name: string; status: string }[];
};
function renderChecks(s: CheckSummary) {
  /* ... */
}

// Do. Derive from the generated schema type.
import type { ChecksMessage } from "<generated module>";
function renderChecks(s: Pick<ChecksMessage, "totalCount" | "checks">) {
  /* ... */
}
```

在写新接口之前，先用 `Pick`、`Omit`、`Parameters`、`ReturnType`、`Awaited`、`typeof`。

Reach for `Pick`, `Omit`, `Parameters`, `ReturnType`, `Awaited`, `typeof` before writing a new interface.

## 对象参数
## Object args

```ts
// Don't. Swap two args, still compiles.
openFile(uri, {
  startLineNumber: 10,
  startColumn: 1,
  endLineNumber: 10,
  endColumn: 1,
});

// Do. Order-independent, self-documenting.
openFile({
  uri,
  selection: {
    startLineNumber: 10,
    startColumn: 1,
    endLineNumber: 10,
    endColumn: 1,
  },
});
```

热路径上跳过：逐帧渲染、分词器、解析器，以及任何在紧密循环里、分配开销要紧的地方。

Skip on hot paths: per-frame render, tokenizers, parsers, anything in a tight loop where the allocation cost matters.
