---
sidebar_position: 1
---

# The Editor

Open a project's editor with **Write** — on the project's card in your Projects Dashboard, or on the project page. **Manage project**, at the right of the editor's top bar, takes you back to the project page.

## Layout

**Top bar.** The PreTeXt.Plus logo (back to your projects); the project **title** — click it to rename the project — with a [save-status icon](#saving) beside it; and the menus: **File**, **Edit**, **Insert**, **Tools**, **Language**, and **Help**. At the right are the **Manage project** button and your **Account** menu. In a narrow window the top bar folds onto two rows, and **Manage project** and **Account** shrink to their icons.

**Project explorer.** A rail of icons down the left edge, each opening a panel beside it:

| Panel | What it holds |
|---|---|
| **Table of contents** | The division tree. See [Divisions](/editor/divisions/). |
| **Snippets** | Reusable pieces of source. See [Snippets](/editor/snippets/). |
| **Exercises** | Exercises you build in the exercise designer or in Doenet. See [Exercises](/editor/exercises/). |
| **Images** | Uploaded and drawn images. See [Images](/editor/assets/). |
| **Find in project** | Search and replace across every division. See [Writing tools](/editor/writing-tools/#find-and-replace). |

Click the open panel's icon again to collapse it back to the rail. The **+** at the top of the Snippets, Exercises, and Images panels creates a new one.

**Title bar.** Above the code editor, the name of what is open — a division, snippet, exercise, or image — with a note such as *not used yet* when nothing in the document places it, or *needs alt text* for an image without a short description. The gear at its right opens a drawer of that item's settings and actions; close it with **Hide** at the drawer's foot, the gear again, or `Esc`. Clicking the locked lines at the top of a division's source opens the drawer too.

**Code editor.** The source of what is open. A badge in its lower-right corner names the format — **PreTeXt**, **LaTeX**, or **Markdown**, or for an image's drawing code **TeX**, **Asymptote**, or **Sage** — with a **Convert to PreTeXt** button beside it on LaTeX and Markdown divisions. Collaborators' avatars appear there too. An exercise opens in the exercise designer instead, and a Doenet activity in Doenet's own editor; see [Exercises](/editor/exercises/).

**Live preview.** The rendered division, updated as you type. See [Live preview](/editor/preview/).

The code editor and the preview share a split you can drag to resize. On screens narrower than about 800px they become **Editor** and **Preview** tabs instead.

### Editor tabs

Opening a snippet, exercise, or image while you are writing a division adds a tab for it above the title bar, so you can step aside and click back to the division where you left off. Opening another division from a division replaces its tab, so moving through the Table of contents does not pile up tabs. The tab strip appears once there are two tabs. Close a tab with its **×**, or by middle-clicking it.

`Ctrl`/`Cmd`+click a placeholder such as `<plus:snippet ref="…"/>` in the source to open what it names.

## The menus

### File

Document-level actions. Some apply to only one format:

| Action | PreTeXt | LaTeX | Markdown |
|---|:---:|:---:|:---:|
| **Format PreTeXt** — tidy the indentation | ✓ | | |
| **Import…** — convert outside material for this division | ✓ | | |
| **Clean Up LaTeX…** — review legacy LaTeX markup | | ✓ | |
| **Edit Macros…** / **Edit Preamble…** — the project preamble | ✓ | ✓ | ✓ |
| **New Image…**, **New Snippet…**, **New Exercise…** | ✓ | | |
| **Display Full Source** — the assembled PreTeXt for the whole project | ✓ | ✓ | ✓ |
| **Manage Project** — save, then go to the project page | ✓ | ✓ | ✓ |

The preamble entry is named for the project's format: **Edit Preamble…** in a LaTeX-style project, **Edit Macros…** otherwise. In LaTeX and Markdown divisions, create images, snippets, and exercises with the **+** in their explorer panels.

**Display Full Source** shows the complete assembled document: every division converted from its authoring format and every `<plus:… ref="…"/>` placeholder expanded, in document order. This is the document a build starts from, and it is the fastest way to see what your LaTeX or Markdown actually became. **Copy to Clipboard** copies it.

### Edit

Undo and redo; cut, copy, and paste; **Select All**, which selects the division's editable body; **Find in Current Editor…** and **Replace in Current Editor…**; and **Find/Replace in Project…**. In PreTeXt source it also holds the **Convert Pasted LaTeX & Markdown** switch — see [Writing tools](/editor/writing-tools/#pasting-latex-and-markdown) — and **Wrap Selection in Element…**, which puts a tag around the selected text: type the element's name and it goes into both tags at once.

### Insert

Common constructs — paragraphs, emphasis, terms, cross-references, lists, math, theorems, definitions, examples, remarks, projects, exercises, figures, tables, and code listings — inserted at the cursor, written in the current division's format. PreTeXt divisions also get interactive exercises, and interactives and video. A slideshow also gets **Slide**. See [Writing tools](/editor/writing-tools/#the-insert-menu).

### Tools

Editor commands: **Command Palette…**, **Go to Line…**, **Quick Fix…**, **Toggle Comment**, **Toggle Word Wrap**, **Fold All**, and **Unfold All** — plus, in LaTeX and Markdown divisions, **Convert to PreTeXt** (see [Divisions](/editor/divisions/#converting-a-division-to-pretext)). **PreTeXt.Plus Labs** opens [labs.pretext.plus](https://labs.pretext.plus) in a new tab.

### Language

The language the document is written in, chosen from a list of locales; English (United States) is the default. It is recorded as the document's `xml:lang`, which PreTeXt uses for the text it generates, such as "Theorem" and "Figure".

### Help

Links to this documentation, the PreTeXt Guide, and the PreTeXt sample article, and **Support / Feedback**, which opens a form for sending a message to the PreTeXt.Plus team. Tick **Include current source** to send what you are working on with it; a link to the project is included either way.

## Saving

On a project without collaborators, the editor **autosaves every 10 seconds** while there are unsaved changes, and when you switch to another browser tab. `Ctrl`/`Cmd`+`S` saves immediately, and **Manage project** — or **File ▸ Manage Project** — saves and takes you to the project page.

Some actions persist immediately rather than waiting for the next autosave — adding or deleting a division, and creating, changing the settings of, or deleting an image, snippet, or exercise.

On a project with [collaborators](/editor/collaborators/), every change is saved as it is typed.

The cloud icon beside the title shows where things stand; hover over it for details:

| Status | Meaning |
|---|---|
| **Saved** | Everything is saved. |
| **Saving…** | A save is on its way. |
| **Unsaved changes** | You have edits that have not been saved yet. Click the icon to save now. |
| **Not saved** | The last save failed, so your latest changes exist only in this tab. Click the icon to try again. |
| **Reconnecting** | The connection dropped. Your changes will save when it returns — keep the tab open until then. |

### Leaving the editor

Every way out that the editor offers — **Manage project**, the logo, the Account menu, and **Log Out** — saves first, and warns you if the save fails rather than leaving your latest changes behind. If you close the tab or reload the page while changes are unsaved, your browser asks you to confirm.

## Keyboard shortcuts

`Cmd` replaces `Ctrl`, and `Option` replaces `Alt`, on a Mac — except where the table says otherwise.

| Shortcut | Action |
|---|---|
| `Ctrl`+`S` | Save, and refresh the preview |
| `Ctrl`+`Enter` | Refresh the preview — or, with an Asymptote or Sage image open, make its preview |
| `Ctrl`+`F` | Find in what you are editing |
| `Ctrl`+`H` (Mac: `Cmd`+`Option`+`F`) | Find and replace in what you are editing |
| `Ctrl`+`Shift`+`F` | Find and replace in the whole project |
| `Ctrl`+`.` | Quick fix — spelling suggestions, LaTeX cleanup, and other fixes |
| `Ctrl`+`Shift`+`V` | Paste as plain text, without conversion |
| `Alt`+`Shift`+`W` | Wrap the selection in an element (PreTeXt) |
| `Ctrl`+`/` | Toggle comment |
| `Ctrl`+`G` (`Ctrl` on a Mac too) | Go to line |
| `Ctrl`+click | Open the division, snippet, exercise, or image a placeholder names |
| `F1` | Command palette |
| `Esc` | Close the settings drawer |
