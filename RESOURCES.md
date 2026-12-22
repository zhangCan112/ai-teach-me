# DeepSeek Harness (dsh) Resources

## Knowledge

- [官方仓库 README（中文版）](https://github.com/deepseek-ai/deepseek-harness/blob/master/README.zh.md)
  运行入口、社区渠道、许可证。Use for: 安装运行方式与项目定位的第一手说明。
- [官方架构文档 docs/architecture（中文版）](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.zh.md)
  架构总纲：profile/bundle/patch 分层、核心子系统表、事件三域、turn flow、能力接缝。Use for: 几乎所有架构层面的论断。
- [Cordis Primer（中文版）](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-primer.zh.md)
  底层插件框架 Cordis 的五个核心概念与五种事件派发模式。Use for: 插件机制、waterfall 语义、loader 配置。
- [Cordis Tutorial（官方教程）](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/index.md)
  与 primer 对应的上手练习。Use for: 理论之后的动手环节。
- [论文: A Programming Paradigm for Spatiotemporal Composability (arXiv 2608.25512)](https://arxiv.org/abs/2608.25512)
  Cordis 设计哲学的原始出处。Use for: 理解"为什么这样设计"的理论根基。
- [官方文档站](https://deepseek-harness.github.io/deepseek-harness/)
  生成的 API / 服务 / 事件参考目录。Use for: 查具体服务与事件的签名。
- [配置目录 config-catalog.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/config-catalog.md)
  所有配置字段的生成目录。Use for: patch 与 profile 配置的权威字段表。
- [扩展手册 cookbook/extension-cookbook.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)
  功能→机制映射表，及加包/加工具/加适配器/加设置页的分步指南。Use for: 插件开发阶段。
- [安全说明 SAFETY.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.md)
  运行前须知。Use for: 沙箱与审批策略背景。

## Wisdom (Communities)

- [GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions)
  官方反馈与答疑主渠道。Use for: bug、设计疑问、与开发团队直接对话。
- [DeepSeek Harness Discord](https://discord.gg/4MrtZUhpxg)
  英文社区实时讨论。Use for: 快速问答、插件生态动向。
- [DeepSeek Harness 微信群 + 微信公众号](https://github.com/deepseek-ai/deepseek-harness/blob/master/README.zh.md)
  中文社区（入群问卷与公众号二维码见 README.zh.md）。Use for: 中文环境下的经验交流。
- [GitHub Topic: dsh-plugin](https://github.com/topics/dsh-plugin)
  官方插件仓库聚合话题。Use for: 找真实插件源码当范例。

## Gaps

- 尚未筛选出高质量的中文第三方深度解析文章（当前中文材料以官方翻译为主）
- 尚未找到对"agent harness 分类学"（对比 Claude Code / OpenCode 等）的严肃第三方分析，框架对比课需自建论据
- 论文 2608.25512 的精读笔记尚未整理，理论路线后期需要
