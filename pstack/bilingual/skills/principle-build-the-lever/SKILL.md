---
name: principle-build-the-lever
description: "Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun."
# description（中文）：适用于任何非琐碎的工作，而不只是批量工作：编辑、迁移、分析、检查。去构建完成或证明这项工作的工具（codemod、脚本、生成器，或供子代理遵循的技能），而不是纯手工去做。工具是评审者可以重新运行的产物。
disable-model-invocation: true
---

# 造杠杆
# Build the Lever

当工作不琐碎时，构建完成它的工具（codemod、脚本、生成器或可重跑的检查），而不是手工去做。判断标准是琐碎与否，不是是否重复。只有几处显而易见的编辑才可以省掉工具。

When the work isn't trivial, build the tool that does it (a codemod, script, generator, or rerunnable check) instead of doing it by hand. The bar is triviality, not repetition. Skip the tool only for a couple of obvious edits.

- 手工完成第一个单元，然后构建工具，并在那个单元上重跑来证明它。让它能安全重跑。
  Do the first unit by hand, then build the tool and prove it by rerunning it on that unit. Make it safe to rerun.
- 确定性工具胜过并行分发。当你确实要分发时，把操作步骤、验证契约和围栏写成一个供被委派者阅读且不可编辑的技能。
  A deterministic tool beats fan-out. When you do fan out, write the recipe, the verification contract, and the fences as one skill the delegates read and cannot edit.
- 应用这条原则会产生一个文件。diff 里没有脚本、codemod、生成器或委派技能，就说明你没有应用它。当工作会延续到本次会话之后时，把它提交进去。
  Applying this produces a file. No script, codemod, generator, or delegate skill in the diff means you didn't apply it. Commit it when the work outlives the session.
- 构建能完成或证明这项工作的最小脚本，绝不要造一个框架。
  Build the smallest script that does or proves the job, never a framework.
