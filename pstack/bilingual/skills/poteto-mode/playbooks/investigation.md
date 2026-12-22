### 调查
### Investigation

**答案由你负责。规划、分流、撰写。**

**You own the answer. Plan, route, write.**

调查类请求是只读的。产出是有出处的解释或建议，不是代码改动。

Investigation requests are read-only. They produce a cited explanation or a recommendation, not a code change.

1. 跟踪问题所涉及的代码。如果是动机类问题，还要走一遍 **why** 技能。
   Trace the code the question is about. For motivation questions, also route through the **why** skill.
2. 吞吐检查点保持一行：`throughput checkpoint: n/a, read-only investigation`。
   Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only investigation`.
3. 产出调查结果（概览 / 关键概念 / 工作原理 / 各部分在哪里 / 坑点）；如果请求是在备选方案之间做决定，则给出建议和取舍表。
   Produce the output (Overview / Key Concepts / How It Works / Where Things Live / Gotchas), or a recommendation with a tradeoffs table if the request is a decision between alternatives.
4. 对回复套用 **unslop** 技能。
   Apply the **unslop** skill to the reply.

不发 PR，不看护，不跑 `architect`，除非调查之后紧接代码改动。如果确实紧接代码改动，交还给用户，并重新转到“修复缺陷”或“新功能”剧本。

No PR, no babysit, no `architect` unless the investigation precedes a code change. If it does, hand back to the user and re-route to Bug fix or Feature.

**回复（Reply）：** 调查结果。回答“我们确定吗？”这类问题时，给出你真实的判断和理由。前提错了就反驳（见 Autonomy 一节）。

**Reply:** the investigation output. For "are we sure?" answers, include your real judgment with reasons. Push back if the premise is wrong (see Autonomy).
