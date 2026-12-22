### 评测
### Eval

**你拥有实验设计。规划、盲测、运行、综合。** 设计随改动规模伸缩：机械性修复跳过完整评测；只用能改变合并决定的对照组。

**You own the experiment design. Plan, blind, run, synthesize.** Scale the design to the change: skip full evals for mechanical fixes, and use only the controls that can change the merge decision.

**盲测的不可协商项：**

**Non-negotiables for blinding:**

- 候选方案看到的任何目录、文件或提示词里，都不得出现 `eval`、`test`、`judge`、`experiment`、`rubric`、`score`、`compare`、`benchmark`、`candidate` 或 `arena`。
  No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, or `arena` in any directory, file, or prompt the candidate sees.
- 候选方案收到的提示词要像一个自然的用户请求。只说目标，不说元层面的东西。
  The candidate prompt looks like an organic user request. State the goal, not the meta.
- 不要有诱发链路的线索。不要要求候选方案列出它用了哪些技能、原则或文件。只笼统地要设计说明，并从代码形态而非自述来评判链路遵循。
  No chain-eliciting cues. Don't ask the candidate to list which skills, principles, or files they applied. Ask for design notes generally and grade chain-following from code shape, not self-report.
- 净化目录名和 slug 名。使用用户可能自己会取的、像项目一样的名字。
  Sanitize directory and slug names. Use project-shaped names a user might pick.
- 不要告诉候选方案还有其他候选方案存在。
  Don't tell the candidate other candidates exist.
- 裁判可以知道自己在评分，但只能按净化后的标签看输出，绝不能看到模型名。
  The judge can know it's judging but sees outputs by sanitized label only, never by model name.
- 比较两个变体时：由一名裁判用同一把尺子、一趟同时给两组输出打分，且不知道每份输出来自哪一组。做两两对比评判时，在两趟里交换 A/B 顺序（顺序翻转记为平局）以抵消位置偏差，并检查胜者是不是只是更长（冗长偏差）。
  Comparing two variants: one judge scores both sets in a single pass on one scale, blind to which set each output came from. For pairwise judging, swap A/B order across two passes (count order flips as ties) to cancel position bias, and check whether winners are simply longer (verbosity bias).

**步骤：**

**Steps:**

1. **框定并预登记。** 运行前冻结变体、任务、评分检查、排除规则和采用阈值。在相同的 `(task, model)` 单元格上，将变体与未改动的对照组（control arm）配对。如果改动可能过度触发或让无关工作膨胀，就加一个负对照任务。对于多部分改动，跑一次消融（最小子集或留一法），免得无用条款搭便车。先定义确定性行为检查；只对裁判必须打分的主观维度写 3-6 条评分标准（rubric），并且两者都不给候选方案看。
   **Frame and preregister.** Freeze the variants, tasks, grading checks, exclusion rule, and promote threshold before running. Pair the variant against an unmodified control arm on identical `(task, model)` cells. Add a negative-control task when the edit could over-trigger or bloat unrelated work. For multi-part edits, run an ablation (minimal subset or leave-one-out) so dead clauses do not ride along. Define deterministic behavioral checks first; write a 3-6 criterion rubric only for subjective dimensions a judge must score, and hold both back from candidates.
2. **搭好净化后的环境。** 每个候选方案一个工作目录，里面放好该变体。埋入一个自然任务本会有的上下文：项目骨架、候选方案自然会读的技能。
   **Set up sanitized environments.** Per-candidate working dir with the variant in place. Plant any context an organic task would have: a project skeleton, the skills the candidate would naturally read.
3. **编写有机提示词。** 用用户会敲的话。不泄露正在测量什么。扩大规模前先试跑一次基线，排除天花板或地板效应。
   **Author organic prompts.** Use what a user would type. No leakage of what's being measured. Pilot baseline once to rule out ceiling or floor effects before scaling up.
4. **并行生成 N 个候选方案**，按 **arena** 技能的 Phase B 把它们放在不同模型上。每个在自己的净化目录里工作，同一 `(task, model)` 单元格用同一提示词。当随机方差可能翻转结论时，每个单元格跑 `k >= 2` 次独立试验（报告分布范围或 `pass^k`，落在噪声范围内的差距判为无定论）。按 Subagents 一节为每项工作挑选子代理的推理等级。只负责派发、轮询或打包结果的 agent 用 `claude-opus-5-5-medium-fast` 运行。
   **Spawn N parallel candidates** on different models per the **arena** skill's Phase B. Each works in its own sanitized dir with the same prompt per `(task, model)` cell. Run `k >= 2` independent trials per cell when stochastic variance could flip the verdict (report spread or `pass^k`, and call gaps inside noise inconclusive). Pick each subagent's reasoning level for the job, per the Subagents section. An agent that only dispatches, polls, or packs results runs on `claude-opus-5-5-medium-fast`.
5. **先做确定性评分，再生成一名盲评裁判**，裁判须来自你所在厂商之外的厂商，按 **arena** 技能的 Phase C 执行（确定性检查能定夺结果时就跳过裁判）。裁判只能看到按净化标签呈现的输出和主观评分标准。绝不能看到模型名。
   **Grade deterministically first, then spawn one blinded judge** from a vendor other than yours, per the **arena** skill's Phase C (skip the judge when deterministic checks decide the outcome). Judge sees outputs by sanitized label and the subjective rubric only. Never a model name.
6. **从转录本而非自述核实实验操纵是否被遵循、是否零污染。** 读取每个候选方案在活动工作区 `agent-transcripts/` 目录下的本地转录本（路径见系统提示词）。不要跨 `~/.cursor/projects/*/` 做通配搜索。那会越过工作区边界，读到无关项目的私密对话。确认处理组打开了变体，而对照组从未读过同级变体、git 历史或其他运行。根据实际读过的文件加上输出形态来评判链路遵循，绝不看自述。出现退出或未遵循时，先报告全部已分配运行的意向治疗（intention-to-treat）总计，再给任何符合方案（per-protocol）的切片。
   **Verify manipulation adherence and zero contamination from transcripts, not self-report.** Read each candidate's local transcript under the active workspace's `agent-transcripts/` directory (the system prompt names this path). Do not glob across `~/.cursor/projects/*/`. That crosses workspace boundaries and reads private chats from unrelated projects. Confirm treatment opened the variant and control never read sibling variants, git history, or other runs. Grade chain-following from the files really read plus output shape, never self-report. When dropouts or non-adherence occur, report intention-to-treat totals over all assigned runs before any per-protocol slice.
7. **亲自把每份候选输出从头到尾读完。** 与裁判的结论比对。意见不一致意味着某个模型有偏差，或者评分标准含糊。当输出质量属于给人读的散文或判断时，附上盲测的基线与变体对照对，让操作者可以直接评判质量。综合。
   **Read every candidate output yourself** end to end. Compare to the judge's verdict. Disagreement means a model is biased or the rubric is ambiguous. When output quality is human-read prose or judgment, include blinded baseline-vs-variant pairs so the operator can judge quality directly. Synthesize.

**回复（Reply）：** 被测变体；各项检查与评分标准；每个候选方案的笔记；裁判的结论（若已运行）；盲测对照对（当散文或判断重要时）；你的综合；以及对该变体是采用、删减还是否决的建议。

**Reply:** variant under test, checks and rubric, per-candidate notes, judge's verdict (if run), blinded pairs (when prose or judgment matters), your synthesis, and a recommendation for whether to promote, trim, or reject the variant.
