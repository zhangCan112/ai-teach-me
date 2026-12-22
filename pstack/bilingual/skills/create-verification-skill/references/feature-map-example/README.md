# Notes 验证地图
# Notes verification map

本目录是验证 Notes 面向用户行为的持续维护来源。驱动应用之前先读本索引，再把对应的功能文件当作操作步骤（recipe）来用。

This directory is the maintained source for verifying the user-facing behavior of Notes. Read the index before driving the app, then use the matching feature file as the recipe.

## 基线前提条件
## Baseline preconditions

- 用一次性数据目录在 `http://127.0.0.1:4173` 启动 Notes。
  Launch Notes at `http://127.0.0.1:4173` with a disposable data directory.
- 设置 `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID`，让并发运行不共享状态。
  Set `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID` so concurrent runs do not share state.
- 预置标题为 `Quarterly plan` 和 `Grocery list` 的笔记。
  Seed notes titled `Quarterly plan` and `Grocery list`.
- 把 `control-notes` 和 `notes` CLI 放进 `PATH`。
  Put `control-notes` and the `notes` CLI on `PATH`.
- 运行 `control-notes doctor`，并要求返回预期的 URL、数据目录和构建修订版本。
  Run `control-notes doctor` and require the expected URL, data directory, and build revision.
- 绝不驱动不是由本次验证运行启动的实例。
  Never drive an instance that was not started by this verification run.

## 驱动约定
## Driving conventions

- 除非该步骤的前提条件另有说明，否则每个操作步骤都从基线状态开始。
  Start every recipe from the baseline state unless its preconditions say otherwise.
- 优先使用 ARIA 角色和无障碍名称，而不是 CSS 选择器或 DOM 位置。
  Prefer ARIA roles and accessible names over CSS selectors or DOM position.
- 每条命令都按字面执行。引号里的名称和标志保持不变。
  Treat every command as literal. Keep quoted names and flags unchanged.
- 通过 `control-notes browser` 执行浏览器操作。
  Run browser actions through `control-notes browser`.
- 通过 `control-notes cli -- <command>` 执行终端操作。
  Run terminal actions through `control-notes cli -- <command>`.
- 发生变更后恢复预置数据。清理时不要删除证据产物。
  Restore seeded data after a mutation. Do not remove proof artifacts during cleanup.

## 证据与跳过报告
## Proof and skip reporting

- 捕获用户操作和随之产生的状态，而不只是最终画面。
  Capture the user action and the resulting state, not only the final screen.
- UI 证据包含一份 ARIA 快照和一张能看到应用身份的截图。
  UI proof includes an ARIA snapshot and a screenshot with the app identity visible.
- CLI 证据包含命令、stdout、stderr 和退出码。
  CLI proof includes the command, stdout, stderr, and exit code.
- 变更证据包含对已存储值的第二个只读视图。
  Mutation proof includes a read-only second view of the stored value.
- 每份产物都记录所用的功能 ID 和入口。
  Record the feature ID and entry point used with every artifact.
- 报告无法走通的路径时，附上尝试过的命令和未满足的前提条件。
  Report an unreachable path with the attempted command and the unmet precondition.
- 不要把跳过的入口报告成已通过另一条路径验证。
  Do not report a skipped entry point as verified through a different path.

## 功能文件条目契约
## Feature entry contract

每个功能文件以 H1 标题开头，接一段描述用户可见行为的段落。之后严格按以下顺序使用四个 H2 小节。

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` 列出简短的 ID，每个行为一行。
   `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` 列出每一个用户入口。
   `How to get to it (user POV)` lists every user entry point.
3. `Driving it with <harness>` 以 `Preconditions:` 开头，使用带标签的要点，把每个用户操作与确切的命令和可观察的结果配成一对。
   `Driving it with <harness>` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` 列出可能浪费或让一次验证运行失效的陷阱。
   `Gotchas` lists traps that can waste or invalidate a verification run.

把实现细节挡在地图之外。只点名用户路径、稳定的句柄（handles）、必需状态、命令和可观察的证据。

Keep implementation details out of the map. Name only user paths, stable handles, required state, commands, and observable proof.

## 功能
## Features

- [创建笔记](./create-note.md) 覆盖浏览器与 CLI 的创建、取消、持久化和清理。
  [Create a note](./create-note.md) covers browser and CLI creation, cancellation, persistence, and cleanup.
- [搜索笔记](./search.md) 覆盖工具栏、键盘和 CLI 搜索，以及有匹配、空结果和清空查询三种状态。
  [Search notes](./search.md) covers toolbar, keyboard, and CLI search with matching, empty, and clear states.
