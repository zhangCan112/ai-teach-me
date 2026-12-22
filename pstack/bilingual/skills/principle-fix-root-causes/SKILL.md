---
name: principle-fix-root-causes
description: "Apply when debugging. Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate."
# description（中文）：调试时使用。把每个症状追溯到系统第一次出错的地方，并在那里修复。只有当守卫处理的状态是合法的时，守卫才算修复。
disable-model-invocation: true
---

# 修根因
# Fix Root Causes

修的是故障本身，不是它浮出水面的地方。根因是系统第一次做了不该做的事、或没能处理本应处理的状态的地方。

Fix the fault, not the place where it surfaced. The root cause is the first place the system did something it should not do, or failed to handle a state it should handle.

- 先复现。一直问“为什么”，直到答案指向代码里的一个错误决策。卡住时，插桩并读取实际状态。
  Reproduce first. Ask "why" until the answer is a wrong decision in the code. When stuck, instrument and read the actual state.
- 问一问触发症状的那个状态是否合法。如果合法，就在代码出错的地方处理它。如果它根本不该存在，在那里加检查只会把 bug 藏起来，所以要找出是什么产生了它。守卫、重试、吞掉的错误、被钳制的值、被丢弃的状态，都是藏 bug 的常见手段。
  Ask whether the state that triggered the symptom is legitimate. If it is, handle it where the code broke. If it should never exist, a check there hides the bug, so find what produced it. Guards, retries, swallowed errors, clamped values, and discarded state are the usual ways to hide a bug.
- 修模式，不是修个例。找出所有存在同样故障的地方。
  Fix the pattern, not the instance. Find every place with the same fault.
- 如果起决定作用的事实是费了很大劲才挖出来的，就提出一个廉价、常开的信号，让它在第一眼就能显现出来。
  If the deciding fact took a deep dig, propose the cheap, always-on signal that would have shown it at first look.
