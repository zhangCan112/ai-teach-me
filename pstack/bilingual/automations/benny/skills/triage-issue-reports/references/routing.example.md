# 路由表示例
# Routing map example

把这份文件复制到 `.cursor/automations/benny/` 之外，例如放到 `.cursor/benny/routing.md`，并替换掉每一个占位符。让 `routing.map_path` 指向这份副本。包刷新绝不能覆盖它。

Copy this file outside `.cursor/automations/benny/`, for example to `.cursor/benny/routing.md`, and replace every placeholder. Point `routing.map_path` at the copy. Pack refreshes must not overwrite it.

分诊技能把这份文件当作数据。一条路由需要来自报告或追因的证据。仅有关键词匹配不够。

The triage skill treats this as data. A route needs evidence from the report or cause trace. A keyword match alone is not enough.

```yaml
routes:
  - name: "billing-example"
    match:
      product_areas:
        - "billing-area-placeholder"
      code_paths:
        - "billing-code-path-placeholder"
      error_signatures:
        - "billing-error-placeholder"
    destination:
      slack_channel: "billing-channel-placeholder"
      tracker_team: "billing-team-placeholder"
    owners:
      - "billing-owner-placeholder"
    allow_feature_owner_ping: false

  - name: "desktop-example"
    match:
      product_areas:
        - "desktop-area-placeholder"
      code_paths:
        - "desktop-code-path-placeholder"
      error_signatures:
        - "desktop-error-placeholder"
    destination:
      slack_channel: "desktop-channel-placeholder"
      tracker_team: "desktop-team-placeholder"
    owners:
      - "desktop-owner-placeholder"
    allow_feature_owner_ping: false

fallback:
  destination: ""
  owners: []
  allow_feature_owner_ping: false

ping_policy:
  default: "off"
  allow:
    - "configured-feature-owner"
    - "confirmed-regression-author"
  deny:
    - "broad-on-call-group"
    - "unverified-owner"
```

## 规则
## Rules

- 除非有一个团队接收所有未匹配的报告，否则把 `fallback.destination` 留空。
  Leave `fallback.destination` empty unless one team accepts all unmatched reports.
- 使用稳定的产品领域、代码路径和错误特征。
  Use stable product areas, code paths, and error signatures.
- 公开副本中不要包含私有数据。
  Do not include private data in a public copy.
- 不要把原始用户 ID 或频道 ID 粘贴到会公开的示例中。
  Do not paste raw user or channel IDs into an example that will be published.
- 在目标团队同意之前，功能负责人提醒保持关闭。
  Keep feature-owner pings off until the target team agrees to them.
- 转路由会告诉报告者该去哪里。自动化绝不跨频道转发。
  A reroute tells the reporter where to go. The automation never cross-posts.
