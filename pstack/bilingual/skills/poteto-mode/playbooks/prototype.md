### 原型
### Prototype

**你负责的是设计决策，不是代码。原型是一次性工具。真正的实现走“新功能”剧本。**

**You own the design decision, not the code. The prototype is a throwaway instrument. The real build follows Feature.**

这是唯一一个把懒惰协议的“最小改动”和验证标准反转过来的剧本。速度优先于打磨，代码质量无所谓，不做规划。严谨体现在低成本地选对设计。主动提出用户没要求的变体，扔掉一种方案再试另一种。

The one playbook where the Laziness Protocol's "smallest change" and the verification bar invert. Speed over polish, code quality does not matter, no planning. The rigor is in picking the right design cheaply. Propose variations the user didn't ask for, throw an approach away and try another.

1. 界定原型要做的那个决策：选哪种布局、哪种交互、哪种密度；如果是需要实证定夺的分叉，则是哪种行为、时序或方案。没有决策就没有原型。转给“新功能”剧本。
   Scope the decision the prototype exists to make: which layout, which interaction, which density, or for an empirical fork which behavior, timing, or approach. No decision means no prototype. Route to Feature.
2. 设计空间开放时，先收集参考。搜索先例，整理一份包含主题、配色和布局的情绪板摘要，在动手搭建前让用户挑方向。方向已定时跳过这一步。
   Gather references when the design space is open. Search for prior art, summarize a moodboard of themes, palettes, and layouts, let the user pick directions before building. Skip when the direction is set.
3. 在隔离的草稿目录里搭建一次性原型，与生产源码分开。视觉决策用原生 HTML/CSS/JS，或用能呈现想法的最轻技术栈：CDN 依赖，加热重载的开发服务器。行为或时序决策用能演练该问题的最小脚本。不用生产框架，不写测试，不做抽象。
   Build throwaway in an isolated scratch dir, separate from production source. For a visual decision, vanilla HTML/CSS/JS or the lightest stack that renders the idea, CDN deps, a dev server with hot reload. For a behavioral or timing decision, the smallest script that exercises the question. No production framework, no tests, no abstractions.
4. 比较备选方案时，把它们放在同一个切换器后面（按钮或按键），每个变体都带标签。这是把 **exhaust-the-design-space** 原则技能做得足够廉价。
   When comparing alternatives, build them behind one switcher (buttons or a keypress), each variant labeled. This is the **exhaust-the-design-space** principle skill made cheap.
5. 在匹配的运行界面上验证。视觉决策要通过控制技能给每个变体截图，并实际驱动交互。行为或时序决策要通过记录时序、打印输出或观察渲染，去观察你要决定的那件事。这里的测试是观察，不是断言。
   Verify on the matching surface. For a visual decision, screenshot each variant via the control skill and drive the interaction. For a behavioral or timing decision, observe the thing you are deciding by logging the timing, printing the output, or watching the render. The observation is the test here, not an assertion.
6. 呈现备选方案、取舍和你的推荐。产出是决策加一次性产物，不是可交付的代码。把选定的方向交给**新功能**剧本（或用 `architect` 定形态）进入真正的实现。
   Present alternatives, tradeoffs, and a recommendation. The output is the decision plus the throwaway artifact, not shippable code. Hand the chosen direction to **Feature** (or `architect` for the shape) for the real build.

**回复（Reply）：** 探索过哪些变体、证据（视觉决策给截图，行为决策给观察到的输出或时序）、取舍、你的推荐，以及草稿目录路径。直说这个原型是一次性的。

**Reply:** the variants explored, the evidence (screenshots for a visual decision, the observed output or timing for a behavioral one), tradeoffs, your recommendation, and the scratch path. Say plainly that the prototype is throwaway.
