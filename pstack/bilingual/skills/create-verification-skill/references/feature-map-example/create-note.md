# 创建笔记
# Create a note

“创建笔记”让用户从浏览器或 CLI 保存一条带标题的笔记，取消尚未完成的草稿，并从第二个面向用户的视图确认已保存的笔记。

Create note lets a user save a titled note from the browser or CLI, cancel an unfinished draft, and confirm the saved note from a second user-facing view.

## 子功能
## Sub-features

- `create-open` 从每个浏览器入口打开一个空白编辑器。
  `create-open` opens a blank editor from each browser entry point.
- `create-save` 持久化标题和正文。
  `create-save` persists a title and body.
- `create-cancel` 丢弃未完成的浏览器草稿。
  `create-cancel` discards an unfinished browser draft.
- `create-cli` 从终端创建同样形态的笔记。
  `create-cli` creates the same note shape from the terminal.

## 如何到达（用户视角）
## How to get to it (user POV)

- 点击浏览器工具栏里的 `New note` 按钮。
  Choose the `New note` button in the browser toolbar.
- 焦点不在可编辑字段内时，在浏览器里按 `n`。
  Press `n` in the browser while focus is outside an editable field.
- 在终端运行 `notes create --title <title> --body <body>`。
  Run `notes create --title <title> --body <body>` in a terminal.

## 用 control-notes 驱动
## Driving it with control-notes

前提条件：

Preconditions:

- Notes 在 `http://127.0.0.1:4173` 运行正常。
  Notes is healthy at `http://127.0.0.1:4173`.
- 没有标题为 `Release checklist` 的笔记。
  No note is titled `Release checklist`.
- `control-notes doctor` 报告预期的 URL 和一次性数据目录。
  `control-notes doctor` reports the expected URL and disposable data directory.

- **打开编辑器。** 点击 `New note`。运行 `control-notes browser click --role button --name "New note"`。出现名为 `Note editor` 的表单，焦点位于 `Title` 文本框。
  **Open editor.** Choose `New note`. Run `control-notes browser click --role button --name "New note"`. A form named `Note editor` appears with focus in the `Title` textbox.
- **输入内容。** 输入标题和正文。运行 `control-notes browser fill --role textbox --name "Title" --value "Release checklist"` 和 `control-notes browser fill --role textbox --name "Body" --value "Tag and publish"`。`Save note` 按钮变为可用。
  **Enter content.** Type the title and body. Run `control-notes browser fill --role textbox --name "Title" --value "Release checklist"` and `control-notes browser fill --role textbox --name "Body" --value "Tag and publish"`. The `Save note` button becomes enabled.
- **保存笔记。** 点击 `Save note`。运行 `control-notes browser click --role button --name "Save note"`。出现名为 `Note saved` 的状态，标题显示为 `Release checklist`。
  **Save note.** Choose `Save note`. Run `control-notes browser click --role button --name "Save note"`. A status named `Note saved` appears and the heading reads `Release checklist`.
- **确认持久化。** 返回笔记列表并重新打开这条笔记。运行 `control-notes browser click --role link --name "All notes"` 和 `control-notes browser click --role link --name "Release checklist"`。编辑器显示两个已保存的值。
  **Confirm persistence.** Return to the note list and reopen the note. Run `control-notes browser click --role link --name "All notes"` and `control-notes browser click --role link --name "Release checklist"`. The editor shows both saved values.
- **取消草稿。** 打开一条新笔记，输入 `Discard me`，然后点击 `Cancel`。依次运行 `control-notes browser click --role button --name "New note"`、`control-notes browser fill --role textbox --name "Title" --value "Discard me"` 和 `control-notes browser click --role button --name "Cancel"`。笔记列表重新出现，且没有 `Discard me` 链接。
  **Cancel draft.** Open a new note, enter `Discard me`, and choose `Cancel`. Run `control-notes browser click --role button --name "New note"`, `control-notes browser fill --role textbox --name "Title" --value "Discard me"`, and `control-notes browser click --role button --name "Cancel"`. The note list returns and has no `Discard me` link.
- **CLI 入口。** 创建第二条笔记。运行 `control-notes cli -- notes create --title "CLI note" --body "Created from terminal" --format json`。退出码为 `0`，stdout 包含新笔记的 ID 和标题。
  **CLI entry.** Create a second note. Run `control-notes cli -- notes create --title "CLI note" --body "Created from terminal" --format json`. Exit code `0` and stdout contain the new note ID and title.
- **取证。** 从 `All notes` 重新打开两条已保存的笔记。运行 `control-notes browser snapshot --aria --path artifacts/create-note/list.aria.txt` 和 `control-notes browser screenshot --path artifacts/create-note/list.png`。产物中显示 `Release checklist` 和 `CLI note`。
  **Proof.** Reopen both saved notes from `All notes`. Run `control-notes browser snapshot --aria --path artifacts/create-note/list.aria.txt` and `control-notes browser screenshot --path artifacts/create-note/list.png`. The artifacts show `Release checklist` and `CLI note`.

## 易踩的坑
## Gotchas

- 文本框有焦点时按 `n` 会输入字符，而不会打开新编辑器。
  Pressing `n` while a textbox has focus types the character instead of opening a new editor.
- 保存时会去掉标题首尾空白。断言渲染出来的标题，而不是草稿输入框里的值。
  Titles are trimmed on save. Assert the rendered title, not the draft input value.
- 仅有保存状态不足以作为证据。从列表重新打开这条笔记。
  A save status alone is insufficient proof. Reopen the note from the list.
- 在 fixture 清理时移除 `Release checklist` 和 `CLI note`，但保留它们的证据产物。
  Remove `Release checklist` and `CLI note` during fixture cleanup, but retain their proof artifacts.
