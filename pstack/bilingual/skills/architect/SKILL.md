---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
# description（中文）：在写代码之前先勾画类型、签名与模块结构，然后在实现逐步填充的过程中持续跟进。用于 /architect、“architect this”、“design this”，或者直接跳到代码会把形状锁错的那类非平凡工作。
disable-model-invocation: true
---

# 架构设计
# Architect

写代码之前，先追踪改动触及的每一个系统，再为它勾画出两种不同的形状（类型、签名、模块边界），然后选出满足这三点的那一种：每份状态只有一个所有者，每项任务只有一种做法，调用者需要知道的最少。如果变通方案反复出现，就重新设计，而不是继续打补丁。

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

对于大型或有争议的设计，不要独自勾画，改用 **arena** 技能。

For a large or contested design, run the **arena** skill instead of sketching alone.
