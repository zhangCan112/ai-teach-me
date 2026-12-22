---
name: principle-test-behavior-not-implementation
description: "Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change."
# description（中文）：在你编写、修改或保留一个测试时使用。断言代码的使用者可以观察到的东西，这样当该行为被破坏时测试会失败，而只改内部实现时测试继续通过。
disable-model-invocation: true
---

# 测行为，不测实现
# Test Behavior, Not Implementation

测试是一个断言：代码的使用者通过其接口能观察到什么——返回值、错误、能读回的状态，以及对系统外部的影响。私有辅助函数、内部调用顺序和中间数据都属于实现。

A test is a claim about what users of the code can observe through its interface: return values, errors, state they can read back, and effects on outside systems. Private helpers, internal call order, and intermediate data are implementation.

用两个假想的改动来检验每个测试：

Judge each test against two imagined edits:

- **破坏行为**（一个错误的值、一个被跳过或被执行两次的副作用）。如果测试仍然通过，它什么也证明不了。常见原因是断言太松、期望值由被测代码自己算出、以及对测试自己构造的数据做断言。
  **Break the behavior** (a wrong value, a skipped or doubled effect). If the test still passes, it proves nothing. The usual causes are a loose assertion, an expected value computed by the code under test, and an assertion on data the test built itself.
- **改动内部实现**，同时保持每一个可观察结果不变。如果测试失败，说明它被钉死在实现上。
  **Change the internals** and keep every observable result. If the test fails, it is pinned to the implementation.

保留能抓住第一个改动、又能在第二个改动下存活的测试。其余的改写或删除。用具体的输入、通过公共接口驱动代码，并从需求推导期望值。外部服务收到什么，是行为。对内部辅助函数的调用，不是。为“这永远不会发生”配一个它确实发生的用例。断言调用方据以分支的错误类型，而不是错误消息。

Keep a test that catches the first edit and survives the second. Rewrite or delete the rest. Drive the code through its public interface with a concrete input, and derive the expected value from the requirement. What an external service receives is behavior. A call to an internal helper is not. Pair "this never happens" with a case where it does happen. Assert the error type that callers branch on, not the message.
