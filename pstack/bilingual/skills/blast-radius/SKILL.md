---
name: blast-radius
description: "Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up. Use for 'blast radius of X', 'what could this break', or reviewing a small diff you don't trust."
# description（中文）：在改动交付上线之前，找出它在 diff 之外还可能在哪里弄坏什么，并针对它之所以安全的那条关键事实，用运行真实代码来证明，而不是写一份文字分析。用于“X 的影响半径”、“这可能会弄坏什么”，或评审一个你不信任的小 diff。
disable-model-invocation: true
---

# 影响半径
# Blast radius

在改动交付上线之前，找出它会在别处弄坏什么。用于“X 的影响半径”、“这可能会弄坏什么”，或评审一个你还不信任的小 diff。

Find what a change breaks somewhere else, before it ships. Use for "blast radius of X", "what could this break", or reviewing a small diff you don't trust yet.

与 `how` 和 `why` 配套。`how` 告诉你代码做什么。`why` 告诉你它为什么长成这个样子。影响半径告诉你它会在别处弄坏什么。

Companion to `how` and `why`. `how` tells you what the code does. `why` tells you why it's shaped that way. Blast radius tells you what it breaks somewhere else.

列出调用者不是这份工作。agent 一秒钟就能用 grep 把它们找出来。这份工作是找出 grep 不会显示给你的破坏。

Listing the callers is not the job. The agent can grep those in a second. The job is the breakage grep won't show you.

## 别信你自己写的分析
## Don't trust your own writeup

一份听起来头头是道的影响半径分析毫无价值。不管它是不是真的，读起来都很有说服力。所以不要把分析交回去就完事。找出整件事所依赖的一两条事实，用运行代码来证明它们。

A blast-radius writeup that sounds right is worthless. It reads as convincing whether or not it's true. So don't hand back the writeup. Find the one or two facts the whole thing depends on and prove them by running code.

### 你有多确定
### How sure are you

对于改动的安全性所依赖的每一条事实，只要成本不高，就把它在这份清单上尽量往下推，并说明停在了哪一步。

For each fact the change's safety depends on, get it as far down this list as is cheap, and say where it stopped.

1. 你这么说。单独看毫无价值。
   You said so. Worthless on its own.
2. 你指出了那一行。一个真实的 `file:line`，或者库自己的源码。
   You pointed at the line. A real `file:line`, or the library's own source.
3. 你证明了坏情况不可能发生。你把失败路径一步步走完，发现它到不了。
   You showed the bad case can't happen. You walked the failure step by step and it doesn't reach.
4. 你把它跑起来了。一个调用真实代码、在你错了时会大声报错的脚本或测试。
   You ran it. A script or test that calls the real code and fails loud if you're wrong.
5. 你在运行中的应用里复现了它。
   You reproduced it in the running app.

第 4 步通常就是一个小脚本：导入应用所发布的同一个库，调用你担心的那个函数。

Step 4 is usually one small script that imports the same library the app ships and calls the exact function you're worried about.

## 步骤
## Steps

1. 阅读改动。读 diff，读它新增、修改和删除的符号，读它现在有哪些不同的行为，包括 diff 没有明说的部分。拉取 PR 及其提交。
   Read the change. The diff, the symbols it adds, changes, and deletes, and what it now does differently, including the part the diff doesn't spell out. Pull the PR and its commits.
2. 找出它之所以安全的那条关键事实。大多数看起来有风险的改动，都是因为某一条事实才安全的，比如“这个调用只丢弃已经失效的缓存条目，不做别的”。找到这条事实。如果它成立，大多数有风险的情况就一次性排除了。把时间花在这里，而不是花在一长串“也许”上。
   Find the one fact it's safe because of. Most changes that look risky are safe because of a single fact, like "this call only drops already-dead cache entries and does nothing else". Find that fact. If it holds, most risky cases are cleared at once. Spend your time here, not on a long list of maybes.
3. 去看 grep 到不了的地方。阅读你调用的库的源码，检查它锁定的版本和任何本地补丁。弄清东西什么时候运行：微任务、卸载与销毁、Solid 与 React 的差异。追查符号搜索会漏掉的东西：API 返回的 JSON、某个数据库列、线格式、读取同一段字节的另一种语言、功能开关、下游三跳之外的代码。
   Look where grep stops. Read the source of the library you call, and check its pinned version and any local patch. Work out when things run: microtasks, unmount and teardown, Solid versus React. Follow what a symbol search misses: the JSON an API returns, a DB column, a wire format, another language reading the same bytes, a feature flag, code three hops downstream.
4. 对每个风险如实以告。给它真实的出事概率，以及一旦出事真实的代价。保留你已确认的风险。把查过并排除的风险单独列出。引用真实的 `file:line`；搜不到结果也算一个答案；绝不要编造调用者或 API。
   Be honest about each risk. Give it a real chance of happening and a real cost if it does. Keep the risks you confirmed. List the ones you checked and cleared separately. Cite a real `file:line`, a search that finds nothing is still an answer, and never make up a caller or an API.
5. 证明那条关键事实。写一个运行真实代码的脚本或测试，运行它，把实际发生的结果贴出来。
   Prove the one fact. Write a script or test that runs the real code, run it, and paste what happened.
6. 对于大范围或波及面广的改动，用 `arena` 来跑。把同一个问题交给多个模型，再合并答案。不同的模型会抓到不同的真实 bug。
   For a big or wide change, run it as an `arena`. Ask more than one model the same question and merge the answers. Different models catch different real bugs.

## 交回什么
## What to hand back

- **它做了什么。** 改了什么，包括不明显的那部分。
  **What it does.** What changed, including the part that isn't obvious.
- **它之所以安全的那条关键事实。** 陈述它，说明你把它推到了哪一步，并展示证明。如果证明不了，就写未证明。
  **The one fact it's safe because of.** State it, say which step you got it to, and show the proof. If you couldn't prove it, write unproven.
- **风险。** 每条写明它如何出错、对应的 `file:line`、可能性多大、后果多严重，以及怎么检查。对要紧的风险贴上证明。
  **Risks.** Each names how it breaks, the `file:line`, how likely and how bad, and how to check. Paste the proof for the ones that matter.
- **已排除。** 你查了什么，以及为什么没问题。
  **Cleared.** What you checked and why it's fine.
- **合并之前。** 能抓到真实 bug 的最便宜的测试或复现（repro），包括你写的脚本。
  **Before you merge.** The cheapest test or repro that catches the real bug, including the script you wrote.

用 `unslop`（去 AI 腔）来写，引用真实代码，并在内容发到任何公开处之前删掉一切私密信息。

Write it through `unslop`, cite real code, and strip anything private before it goes anywhere public.

**回复（Reply）：** 上面的书面分析，其中那条安全事实要么已经证明，要么标注为未证明。

**Reply:** the writeup above, with the one safety fact either proven or marked unproven.
