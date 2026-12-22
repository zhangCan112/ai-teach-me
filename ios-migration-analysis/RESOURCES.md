# iOS 代码迁移分析 Resources

以下资源均于 2026-11 验证可访问。方法论优先取一手来源（原作者/原公司工程博客/官方文档）。

## Knowledge

### 方法论根基（迁移分析通用）

- [Article: "Strangler Fig" — Martin Fowler (2024 修订版)](https://martinfowler.com/bliki/StranglerFigApplication.html)
  绞杀者模式原产地。核心增量现代化框架：四个高层活动（明确结果 → 拆分问题 → 交付局部 → 组织变革）、seam、过渡架构（transitional architecture）、Conway 定律警示。Use for: 增量迁移的第一性原理。
- [Bliki: "Legacy Seam" — Martin Fowler (2024-01)](https://martinfowler.com/bliki/LegacySeam.html)
  接缝（seam）与启用点（enabling point）的权威表述；接缝三大用途：可测、可观测、可迁移——"可迁移是接缝最有价值的用途"。Use for: 第 3 课核心概念的一手出处；说服团队"先建缝再迁移"。
- [Article: "Patterns of Legacy Displacement" — Cartwright / Horn / Lewis (2024-03)](https://martinfowler.com/articles/patterns-legacy-displacement/)
  增量替换 legacy 的模式目录：技术接缝 vs 业务接缝的配合（中间件替换全案例）、Feature Parity 陷阱、动机分类（"新技术本身不构成理由"）、组织维度。Use for: 共存期过渡架构的模式选型；验收谈判（对等性陷阱）。子模式页：[Branch by Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) · [Event Interception](https://martinfowler.com/articles/patterns-legacy-displacement/event-interception.html) · [Feature Parity](https://martinfowler.com/articles/patterns-legacy-displacement/feature-parity.html)。
- [Book: _Working Effectively with Legacy Code_ — Michael C. Feathers (Prentice Hall, 2004)](https://www.informit.com/store/working-effectively-with-legacy-code-9780131177055)
  遗留代码方法论圣经。"legacy code == code without tests"、seam（不改此地代码而改变行为的接缝）、characterization test（特征测试）。Use for: 迁移前的安全网工程。[官方免费样章 PDF（含 seam 一章）](http://ptgmedia.pearsoncmg.com/images/9780131177055/samplepages/0131177052.pdf)
- [Article: "Is High Quality Software Worth the Cost?" — Martin Fowler (2019, 2024 增补)](https://martinfowler.com/articles/is-quality-worth-cost.html)
  内部质量的经济论证原产地：道德论证预设"质量有成本"先输一半；cruft 抬高后续变更单价，高质量软件的成本为负。2024 增补引 Tornhill & Borg 研究（arXiv:2203.04374）：低质量代码修复耗时 2 倍以上、缺陷密度 15 倍。Use for: 管理层摘要的论证口径（第 8 课）。
- [Guide: "Strangler fig pattern" — AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/strangler-fig.html)
  把绞杀者模式提炼为 Transform → Coexist → Eliminate 三步，并明确列出**何时不该用**（小系统、低复杂度直接重写更划算）。Use for: 重写 vs 增量的边界判断。
- [Reference: "Strangler Fig Pattern" — Microsoft Azure Architecture Center](https://learn.microsoft.com/azure/architecture/patterns/strangler)
  模式的工程化表述：façade 路由、新旧共享数据、何时保留 façade。Use for: 与非 iOS 干系人（后端/架构评审）沟通时的通用语言。

### 盘点与行为代码分析（现状地图工具链）

- [Book: _Your Code as a Crime Scene_, 2nd ed. — Adam Tornhill (Pragmatic Bookshelf, 2024)](https://pragprog.com/titles/atcrime2/your-code-as-a-crime-scene-second-edition/)
  热区（churn × 复杂度）、时间耦合（change coupling）、组织度量（truck factor）的方法论原产地。Use for: 现状地图中"变更热区"维度的理论与案例。
- [Article: "Code as a Crime Scene" — Adam Tornhill (2013)](https://www.adamtornhill.com/articles/crimescene/codeascrimescene.htm)
  免费原始文章，书的起点。Use for: 快速入门行为代码分析。
- [Talk: "Treat Your Code as a Crime Scene" — USENIX SREcon 2024（免费幻灯片 PDF）](https://www.usenix.org/system/files/srecon24emea_slides-tornhill.pdf)
  十年案例沉淀后的最新表述，含组织度量与低 truck factor 风险。Use for: 精读推荐与管理者沟通素材。
- [Tool: Code Maat — adamtornhill/code-maat (GitHub, 开源)](https://github.com/adamtornhill/code-maat)
  git 历史批量分析（耦合、作者、知识分布）。Use for: 全库级时间耦合分析。商业替代：[CodeScene](https://codescene.com/)。
- [Tool: Periphery — Swift 死代码检测（2026-08 归档，社区分支维护中）](https://forums.swift.org/t/periphery-unused-code-detector-community-maintained-fork-now-available/90283)
  原仓库 peripheryapp/periphery 已归档；社区分支 `tiny-earth-moon/periphery` 修复工具链兼容；作者的商业续作见 [periphery.pro](https://periphery.pro/)。Use for: 盘点阶段的死代码/死依赖清单。
- [Docs: "tuist graph" — Tuist CLI](https://tuist.dev/en/docs/cli/graph)
  模块依赖图输出（dot/json/png/svg），`--algorithm circo` 查循环依赖。Use for: 依赖图维度；JSON 可喂自研脚本。

### 测试与安全网（共存期工程）

- [Tool: swift-snapshot-testing — Point-Free（1.19.x，活跃维护）](https://github.com/pointfreeco/swift-snapshot-testing)
  "任何值、任何格式、任何平台"的快照测试：视图图像快照 + ViewModel 状态 JSON 快照 + 网络报文 golden master。Use for: 特征测试的技术载体（第 5 课）。
- [Article: "Characterization Tests: Safe Refactoring of Legacy Code" — HelpMeTest (2026)](https://helpmetest.com/blog/tdd-refactoring-characterization-tests/)
  Feathers 特征测试的现代化实践表述：golden master 模式、先锁后改、清完替换。Use for: 特征测试写法的实务补强。
- [Article: "SwiftUI or UIKit: choose the boundary, not a winner" — DEVSFLOW (2026)](https://www.devsflow.ca/blog/swiftui-vs-uikit.html)
  "目标是对的边界，不是 100%"；新页面默认新栈、存量页按维护周期迁、复杂页逐个评估的三段式策略。Use for: 共存期全局规则的业界表述。

### iOS 实战案例（同语言、换框架、改组织结构）



- [Case study: "Unlocking SwiftUI at Airbnb" — Bryn Bodayle, Airbnb Engineering (2023)](https://medium.com/airbnb-engineering/unlocking-swiftui-at-airbnb-ea58f50cde49)
  Epoxy/UIKit → SwiftUI 的教科书案例：三阶段计划（叶子组件 → 整页 → 导航）、6 倍代码量缩减、性能实验先行去风险、工程师调研验证。Use for: 框架迁移的分阶段策略与证据采集。
- [Case study: "Understanding and Improving SwiftUI Performance" — Airbnb (2025)](https://airbnb.tech/mobile/understanding-and-improving-swiftui-performance)
  迁移后规模化阶段的性能治理：view diffing、@Equatable 宏、复杂度 lint。Use for: 迁移后的质量门禁与度量设计。
- [Case study: "How Tripadvisor Migrated to The Composable Architecture" — InfoQ (2025)](https://www.infoq.com/news/2025/06/tripadvisor-tca-migration)
  MVVM-C → TCA 的架构模式迁移实例（导航痛点驱动）。Use for: 架构模式类迁移（非 UI 框架类）的分析参照。
- [Case study: "XcodeGen and the quest to modularize the Wealthfront iOS app" — Wealthfront Engineering (2026)](https://eng.wealthfront.com/2026/03/02/xcodegen-and-the-quest-to-modularize-the-wealthfront-ios-app/)
  10 年金融 App、2000 文件、15 工程师的模块化迁移：评估 vertical/horizontal/hybrid 三种模块化路线后选 hybrid，本地 SPM 包 + 编译器强制边界。Use for: 组织结构类迁移（巨石→模块化）的路线评估。
- [Case study: "Scaling a Mature iOS Codebase with Tuist" — Asana](https://asana.com/inside-asana/scaling-a-mature-ios-codebase-with-tuist)
  30 万行单 target → 多模块：工具选型（Xcode 原生/SPM/Bazel/Tuist）的评估过程与迁移风险控制。Use for: 构建工具链迁移决策。
- [Case study: "App Modularization at Wayfair" — Wayfair Tech Blog (2021)](https://www.aboutwayfair.com/tech-blog/app-modularization-at-wayfair-how-we-unlocked-our-code-and-android-and-ios-teams-at-scale)
  大规模模块化的**反面教训**：共享 utils 模块与集中网络模型模块成为耦合灾难。Use for: 目标模块边界的反模式清单。
- [Article: "Modular iOS apps with Swift Package Manager: real boundaries, real build times" — Vedran Burojevic (2026)](https://vburojevic.dev/blog/modular-ios-apps-spm)
  SPM 模块化的务实军规：依赖图必须"一分钟讲得清"、最小重建面、边界交租、度量先于假设。Use for: 模块边界评审标准。
- [Docs: "The Modular Architecture (TMA)" — Tuist（前身 µFeatures）](https://tuist.dev/en/docs/guides/features/projects/tma-architecture)
  接口/实现分离的模块化正统表述：feature 模块 = Source / Interface / Tests / Testing / Example 五 target；模块间只依赖 Interface。Use for: 解 feature 间循环依赖的模式出处（Asana 采用的同款思路）。

### 架构范式迁移专项（MVC → MVVM / TCA）

- [Case study (primary): "The evolution of native engineering at Tripadvisor: Part 1" — Benoit Sarrazin, Tripadvisor Tech (2025-05)](https://medium.com/tripadvisor/the-evolution-of-native-engineering-at-tripadvisor-part-1-577cc0e36ec8)
  MVVM-C → TCA 的一手源（InfoQ 那条是转述）：导航熵/coordinator 锁死 UIKit 的痛点结构、七条选型需求清单、三阶段落地（教育地基/叶到根/导航整合）、action-first→state-first 心智翻转、TestStore、代码量减 15–30%。Use for: 范式迁移的全链路分析参照（第 6 课主源）。续篇 [Part 3](https://medium.com/tripadvisor/the-evolution-of-native-engineering-at-tripadvisor-part-3-design-system-flexible-framework-ebf9f27e62be)（2025-12）讲 SDUI 框架与 TCA 集成。
- [Discussion: "Migrating from Services based architecture to TCA" — Stephen Celis 答疑, TCA #3676 (2025-05)](https://github.com/pointfreeco/swift-composable-architecture/discussions/3676)
  作者权威口径：services 的 TCA 对应物是依赖层（swift-dependencies + @Dependency）；reducer 按屏拆；dependency 可访问 dependency。Use for: 依赖层设计与存量 services 层的去向。
- [Discussion: "TCA showcase" — TCA #1145 (2022-06)](https://github.com/pointfreeco/swift-composable-architecture/discussions/1145)
  正反证词同帖：「从叶子节点和新功能开始向内迁」的实践证词；也有团队评估后自写 ~200 行状态机 + VIPER 而弃 TCA（30–40% 代码才用于 feature、线程纪律、学习曲线）。Use for: 选型的双向证据；「TCA 何时过度」。
- [Discussion: "Thoughts on partially adopting the architecture" — TCA #523 (2021)](https://github.com/pointfreeco/swift-composable-architecture/discussions/523)
  部分采用证词：feature 重写成 TCA 后用 Store 桥接回旧 App（旧代码 send Action）。同款思路见 [#352](https://github.com/pointfreeco/swift-composable-architecture/discussions/352)（ReSync→TCA 的同步桥，作者亲自用过）。Use for: 范式迁移的桥接做法（第 6 课 §1 的 Store 桥）。
- [Book: *App Architecture* — Chris Eidhof / Matt Gallagher / Florian Kugler, objc.io](https://www.objc.io/books/app-architecture/)
  五种模式横评的原始出处（MVC / MVVM-C / MVC+VS / MAVB / TEA）。关键判据：「MVVM-C 的导航与交互逻辑覆盖远弱于展示逻辑」（Gallagher）；TEA 一章是 TCA 的思想直系。样例代码：[objcio/app-architecture](https://github.com/objcio/app-architecture)。Use for: 范式选型的一手横评参照。
- [Article: "Hard Deprecations and Soft Landings with SwiftPM Traits" — Point-Free (2026-03)](https://www.pointfree.co/blog/posts/203-hard-deprecations-and-soft-landings-with-swiftpm-traits)
  TCA 2.0 前的渐进弃用机制：1.25 起 `ComposableArchitecture2Deprecations` trait 软/硬弃用开关（Effect→EffectOf、onChange 新形态等），把「准备 2.0」拆成日常 PR。Use for: 上游演进风险的治理工具（选第三方架构的新型风险条目）。
- [Article: "Macro Bonanza: Dependencies" — Point-Free (2023-11)](https://www.pointfree.co/blog/posts/120-macro-bonanza-dependencies)
  @DependencyClient 宏：struct-of-closures 依赖设计、unimplemented 默认值=穷尽测试（漏 mock 直接红灯）、参数标签与跨模块初始化器生成。Use for: 依赖层设计（第 6 课 §4）。
- [Discussion: "Estimate on v2.0" — TCA #3896 (2026)](https://github.com/pointfreeco/swift-composable-architecture/discussions/3896)
  TCA 2.0 时间线最新口径：2026-04 作者称「几乎肯定今年」、私测中；2026-07 仍「无可奉告」。当前稳定线 1.26.x。Use for: 选型评估时上游版本风险的时效性佐证。
- [Article: "The Composable Architecture: My 3 Year Experience" — Rod Schmidt (2024-04)](https://rodschmidt.com/posts/composable-architecture-experience/)
  组织摩擦的一手复盘：8 团队共用一 App 被 SPM 锁同一 TCA 版本、全员同步升级；iOS 15 支持义务卡住 Observation 迁移。Use for: 学习曲线与组织成本进风险登记册的证据。

### Apple 官方立场（增量采用的合法性来源）

- [Doc: SwiftUI — "Adopt SwiftUI at your own pace" — Apple](https://developer.apple.com/swiftui)
  Apple 官方：SwiftUI 与 UIKit/AppKit 设计为共存，可增量采用。Use for: 说服管理层的官方背书。
- [Doc: "Migrating to the SwiftUI life cycle" — Apple](https://developer.apple.com/documentation/swiftui/migrating-to-the-swiftui-life-cycle)
  入口点/生命周期迁移的官方操作步骤。Use for: 共存期工程细节。
- [Video: "Use SwiftUI with AppKit and UIKit" — WWDC26 Session 272](https://developer.apple.com/videos/play/wwdc2026/272/)
  Apple 自己的产品（Logic Pro、Xcode）如何增量采用 SwiftUI；Observation 框架联动 UIKit。Use for: 互操作与共存期的最新官方做法。

## Wisdom (Communities)

- [iOS Dev Weekly — Dave Verwer](https://iosdevweekly.com)
  高信号周报，常有大厂架构迁移的深度文章。Use for: 追踪业界迁移案例。
- [Swift Forums](https://forums.swift.org)
  官方论坛，演进提案与生态讨论。Use for: 工具链/框架方向的前瞻判断。
- [swift-composable-architecture GitHub Discussions](https://github.com/pointfreeco/swift-composable-architecture/discussions)
  TCA 作者亲自答疑，多个真实迁移线程（如 #1145、#3676）。Use for: TCA 迁移的具体疑问。
- [r/iOSProgramming](https://www.reddit.com/r/iOSProgramming/)
  中型社区，架构迁移帖的实战反馈。Use for: 匿名经验与踩坑样本。

## Gaps

- ~~尚无"迁移评估报告"的公开模板范本~~ → 已自建：[reference/0003-migration-assessment-report-template.html](reference/0003-migration-assessment-report-template.html)（第 8 课产出，含每节填写提示与"填好的标准"）。
- 中文一手案例稀缺（大厂中文工程博客几乎不写迁移分析过程）→ 教学材料以英文一手源 + 中文导读为主，符合用户深度阅读偏好。
