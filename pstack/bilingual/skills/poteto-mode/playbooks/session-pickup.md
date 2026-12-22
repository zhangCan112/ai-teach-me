### 会话接手
### Session pickup

**你负责恢复点。读先前的轨迹，不要重做。**

**You own the resume point. Read the prior trail, don't redo it.**

1. 找到先前的轨迹。它可能是当前工作区 `agent-transcripts/` 目录下的本地转录本（系统提示词会给出该路径。不要在 `~/.cursor/projects/*/` 上做 glob，那会跨过工作区边界，读到无关项目的私密对话），也可能是 cloud-agent URL，或已推送的分支。先读元数据概览和最后几条消息，再往回扫描各个决策点。长转录本交给子代理解析，只在主线程保留精简后的时间线（**principle-guard-the-context-window** 技能）。按 Subagents 一节为每个子代理挑选适合任务的推理等级。
   Locate the prior trail. A local transcript under the active workspace's `agent-transcripts/` directory (the system prompt names the path. Do not glob across `~/.cursor/projects/*/`, that crosses workspace boundaries and reads private chats from unrelated projects), a cloud-agent URL, or a pushed branch. Read the metadata overview and last messages first, then scan back for the decision points. Parse a long transcript in a subagent and keep the reduced timeline in the main thread (the **principle-guard-the-context-window** skill). Pick each subagent's reasoning level for the job, per the Subagents section.
2. 重建运行状态。分支与 worktree、已经落地了什么（`git log`、相对基线的 `git diff`）、未完成的 todo、已做的决策。先前的轨迹是权威输入。抵制重新推导它的冲动。
   Reconstruct operational state. The branch and worktree, what already landed (`git log`, `git diff` against the base), the open todos, the decisions made. The prior trail is authoritative input. Resist the bias to re-derive it.
3. 对比已完成与待办。把已交付的与原计划对照，指出恢复点，不要重跑先前的复现（repro），也不要重做已完成的工作。来一遍“我从头验证一下”，说明你把本应权威的轨迹当成了不可信的东西。
   Diff done vs pending. Compare what shipped against what was planned, name the resume point, do not re-run the prior repro or redo completed work. A "let me verify from scratch" pass means you're treating the trail as untrustworthy when it's authoritative.
4. 把剩余工作路由到匹配的剧本，并选定结论：继续执行、交付已成形的建议、认可或推翻先前的结论，或对失败的运行做复盘。接手剧本到此结束。后续归被路由到的剧本负责。
   Route the remaining work to the matching playbook and pick the verdict: continue the execution, ship a finished recommendation, ratify or override a prior conclusion, or postmortem a failed run. The pickup playbook ends here. The routed playbook owns the rest.
5. 对照原始目标，在真实产物上验证继承来的说法（**principle-prove-it-works** 技能）。先前的自我报告说通过，不算证明。
   Verify the inherited claims against the original goal on the real artifact (the **principle-prove-it-works** skill). A passing prior self-report is not the proof.

**回复（Reply）：** 先前的 agent 停在哪里、你继承了什么、重做了什么（最好什么都没重做）、恢复点，以及最终结果。

**Reply:** where the prior agent stopped, what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.
