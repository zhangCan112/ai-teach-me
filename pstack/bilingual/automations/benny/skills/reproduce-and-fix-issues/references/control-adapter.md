# 控制适配器契约
# Control-adapter contract

Benny 并不知道如何启动或驱动每一个应用。用户必须为目标应用配置一个实现本契约的控制技能或适配器。

Benny does not know how to start or drive every app. The user must configure one control skill or adapter that implements this contract for the target app.

在 `control.skill_name` 中设置其技能名称。

Set its skill name in `control.skill_name`.

在 `control.feature_map_path` 中设置已完成的、面向用户的功能地图路径。把 [`feature-map.example.md`](./feature-map.example.md) 复制到 `.cursor/automations/benny/` 之外并填写，不要直接修改复制进来的示例。

Set the completed user-facing feature map path in `control.feature_map_path`. Copy and fill [`feature-map.example.md`](./feature-map.example.md) outside `.cursor/automations/benny/` instead of editing the copied example.

如果技能、功能地图或某项必需能力缺失、含糊或不完整，复现与修复工作必须失败关闭（fail closed）。

If the skill, feature map, or a required capability is absent, ambiguous, or incomplete, repro and fix work must fail closed.

## 必需能力
## Required capabilities

### 启动
### Bring up

在指定的测试环境中启动所请求的应用修订版本。

Start the requested app revision in the requested test environment.

输入：

Input:

- 仓库与修订版本
  Repository and revision
- 构建或启动模式
  Build or start mode
- 工作区、账号、夹具与功能状态要求
  Workspace, account, fixture, and feature-state requirements
- 产物目录
  Artifact directory
- 已完成功能地图的路径
  Completed feature-map path

返回：

Return:

- 会话标识符
  Session identifier
- 适配器如何确认应用与环境正确
  How the adapter confirmed the correct app and environment
- 稳定的应用标记
  Stable app markers
- 后续调用所需的运行中进程或目标详情
  Running process or target details needed by later calls
- 任何缺失的能力
  Any missing capability

适配器必须能把目标应用与相似的窗口、shell 或生产实例区分开。

The adapter must distinguish the target app from a similar window, shell, or production instance.

### 驱动 UI
### Drive UI

执行真实的用户动作：

Perform real user actions:

- 点击
  Click
- 输入
  Type
- 按键
  Press keys
- 滚动
  Scroll
- 拖拽
  Drag
- 调整大小
  Resize
- 通过应用控件导航
  Navigate through app controls

优先使用角色、标签和稳定的选择器。只有在刚截取新截图之后才使用坐标。

Prefer roles, labels, and stable selectors. Use coordinates only after a fresh screenshot.

返回每个动作及观察到的状态变化。

Return each action and the observed state change.

不要通过设置内部状态、调用隐藏的应用方法、直接写入存储或注入 DOM 改动来制造症状。

Do not set internal state, call hidden app methods, write directly to storage, or inject DOM changes to create the symptom.

### 驱动已映射的功能与状态
### Drive mapped features and states

驱动应用之前，先阅读相关的功能地图章节。

Read the relevant feature-map section before driving the app.

适配器必须提供以下途径：

The adapter must expose ways to:

- 通过用户可见的路径导航到每个已映射的功能。
  Navigate every mapped feature through the user-visible path.
- 调用该功能下列出的适配器动作名称。
  Invoke the adapter action names listed for that feature.
- 在适用时与默认、悬停、focus-visible、激活、禁用、加载中、空、错误、已选中、打开、展开以及功能特有状态交互。
  Interact with default, hover, focus-visible, active, disabled, loading, empty, error, selected, open, expanded, and feature-specific states when they apply.
- 通过安全的夹具数据、权限、标志、服务响应或受支持的测试控件来布置状态。
  Arrange a state through safe fixture data, permissions, flags, service responses, or supported test controls.
- 重置该功能，以便进行第二次独立的复现尝试。
  Reset the feature for a second independent repro attempt.
- 采集功能地图中指明的截图、视频和只读交叉核对。
  Capture the screenshot, video, and read-only cross-check named by the feature map.

使用角色、无障碍名称、ARIA 关系、稳定的组件标记和按用途命名的 data 属性。绝不使用生成的 CSS 或 StyleX 类名、动态哈希、子元素索引或脆弱的 DOM 位置。

Use roles, accessible names, ARIA relationships, stable component markers, and purpose-named data attributes. Never use generated CSS or StyleX classes, dynamic hashes, child indexes, or brittle DOM position.

布置前置条件不等于允许注入所报告的症状。复现本身仍必须来自真实的用户交互。

Arranging a precondition is not permission to inject the reported symptom. The repro itself must still come from real user interaction.

### 检查状态
### Inspect state

读取状态，以确认 UI 显示的内容。

Read state to confirm what the UI shows.

示例：

Examples:

- 无障碍树
  Accessibility tree
- DOM 或视图层级
  DOM or view hierarchy
- 进程状态
  Process state
- 本地日志
  Local logs
- 网络请求状态
  Network request status
- 应用暴露的调试状态
  App-exposed debug state

检查是只读的。如果某个查询会改变状态，它属于 `drive UI`，且必须代表真实的用户动作。

Inspection is read-only. If a query changes state, it belongs in `drive UI` and must represent a real user action.

### 截图
### Screenshot

把当前应用状态截取到指定的路径。

Capture the current app state to a requested path.

返回：

Return:

- 文件路径
  File path
- 截取时间
  Capture time
- 应用标记或窗口标题
  App marker or window title
- 应可见内容的简短描述
  Short description of what should be visible

截图必须显示足够的应用外框（app chrome），以证明被测的是正确的应用。

The screenshot must show enough app chrome to prove that the correct app is under test.

### 录屏
### Recording

围绕完整的复现路径开始和停止屏幕录制。

Start and stop a screen recording around the full repro path.

返回：

Return:

- 文件路径
  File path
- 开始与停止时间
  Start and stop times
- 录制的窗口或区域
  Captured window or region
- 是否省略了音频或敏感浮层
  Whether audio or sensitive overlays were omitted

录屏必须显示区分性的最终状态，而不只是设置过程或加载画面。

The recording must show the discriminating final state, not only setup or a loading screen.

### 清理
### Cleanup

停止适配器创建的进程和会话。

Stop processes and sessions created by the adapter.

移除一次性内容：

Remove disposable:

- 浏览器或应用配置文件
  Browser or app profiles
- 临时工作区
  Temporary workspaces
- 由适配器创建的测试账号或夹具
  Test accounts or fixtures when the adapter created them
- 调试端口与隧道
  Debug ports and tunnels
- 超过保留窗口的采集文件
  Captures past their retention window

返回哪些内容已停止、已移除、已保留，或留给人处理。

Return what was stopped, removed, retained, or left for a person.

清理不得删除用户的工作成果。

Cleanup must not delete user work.

## 适配器行为
## Adapter behavior

适配器必须：

The adapter must:

- 在复现开始前报告能力。
  Report capabilities before the repro starts.
- 报告它能驱动哪些功能地图章节、哪些被阻塞。
  Report which feature-map sections it can drive and which are blocked.
- 基线与补丁构建使用相同的环境输入。
  Use the same environment inputs for baseline and patched builds.
- 把启动失败如实暴露为失败。
  Surface startup failures as failures.
- 限制重试次数。
  Bound retries.
- 不让密钥进入日志和产物。
  Keep secrets out of logs and artifacts.
- 把采集文件放在仓库之外。
  Keep captures outside the repository.
- 支持在两次复现尝试之间使用全新或已重置的状态。
  Support a fresh or reset state between the two repro attempts.
- 除非用户明确配置了安全的测试动作，否则避免改动生产环境。
  Avoid production changes unless the user explicitly configured a safe test action.

## 环境转译
## Environment translation

在宣布环境阻塞之前，先用不含平台专属名词的方式重述缺陷，并自问：同样的行为能否在可用环境中安全地测试？

Before declaring an environment block, restate the defect without platform-specific nouns and ask whether the same behavior can be tested safely in the available environment.

示例：

Examples:

- 指定的浏览器可能泛指任意外部浏览器。
  A named browser may mean any external browser.
- 指定的按键可能指配置的快捷键。
  A named key may mean the configured shortcut.
- 指定的远程主机可能指延迟或断开连接的远程目标。
  A named remote host may mean a delayed or disconnected remote target.

只有当转译后的尝试测试的是同一底层行为时，才使用它。把它标注为转译证据。当缺失的环境本身就是缺陷的一部分时，不要称它为精确复现。

Use a translated attempt only when it tests the same underlying behavior. Label it as translated evidence. Do not call it an exact repro when the missing environment is part of the defect.

硬件提示、操作系统权限对话框、仅限设备的 API 以及无法获得的账号状态可能是真正的阻塞。

Hardware prompts, operating-system permission dialogs, device-only APIs, and unavailable account states may be real blocks.

## 设置检查
## Setup check

启用复现自动化之前，先运行一次无害的适配器检查：

Before enabling the repro automation, run one harmless adapter check:

1. 启动应用。
   Bring up the app.
2. 确认稳定的应用标记。
   Confirm the stable app marker.
3. 加载一个已完成的功能地图章节。
   Load one completed feature-map section.
4. 沿该功能的用户路径导航过去。
   Navigate to that feature through its user path.
5. 通过已映射的适配器动作演练一个一次性状态。
   Exercise one disposable state through mapped adapter actions.
6. 检查由此得到的状态。
   Inspect the resulting state.
7. 截取一张屏幕截图。
   Capture a screenshot.
8. 录制一段短视频。
   Record a short clip.
9. 清理。
   Clean up.

只有九步全部成功，且不涉及任何源频道 Slack 发帖时，才启用复现工作。

Enable repro work only when all nine steps succeed and no source-channel Slack post is involved.
