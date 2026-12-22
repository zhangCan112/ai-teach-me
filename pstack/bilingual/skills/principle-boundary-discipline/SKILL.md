---
name: principle-boundary-discipline
description: "Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions."
# description（中文）：在接入校验、错误处理或框架适配器时使用。把守卫集中在系统边界（CLI、配置、网络、外部 API）；信任内部类型，把业务逻辑放在纯函数里。
disable-model-invocation: true
---

# 边界纪律
# Boundary Discipline

在数据跨越系统边界的地方（CLI 参数、配置文件、外部 API、网络）做校验、收窄类型、处理错误。进入内部之后，信任类型：不要重复校验，不要冗余的 nil 检查。在边界把原始数据解析成领域类型，不让传输类型和框架类型出现在公共接口上。业务逻辑住在不依赖框架的纯函数里。调用它们的壳层要薄。

Validate, narrow types, and handle errors where data crosses a system boundary (CLI args, config files, external APIs, network). Inside, trust the types: no re-validation and no redundant nil checks. Parse raw data into domain types at the boundary, and keep transport and framework types out of the public surface. Business logic lives in pure functions with no framework dependencies. The shell that calls them is thin.

两道检验。这份数据此刻正在跨越边界吗？如果不是，这项校验就是多余的。这能不能变成一个由壳层直接调用的纯函数？如果能，就把它抽出来。

Two tests. Is this data crossing a boundary right now? If not, the validation is redundant. Can this be a pure function the shell just calls? If yes, extract it.
