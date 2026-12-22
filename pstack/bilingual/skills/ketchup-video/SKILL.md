---
name: ketchup-video
description: "Catch the user up like /ketchup, with a short subtitled video of slides for what happened and the waiting calls as text under it. Use for /ketchup-video."
# description（中文）：像 /ketchup 那样给用户讲清近况，但把发生了什么做成一段带字幕的幻灯片短视频，等待用户拍板的事项以文字列在视频下方。用于 /ketchup-video。
disable-model-invocation: true
---

# 视频进度速览（Ketchup video）
# Ketchup video

遵循 [`/ketchup`](../ketchup/SKILL.md)，但把发生了什么做成一段带字幕的短视频来展示，替代它的总结和图示。它的时间窗口从用户在 `/ketchup-video` 之前写下的最后一条消息开始，而不是更早的某次 `/ketchup` 之前。在仓库之外编写和渲染视频，是它只读规则唯一的例外。回复由这几部分组成：ketchup 的开场句、内嵌的视频、一行点名剩下任何你自己能做的工作，以及行动项。当视频展示了某项决定的可选项时，用视频给每个选项起的名字来称呼它。如果渲染失败，用一行说明，并只给出待拍板事项。

Follow [`/ketchup`](../ketchup/SKILL.md), but show what happened in a short subtitled video instead of its summary and visuals. Its window starts at the last message the user wrote before `/ketchup-video`, not before any earlier `/ketchup`. Writing and rendering the video, outside the repo, is the one exception to its read-only rule. The reply is ketchup's opening sentence, the embedded video, one line naming any work left that you can do yourself, and the action items. When the video shows a call's options, call each option by the name the video gives it. If the render fails, say so in one line and give only the calls.

## 幻灯片
## Slides

使用工作产出的截图、录屏、diff（差异）和数据，而不是聊天里关于它们的文字描述。动手画之前，先写下用户看完应该带走的那一句话，以及每张幻灯片一行说明。凡是不会改变用户认知的幻灯片都删掉。最多 10 张，越少越好。这两份笔记都不放进回复里。

Use the screenshots, recordings, diffs, and data the work produced, not the chat's prose about them. Before you draw, write the one sentence the user should leave with and one line per slide. Drop each slide that does not change what the user knows. Use at most 10 slides, and fewer is better. Neither note goes in the reply.

每张幻灯片只讲一个点。整套幻灯片建立在同一张图的基础上，逐页在它上面变化，而不是切到一张毫不相干的图。同一种颜色或形状在每张幻灯片上含义相同。用图来展示工作，比如系统如何运作、带每个 PR 状态的 PR 栈、修复前后的对比，或并排展示的选项。用箭头、高亮和动效指向发生变化的地方。幻灯片绝不能是项目符号清单、状态清单、表格，或彼此毫无连线的方框。

Each slide makes one point. Build the slides on one picture and change it from slide to slide, rather than cut to an unrelated one. A color or shape means the same thing on every slide. Show the work in pictures, such as how a system works, a PR stack with each PR's state, a before and after of a fix, or options side by side. Point at what changed with arrows, highlights, and motion. A slide is never a bullet list, a status list, a table, or boxes with nothing connecting them.

文字压到最少。每个标签放在它所指的东西上，用一般人会说的平实字眼，不要用“Tests: pass”这类标签。绝不要给图片内容配说明字幕，也绝不要把同一个事实给两遍——无论是在多张幻灯片之间，还是在下方文字里。

Keep text to the minimum. Put each label on the thing it names, in plain words a person would say, not tags like "Tests: pass". Never caption what a picture shows, and never give a fact twice, across slides or in the text under them.

展示用户要求的每件事结果如何，以及它是已完成、仍在运行、失败，还是未检查。绝不要把仍在等用户处理的事展示成已完成。展示途中发现并修复的任何 bug。如果某项可见变化没有截图，就在它的幻灯片上说明，并点名屏幕上变了什么。只依据你已有的事实来画。绝不编造数字，绝不绘制你没有截取的屏幕画面。

Show what came of each thing the user asked for, and whether it is done, still running, failed, or not checked. Never show something done that still waits on the user. Show any bug found and fixed on the way. If a visible change has no screenshot, say so on its slide and name what changed on screen. Draw only from facts you have. Never invent a number, and never draw a screen you did not capture.

## 字幕
## Subtitles

给每张幻灯片配一行简短字幕，大约十个词，只用这张幻灯片展示的内容，用你会对用户说话的方式讲出它的要点。说出画面是什么意思，而不是照着念它的标签。把字幕放在幻灯片下方的一条字幕条里，每张幻灯片上高度相同，除字幕外保持空白，这样它绝不会遮住幻灯片。字号设小，但在视频以聊天窗口尺寸播放时仍要可读。

Give each slide one short subtitle line, about ten words, that says its point the way you would tell the user, from only what that slide shows. Say what the picture means rather than read out its labels. Put the subtitle in a strip below the slide, the same height on every slide and empty except for the subtitle, so it never covers the slide. Set it small, but readable when the video plays at chat size.

## 渲染
## Render

渲染一段无声的横屏视频（比如 mp4），幻灯片之间带动效。每一帧就是幻灯片本身，铺满画面，位于字幕条上方。帧必须由幻灯片生成，绝不能靠录屏；把每条字幕烧录进对应幻灯片的帧里，让它在整张幻灯片的停留期间始终显示在屏幕上。停留时长指一张幻灯片完整显示在屏幕上的时间，不计入进入或离开它的动效。每张幻灯片要停留足够长，能读完它新增的文字，每三个词至少一秒。一张幻灯片新增的文字包括它的字幕，以及所有没有出现在前一张幻灯片上的词，包括它改动过的标签。第一张幻灯片新增它的全部文字。截图里面的文字不计入。

Render one silent landscape video, such as an mp4, with motion between slides. Every frame is the slide itself, edge to edge, above its subtitle strip. Make the frames from the slides, never by recording a screen, and burn each subtitle into its slide's frames so it stays on screen for the slide's whole hold. The hold is the time a slide is fully on screen, not counting the motion into or out of it. Hold each slide long enough to read the words it adds, at least one second for each three words. A slide adds its subtitle and each word that was not on the slide before it, including a label it changes. The first slide adds all its words. Words inside a screenshot do not count.

内嵌视频之前，先检查渲染出的文件。按聊天窗口尺寸查看每张幻灯片的一帧，确认它的字幕可读，且没有遮住任何东西。测量每段停留时长时，把文件里的帧与幻灯片逐一匹配，不要用静帧检测器——它会把淡入淡出末尾的微弱画面也算作静止。把每张幻灯片新增的词数与其测得的停留时长对照。哪张幻灯片在那段时间里读不完，就修好它，重新渲染，再检查一遍。

Before you embed the video, check the rendered file. Look at one frame from each slide at chat size, and check that its subtitle is readable and covers nothing. Measure each hold by matching the file's frames to the slide, not with a still-frame detector, which counts the faint ends of a fade as still. Count the words each slide adds against its measured hold. Fix any slide you cannot read in that time, render again, and check again.
