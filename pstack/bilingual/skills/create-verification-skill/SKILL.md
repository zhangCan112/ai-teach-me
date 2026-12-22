---
name: create-verification-skill
description: "Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform. Use for /create-verification-skill, \"make a control skill for this repo\", or when a project has no scripted way to prove UI/CLI/service behavior."
# description（中文）：生成一个项目本地的验证技能，像用户那样驱动你的应用——不限语言、框架或平台。用于 /create-verification-skill、“为这个仓库做一个控制技能”，或项目还没有脚本化方式来证明 UI/CLI/服务行为时。
disable-model-invocation: true
---

# 创建验证技能
# Create a verification skill

每个正经项目都需要一种脚本化方式来驱动真实应用并证明行为：启动它，像用户那样走一遍功能，并采集证据。本技能把这件事生成为一个贴合该仓库的项目本地技能（`.cursor/skills/verify-<app>/`）。你是在为下一个 agent 编写生成器的产物，而不是为人类：它会在任务中途、毫无准备的情况下，被一个从未见过该应用的 agent 读到。

Every serious project needs a scripted way to drive the real app and prove behavior: launch it, exercise a feature the way a user would, and capture evidence. This skill generates that as a project-local skill (`.cursor/skills/verify-<app>/`) tailored to the repo. You write the generator's output for the next agent, not for a human: it will be read cold, mid-task, by an agent that has never seen the app.

## 1. 访谈仓库，而不是用户
## 1. Interview the repo, not the user

这些问题从代码库里找答案，只向用户询问你观察不到的事：

Answer these from the codebase and only ask the user what you cannot observe:

- **接触面（Surface）：** 用户实际接触的是什么？Web UI、CLI/TUI、桌面应用、API、移动应用、库？一个仓库可以有多个；选主要的那一个，并记下其余的。
  **Surface:** what does a user actually touch? A web UI, a CLI/TUI, a desktop app, an API, a mobile app, a library? A repo can have several; pick the primary one and note the rest.
- **运行（Run）：** 应用在本地如何启动？优先使用仓库自己文档里的开发命令（package scripts、Makefile、README quickstart）。记下端口、环境变量、种子数据、鉴权。
  **Run:** how does the app start locally? Prefer the repo's own documented dev command (package scripts, Makefile, README quickstart). Note ports, env vars, seed data, auth.
- **驱动（Drive）：** agent 怎样才能以编程方式与它交互？先找现成的 harness——Playwright/Cypress 用例、expect 脚本、PTY 辅助工具、可用 curl 访问的端点、调试端口。然后才选通用配方：Web 和 Electron 用浏览器/CDP，CLI/TUI 用 tmux/PTY harness，服务用纯 HTTP。
  **Drive:** how can an agent interact with it programmatically? Existing harnesses first — Playwright/Cypress specs, expect scripts, PTY helpers, curl-able endpoints, a debug port. Only then pick a generic recipe: browser/CDP for web and Electron, a tmux/PTY harness for CLI/TUI, plain HTTP for services.
- **观察（Observe）：** 可以采集哪些证据？截图、终端转录本、响应体、日志、退出码、数据库状态。
  **Observe:** what evidence can be captured? Screenshots, terminal transcripts, response bodies, logs, exit codes, DB state.
- **隔离（Isolate）：** 能否并排运行两个实例（端口、数据目录、配置文件）？如果不能，就在生成的技能里说明：拒绝同时驱动一个共享实例，好过弄坏用户的会话。
  **Isolate:** can two instances run side by side (ports, data dirs, profiles)? If not, say so in the generated skill: refusing to double-drive a shared instance beats corrupting the user's session.

如果 checkout（工作副本）按原样无法构建或启动，先生修好（或精确报告问题）再生成；照着一个坏的基线写出的技能只会教错步骤。如果某个无关的缺失资源挡住了启动（API 根本不提供的静态目录、一份示例配置），生成的技能可以创建它，明确标记为验证脚手架，并在清理时移除。

If the checkout doesn't build or start as-is, fix that first (or report it precisely) before generating; a skill written against a broken base teaches wrong steps. When an irrelevant missing asset blocks startup (a static dir the API never serves, a sample config), the generated skill may create it, clearly marked as verification scaffolding, and remove it in cleanup.

## 2. 生成技能
## 2. Generate the skill

编写 `.cursor/skills/verify-<app>/SKILL.md`，带上 YAML frontmatter（`name: verify-<app>`，以及一个写明应用名称、接触面、何时该用它的 `description`——没有 frontmatter 技能永远不会注册），并包含以下小节，每一节都落在访谈实际发现的事实上（不留下任何占位符）：

Write `.cursor/skills/verify-<app>/SKILL.md` with YAML frontmatter (`name: verify-<app>` and a `description` that names the app, the surface, and when to reach for it — without frontmatter the skill never registers) and these sections, each grounded in what the interview actually found (no placeholders left):

- **启动（Launch）：** 为验证启动应用的准确命令，以及如何判断已就绪（一行日志、一个提示符）。启动必须能从空数据目录到达可用状态，包括完成所有迁移和种子数据。就绪意味着可用，而不只是进程有响应。数据库健康检查可能通过了，初始化脚本却还在跑。要包含收尾拆除。对于短命的 CLI 或 TUI，没有要保持存活的服务器：启动指构建一次二进制（或安装依赖），然后每次驱动都在各自隔离的 PTY 或 tmux 会话里开始。
  **Launch:** the exact command that starts the app for verification, and how to tell it's ready (a log line, a prompt). Launch must reach a usable state from an empty data dir, including any migrations and seed data. Ready means usable, not just that a process answers. A database health check can pass while its init scripts are still running. Include teardown. For a short-lived CLI or TUI there is no server to keep alive: launch means build the binary (or install deps) once, then start each drive in its own isolated PTY or tmux session.
- **体检（Doctor）：** 一个只读检查，回答“这个实例值得驱动吗？”——进程已起、版本/构建正确、端口归我们所有、鉴权有效。只要有任何地方看着不对，agent 先跑这个。
  **Doctor:** one read-only check that answers "is this instance worth driving?" — process up, right version/build, port owned by us, auth valid. An agent runs this first whenever anything looks off.
- **驱动（Drive）：** 用本仓库真实的 selector/命令写出的 harness 配方，而不是示例。优先用稳定的句柄（ARIA 标签、data 属性、提示字符串、路由路径），而不是坐标和 Tab 顺序。
  **Drive:** the harness recipe with real selectors/commands from this repo, not examples. Prefer stable handles (ARIA labels, data attributes, prompt strings, route paths) over coordinates and tab order.
- **证据（Evidence）：** 为证明采集什么、放在哪里。写明证明标准：走真实的用户路径，而不是内部 setter 或仅测试用的端点；采集动作和结果状态，而不只是最后一屏；在可见内容之外验证副作用（写入的文件、插入的行、发出的消息）；只有在生产边界已经隔离了外部系统的地方才用 mock。当安全路径是 dry-run 或测试模式时，通过观察（文件、网络、git refs）验证它实际跳过了什么，而不是相信它的名字：有些 dry-run 照样访问网络或打开浏览器。
  **Evidence:** what to capture for a proof and where it goes. State the proof standards: exercise the real user path, not internal setters or test-only endpoints; capture the action and the resulting state, not just the final screen; verify side effects (files written, rows inserted, messages sent) alongside what's visible; mocks only where a production boundary already isolates the external system. When the safe path is a dry-run or test mode, verify what it actually skips by observing (files, network, git refs) rather than trusting its name: some dry-runs still touch the network or open a browser.
- **清理（Cleanup）：** 如何拆除本次运行创建的实例。绝不按进程名 kill；只 kill 你自己启动的。清理移除实例和临时状态，绝不移除证据：证明产物在拆除后仍然存在，放在技能指定的位置。
  **Cleanup:** how to tear down instances the run created. Never kill by process name; kill what you started. Cleanup removes instances and scratch state, never the evidence: proof artifacts survive the teardown, in a location the skill names.
- **辅助脚本（Helpers）：** 技能附带的任何脚本都必须可执行，并且调用方式写在技能正文里。需要读者逆向才能搞懂的辅助脚本不算辅助脚本。
  **Helpers:** any script the skill ships is executable and its invocation is shown in the skill body. A helper the reader has to reverse-engineer is not a helper.

## 3. 初始化功能地图
## 3. Seed the feature map

创建 `.cursor/skills/verify-<app>/features/README.md`，再为每个你能识别出的面向用户的功能建一个文件（起步瞄准前 3-5 个，从路由、命令、菜单或文档里找）。照 [`references/feature-map-example/`](references/feature-map-example/) 的样子来：一份 README 索引，每个功能一个文件。每个文件都从用户的视角回答：这个功能是什么、怎么到达、如何用 harness 驱动它、什么可观察的终态能证明它可用。四个 H2 是 `Sub-features`、`How to get to it (user POV)`、`Driving it with <harness>` 和 `Gotchas`。如果种子数据缺少某条用户旅程所需的前置条件，该旅程就报告失败，原因写进对应功能的 `Gotchas`。绝不要为了让旅程通过而弱化它。功能地图是仓库持续维护的验证来源；当地图列出了其他入口时，只驱动一个顺手的入口的证明是不完整的。

Create `.cursor/skills/verify-<app>/features/README.md` plus one file per user-facing feature you can identify (aim for the top 3-5 to start, from routes, commands, menus, or docs). Follow the shape in [`references/feature-map-example/`](references/feature-map-example/), with a README index and one file per feature. Each file answers, from the user's point of view: what the feature is, how to reach it, how to drive it with the harness, and what observable end state proves it works. The four H2s are `Sub-features`, `How to get to it (user POV)`, `Driving it with <harness>`, and `Gotchas`. If the seed data lacks a precondition that a journey needs, the journey reports a failure and the reason goes in that feature's `Gotchas`. Never weaken the journey to make it pass. The map is the repo's maintained verification source; a proof that drives one convenient entry point is incomplete when the map lists others.

## 4. 交付前证明生成的技能可用
## 4. Prove the generated skill before handing it over

把技能自己的说明端到端跑一遍：启动、体检、驱动**一个**地图上的功能（一个就够；地图的存在是为了让后续运行能覆盖其余功能）、采集证据、清理。清理之后，确认证据仍存在于指定的位置——吃掉证明的清理在这一步就是失败。修好失败之处，而且每一轮失败的迭代之后也要跑生成的清理步骤，免得失败的尝试把进程和端口遗留在那里。从未被执行过的生成技能只是草稿，不是交付物。如果你是在真实目标的替身里完成的证明（用容器代替全新 VM，用本地栈代替远端栈），列出替身做了而真实目标不会做的每一个准备步骤。在真实目标上跑一次覆盖它们之前，这些步骤都算未验证。

Run its own instructions end to end once: launch, doctor, drive ONE mapped feature (one is enough; the map exists so later runs can cover the rest), capture evidence, clean up. After cleanup, confirm the evidence still exists at the named location — a cleanup that eats the proof fails this step. Fix what fails, and run the generated cleanup after every failed iteration too, so broken attempts don't strand processes and ports. A generated skill that was never executed is a draft, not a deliverable. If you proved it in a stand-in for the real target (a container in place of a fresh VM, a local stack in place of a remote one), list every setup step the stand-in did that the target will not. Those steps stay unverified until a run on the real target covers them.

## 5. 提供维护循环
## 5. Offer the maintenance loop

向用户指明 `/maintain-verification-skill`，用于在应用变化时让功能地图保持诚实。只有用户主动问起时，才建议维护节奏。

Point the user at `/maintain-verification-skill` for keeping the map honest as the app changes. Suggest a cadence only if they ask.
