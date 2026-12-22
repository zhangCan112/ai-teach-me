### 发起 PR
### Opening a PR

其他每个剧本结束时都会调用本剧本。

Invoked at the end of every other playbook.

在从 trunk 拉出的 git worktree（工作树）里工作，不要把无关工作带进去。变基成一组小而可落地的提交。提交前对 diff 运行 `cursor-team-kit` 里的 `/deslop`。

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run `/deslop` from `cursor-team-kit` over the diff before commit.

标题：`type(scope): subject`；如果有某个真实符号承载了这次改动，就点出它的名字。正文：一份 40 行以内的一分钟简报，按顺序使用以下 `##` 标题，留空的省略：`## Why`、`## What changed`、`## Scope`、`## Tradeoffs`（只写评审者否则会追问的被否决备选方案）、`## Blast Radius`、`## Verification`。

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

后续 PR 按基础分支堆叠。PR 一律以就绪状态发起：用本次运行所用的 PR 工具并传 `draft: false`。没有这样的工具时，使用不带 `--draft` 的 `gh pr create`；当 Origin 的 CLI 能解析该仓库时，使用 `origin pr create --status open`。发起 PR 不会启动看护。

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.
