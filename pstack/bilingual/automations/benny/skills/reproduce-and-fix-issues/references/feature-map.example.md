# 功能地图示例
# Feature-map example

映射 Benny 可能复现的每一个面向用户的功能。驱动应用之前先阅读相关章节。这份地图保持在用户视角。内部实现和当前代码路径要在运行时发现，不要固化在这里。

Map every user-facing feature Benny may reproduce. Read the relevant section before driving the app. Keep this map at the user point of view. Discover internals and current code paths at runtime instead of freezing them here.

把本文件复制到 `.cursor/automations/benny/` 之外，例如放到 `.cursor/benny/feature-map.md`，并把 `control.feature_map_path` 设为该副本。自动化包刷新时不得覆盖它。

Copy this file outside `.cursor/automations/benny/`, for example to `.cursor/benny/feature-map.md`, and set `control.feature_map_path` to the copy. Pack refreshes must not overwrite it.

## 单功能模板
## Per-feature template

### `<feature name>`（功能名称）
### `<feature name>`

`<one-line user-visible purpose>`（一句话说明用户可见的用途）

`<one-line user-visible purpose>`

#### 用户如何到达该功能
#### How a user gets there

- 点击路径：`<screen> -> <menu, tab, or panel> -> <control>`
  Click path: `<screen> -> <menu, tab, or panel> -> <control>`
- 键盘快捷键：`<shortcut or none>`
  Keyboard shortcut: `<shortcut or none>`

#### 控制适配器如何驱动它
#### How the control adapter drives it

- 使用 `<adapter action>` 并传入 `<inputs>`，应得到 `<visible result>`。
  `<adapter action>` with `<inputs>` should `<visible result>`.
- 重置：`<how the adapter returns to a fresh state>`。
  Reset: `<how the adapter returns to a fresh state>`.

#### 稳定的选择器
#### Stable selectors

- `<role and accessible name>`（角色与无障碍名称）
  `<role and accessible name>`
- `<ARIA relationship>`（ARIA 关系）
  `<ARIA relationship>`
- `<data-component or purpose-named data attribute>`（`data-component` 或按用途命名的 data 属性）
  `<data-component or purpose-named data attribute>`

绝不使用生成的 CSS 或 StyleX 类名、动态哈希、子元素索引或脆弱的 DOM 位置。

Never use generated CSS or StyleX classes, dynamic hashes, child indexes, or brittle DOM position.

#### 要演练的状态
#### States to exercise

- 默认、悬停、focus-visible、激活、禁用
  Default, hover, focus-visible, active, disabled
- 加载中、空、错误
  Loading, empty, error
- 已选中、打开、展开
  Selected, open, expanded
- `<relevant feature-specific variants>`（相关的功能特有变体）
  `<relevant feature-specific variants>`

把不适用状态标记出来。

Mark states that do not apply.

#### 前置条件与设置
#### Preconditions and setup

- 认证：`<account state>`
  Auth: `<account state>`
- 数据：`<fixture>`
  Data: `<fixture>`
- 权限：`<role>`
  Permissions: `<role>`
- 标志：`<flag or none>`
  Flags: `<flag or none>`
- 服务：`<required availability>`
  Services: `<required availability>`

#### 证据与交叉核对
#### Evidence and cross-check

- 截图：`<app identity, feature, and discriminating state>`
  Screenshot: `<app identity, feature, and discriminating state>`
- 视频：`<entry path, interaction, and final state>`
  Video: `<entry path, interaction, and final state>`
- 交叉核对：`<read-only state or value that confirms the UI>`
  Cross-check: `<read-only state or value that confirms the UI>`

#### 坑（Gotchas）
#### Gotchas

- `<known dead end or wrong surface>`（已知的死路或错误的界面）
  `<known dead end or wrong surface>`
- `<safe environment translation>`（安全的环境转译）
  `<safe environment translation>`

## 虚构示例
## Fictional example

这些功能属于一个虚构的任务应用。它们只是示例，不是 Benny 必需的功能。

These features belong to a fictional task app. They are examples, not required Benny features.

### 登录
### Sign in

让用户进入任务应用。

Lets a user enter the task app.

#### 用户如何到达该功能
#### How a user gets there

- 打开应用并选择 `Sign in`。无快捷键。
  Open the app and choose `Sign in`. No shortcut.

#### 控制适配器如何驱动它
#### How the control adapter drives it

- `open_app`、`click Sign in`、`fill credentials` 和 `click Continue` 应打开条目列表。
  `open_app`, `click Sign in`, `fill credentials`, and `click Continue` should open the item list.
- 重置方式：退出登录并清除一次性会话。
  Reset by signing out and clearing the disposable session.

#### 稳定的选择器
#### Stable selectors

- 按钮 `Sign in`、文本框 `Email` 和 `Password`、`data-component="sign-in-form"`
  Button `Sign in`, textboxes `Email` and `Password`, `data-component="sign-in-form"`

#### 要演练的状态
#### States to exercise

- 默认、focus-visible、提交中、禁用、加载中、错误
  Default, focus-visible, submitting, disabled, loading, error

#### 前置条件与设置
#### Preconditions and setup

- 一次性账号和可用的认证服务
  Disposable account and available authentication service

#### 证据与交叉核对
#### Evidence and cross-check

- 录制从落地页到条目列表的过程。检查只读的会话状态。
  Record landing page through item list. Check read-only session state.

#### 坑（Gotchas）
#### Gotchas

- 营销页面是错误的界面。认证服务缺失属于阻塞。
  A marketing page is the wrong surface. A missing auth service is a block.

### 条目列表与详情
### Item list and detail

让用户浏览条目并打开其中一个。

Lets a user browse items and open one.

#### 用户如何到达该功能
#### How a user gets there

- 打开 `Items` 标签页，然后选择一行。
  Open the `Items` tab, then choose a row.

#### 控制适配器如何驱动它
#### How the control adapter drives it

- `select_tab Items` 和 `click <fixture item>` 应打开其详情。
  `select_tab Items` and `click <fixture item>` should open its detail.
- 重置方式：关闭详情并清除选中状态。
  Reset by closing the detail and clearing selection.

#### 稳定的选择器
#### Stable selectors

- 名为 `Items` 的标签页和列表、以夹具命名的行、`data-component="item-detail"`
  Tab and list named `Items`, fixture-named row, `data-component="item-detail"`

#### 要演练的状态
#### States to exercise

- 加载中、空、错误、已选中、打开、展开
  Loading, empty, error, selected, open, expanded

#### 前置条件与设置
#### Preconditions and setup

- 有名称的夹具条目、读权限、可用的条目服务
  Named fixture items, read permission, available item service

#### 证据与交叉核对
#### Evidence and cross-check

- 显示选中状态和匹配的详情标题。检查选中条目的 ID。
  Show selection and matching detail title. Check selected-item ID.

#### 坑（Gotchas）
#### Gotchas

- 搜索结果看起来可能相似，但走的是另一条路径。
  Search results may look similar but use a different path.

### 条目编辑器
### Item editor

让用户创建或编辑条目。

Lets a user create or edit an item.

#### 用户如何到达该功能
#### How a user gets there

- 从详情中选择 `Edit`，或从列表中选择 `New item`。
  Choose `Edit` from detail or `New item` from the list.

#### 控制适配器如何驱动它
#### How the control adapter drives it

- `click Edit`、`fill <field>` 和 `click Save` 应更新详情。
  `click Edit`, `fill <field>`, and `click Save` should update detail.
- 重置方式：恢复夹具。
  Reset by restoring the fixture.

#### 稳定的选择器
#### Stable selectors

- 按钮 `Edit`、`New item`、`Save`，表单 `Item editor`，与标签关联的字段
  Buttons `Edit`, `New item`, `Save`, form `Item editor`, label-linked fields

#### 要演练的状态
#### States to exercise

- 默认、focus-visible、有未保存改动、校验中、禁用、保存中、错误、成功
  Default, focus-visible, dirty, validating, disabled, saving, error, success

#### 前置条件与设置
#### Preconditions and setup

- 可编辑的夹具、写权限、可用的保存服务
  Editable fixture, write permission, available save service

#### 证据与交叉核对
#### Evidence and cross-check

- 通过更新后的详情显示字段改动。以只读方式检查存储的条目值。
  Show field change through updated detail. Check the stored item value read-only.

#### 坑（Gotchas）
#### Gotchas

- 不要注入表单状态。只读的详情字段不是编辑器。
  Do not inject form state. A read-only detail field is not the editor.

### 设置
### Settings

让用户更改个人偏好。

Lets a user change personal preferences.

#### 用户如何到达该功能
#### How a user gets there

- 打开个人资料菜单，然后选择 `Settings`。
  Open the profile menu, then choose `Settings`.

#### 控制适配器如何驱动它
#### How the control adapter drives it

- `open_menu Profile`、`click Settings` 和 `toggle <preference>` 应更新控件。
  `open_menu Profile`, `click Settings`, and `toggle <preference>` should update the control.
- 重置方式：恢复初始偏好。
  Reset by restoring the starting preference.

#### 稳定的选择器
#### Stable selectors

- 按钮 `Profile`、菜单项 `Settings`、区域 `Settings`、按用途命名的偏好属性
  Button `Profile`, menu item `Settings`, region `Settings`, purpose-named preference attribute

#### 要演练的状态
#### States to exercise

- 关闭、打开、已选中、focus-visible、禁用、加载中、错误
  Closed, open, selected, focus-visible, disabled, loading, error

#### 前置条件与设置
#### Preconditions and setup

- 已登录的测试账号、已知的偏好设置、可用的偏好服务
  Signed-in test account, known preferences, available preference service

#### 证据与交叉核对
#### Evidence and cross-check

- 显示菜单路径和最终控件状态。以只读方式检查偏好值。
  Show the menu path and final control state. Check the preference value read-only.

#### 坑（Gotchas）
#### Gotchas

- 操作系统设置是另一个界面。
  Operating-system settings are a different surface.

## 完整性检查清单
## Completeness checklist

- 每个可复现的面向用户功能都有一个章节。
  Every reproducible user-facing feature has a section.
- 每个章节都写明了用户路径、适配器动作和重置方式。
  Every section names a user path, adapter actions, and reset.
- 选择器使用角色、名称、ARIA、稳定的组件标记或按用途命名的属性。
  Selectors use roles, names, ARIA, stable component markers, or purpose-named attributes.
- 没有选择器使用生成的类名或 DOM 位置。
  No selector uses generated classes or DOM position.
- 相关的交互、加载、空、错误、已选中和展开状态都已覆盖。
  Relevant interaction, loading, empty, error, selected, and expanded states are covered.
- 认证、夹具、权限、标志和服务都有明确说明。
  Auth, fixtures, permissions, flags, and services are explicit.
- 截图、视频和底层交叉核对的要求都有明确说明。
  Screenshot, video, and underlying cross-check requirements are explicit.
- 错误界面、死路和安全的环境转译都已列出。
  Wrong surfaces, dead ends, and safe environment translations are listed.
- 实现细节留待运行时发现。
  Implementation details remain runtime discoveries.
