### 安全暂停
### Pause safely

**你负责干净地停下。留下一个冷启动的 agent 也能恢复执行的检查点。** 仅在明确要求时执行。遇到“继续”“要去睡了，继续”或“别停”时，不要暂停。

**You own a clean stop. Leave a checkpoint a cold-start agent can resume from.** This is explicit only. On "keep going", "going to bed, keep going", or "don't stop", do not pause.

1. 在安全的边界停下。做完当前原子步骤，或者从这一步退出来。不要开始任何新工作，并取消所有嵌套子代理。
   Stop at a safe boundary. Finish the current atomic step or back out of it. Start nothing new, and cancel any nested subagents.
2. 为了暂停不做任何不可逆操作。除非此前已经有 PR 或推送在外，否则不新建 PR、不推送。
   Take no irreversible action to pause. No PR and no push unless you already had one out.
3. 让工作落盘留存。把未提交的改动在当前分支上提交为一个清晰的 `wip:` 提交，确保什么都不丢。如果工作树是坏的，在提交正文里用一行说明。
   Make the work durable. Commit uncommitted edits as one clear `wip:` commit on the current branch so nothing is lost. If the tree is broken, say so in the commit body in one line.
4. 在上下文之外写恢复笔记。记下意图、当时在做什么、进度和已验证的内容、当前状态、后续步骤、关键文件和容易踩的坑。若是上下文压缩触发，就写入类似 `/tmp/<slug>-resume.md` 的文件。如果已有 show-me-your-work 轨迹，指向它，不要重复抄写。
   Write the resume note off-context. Capture intent, what you were doing, progress and what's verified, current state, next steps, key files, and gotchas. For the compaction trigger write it to a file like `/tmp/<slug>-resume.md`. If a show-me-your-work trail exists, point at it instead of duplicating it.

**回复（Reply）：** 你在循环中的位置、哪些已经落在磁盘上、哪些还在你脑子里（给路径，不要倾倒 diff）、你做了哪些提交、工作树是否干净，以及恢复后的第一个动作。这是暂停，不是最终报告。

**Reply:** where you are in the loop, what's on disk versus still in your head (paths, no diff dumps), the commits you made and whether the tree is clean, and the first action on resume. This is a pause, not a final report.
