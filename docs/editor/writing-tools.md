---
sidebar_position: 3
---

# Writing Tools

The code editor does more than hold text. This page covers the help it gives you while you write, in every markup style.

## The Insert menu

**Insert** adds a common construct at the cursor, already written in the current division's format — `\begin{theorem}` in LaTeX, `:::theorem` in Markdown, `<theorem>` in PreTeXt:

| Menu item | Constructs |
|---|---|
| **Slide** | One slide *(slideshows only)* |
| **Text** | Paragraph, Emphasis, Term, Inline Code, Cross-reference, Link |
| **Lists** | Bulleted List, Numbered List, Description List |
| **Math** | Inline Math, Displayed Math, Aligned Math |
| **Definition** | A definition with a statement |
| **Theorem-like** | Theorem, Lemma, Corollary, Proposition, Claim, Fact, Identity, Algorithm — each with a statement and a proof |
| **Axiom-like** | Axiom, Conjecture, Principle, Heuristic, Hypothesis, Assumption |
| **Example-like** | Example, Problem, Question — each with a statement and a solution |
| **Remark-like** | Remark, Note, Observation, Warning, Insight, Convention |
| **Project-like** | Activity, Exploration, Investigation, Project |
| **Exercise** | An exercise with a hint and a solution |
| **Interactive Exercises** | True/False, Multiple Choice, Multiple Select, Drag and Drop, Matching, Parsons Problem, Clickable Area, Fill in the Blank, Short Answer, MyOpenMath Problem, WeBWorK Problem |
| **Figures & Code** | Figure, Table, Code Listing |
| **Interactives & Media** | Desmos Graph, GeoGebra Applet, CalcPlot3D, YouTube Video, Web Page, DoenetML Activity — see [Interactives and video](#interactives-and-video) |

Some constructs have no spelling in LaTeX or Markdown yet, so those formats leave them out:

| Constructs | PreTeXt | LaTeX | Markdown |
|---|:---:|:---:|:---:|
| Paragraph, Description List | ✓ | | |
| Term; Identity, Heuristic, Assumption, Convention | ✓ | ✓ | |
| Figure, Table | ✓ | ✓ | |
| Interactive Exercises, Interactives & Media | ✓ | | |

Press `Tab` to move between the placeholders in an inserted construct.

In PreTeXt, what you insert lands where PreTeXt allows it: a list or displayed math inserted outside a paragraph comes wrapped in its own `<p>`, and a theorem or figure inserted in the middle of a paragraph goes in after that paragraph.

## Completions

The code editor offers context-aware completions in every format:

- **PreTeXt** — elements and attributes, driven by the PreTeXt schema.
- **LaTeX-style** — type `\` for macros; the first offer is `\begin{…}`, which writes the whole environment and lists the environments that can begin there. `\end{` closes the innermost open environment, `\ref{` (and `\eqref{`, `\cref{`, `\hyperref[`) offers the labels defined in the document, and `\plus{` offers the placeholder types. Inside math, only math macros and math environments are offered.
- **Markdown-style** — directive names after `:::` and `::`, ids after `](#`, and math macros inside `$…$`.

Nothing is offered inside comments, verbatim environments, or fenced code.

## Diagnostics

Problems are underlined as you type. Hover to read the message.

- **PreTeXt** divisions are checked against the PreTeXt schema, in the context of the whole assembled document, so a misplaced or misspelled element is flagged before you build.
- **LaTeX-style** and **Markdown-style** divisions are linted: an unmatched `\begin`/`\end` or an unclosed directive fence is an **error**, an unsupported environment or directive is a **warning**, and an unrecognized macro is **information**. Macros you define with `\newcommand` in the document are not flagged.

In every format, the editor also checks the placeholders that pull in other parts of the project, each with a quick fix (`Ctrl`/`Cmd`+`.`):

- a division placeholder whose id names no division — the fix creates the division;
- an image, snippet, or exercise placed more than once, where every copy but one needs its own `instance` name — the fix writes one in.

## Spell check

Prose is spell checked in all three formats, against an English dictionary. Math, code, markup, ids, URLs, and drawing code (TikZ, PreFigure, Asymptote, Sage) are skipped; titles are checked.

Misspellings are underlined. Put the cursor on one and press `Ctrl`/`Cmd`+`.` (or click the lightbulb) for:

- suggested corrections;
- **Add "word" to dictionary** — saved with the project, so every collaborator shares it;
- **Ignore "word" this session**.

## Typing shortcuts in PreTeXt

In PreTeXt source, a few things you would otherwise type out by hand are converted as you type:

| You type | You get |
|---|---|
| `$x^2$` | `<m>x^2</m>` |
| `$$x^2$$` | `<md>x^2</md>` |
| `x < 5`, `x > 3`, `A & B` | `x &lt; 5`, `x &gt; 3`, `A &amp; B` |
| `<` or `>` inside math | `\lt`, `\gt` |
| `*word*`, `**word**`, `` `code` `` | `<em>word</em>`, `<alert>word</alert>`, `<c>code</c>` |
| `_word_` or `"word"`, then a space | `<term>word</term>`, `<q>word</q>` |
| `[text](https://…)` | `<url href="https://…">text</url>` |
| `--`, `---`, `...`, then a space | `<ndash/>`, `<mdash/>`, `<ellipsis/>` |
| `@` after a space | `<xref ref=""/>`, ready for an id |
| `- ` or `1. ` at the start of a line in a paragraph | A bulleted or numbered list (`a.`, `(i)`, `A)` and the like work too) |
| `theorem:` then `Enter`, on a line of its own outside a paragraph | A theorem — likewise `definition:`, `proof:`, `example:`, and the other blocks |
| ```` ```python ```` then `Enter`, on a line of its own | A `<program>` for the code; a bare ```` ``` ```` gives `<pre>` |
| `Enter` twice, or `Shift`+`Enter`, in a paragraph | A new paragraph, split at the cursor |

Press `Enter` once more in the new, empty paragraph to move on: in a list, to the next item, or out of the list from an empty last item; at the end of a theorem's statement, a proof, or another block, out of the block.

Select some text and type `$`, `*`, `` ` ``, or `"` to wrap it in `<m>`, `<em>`, `<c>`, or `<q>`. Type `<` over a selection — or choose **Edit ▸ Wrap Selection in Element…** (`Alt`+`Shift`+`W`) — to wrap it in an element you name.

Conversion never happens inside markup, comments, code, or existing math, and prices such as "$5 or $10" are left alone. Press `Ctrl`/`Cmd`+`Z` to undo a conversion you did not want.

## Pasting LaTeX and Markdown

Paste LaTeX or Markdown into PreTeXt source and it arrives converted to PreTeXt, fitted to where you pasted it — inline in a title or caption, wrapped in a paragraph between blocks. Text that does not look like LaTeX or Markdown is pasted unchanged, and so is text that already contains PreTeXt tags. A sentence with inline math, such as `Let $P=(1,-1,2)$`, counts as LaTeX; prices such as `$5 and $7` do not.

Nothing is converted where markup does not belong: inside math, a code listing or `<latex-image>`, a comment, or an attribute value. There, your paste goes in exactly as copied.

To paste something verbatim, use `Ctrl`/`Cmd`+`Shift`+`V`, or turn conversion off with **Edit ▸ Convert Pasted LaTeX & Markdown**. The setting is remembered in your browser.

For more than a snippet — a whole file, or a Word document — use **File ▸ Import…**. See [Importing into an existing project](/getting-started/importing/#importing-into-an-existing-project).

## Interactives and video

PreTeXt can frame content that another site serves — a graph, an applet, a video — in your document. In PreTeXt divisions, **Insert ▸ Interactives & Media** writes the element for you:

| Menu item | Inserts |
|---|---|
| **Desmos Graph** | `<interactive desmos="…"/>`, with the id from the graph's share link |
| **GeoGebra Applet** | `<interactive geogebra="…"/>`, with the id from the activity's share link |
| **CalcPlot3D** | `<interactive calcplot3d="…"/>`, with a choice of `variant`: application, controls, or minimal |
| **YouTube Video** | `<video youtube="…"/>`, with the id from the video's address |
| **Web Page** | `<interactive iframe="https://…"/>`: any page, shown in a frame |
| **DoenetML Activity** | A Doenet activity written right there in the source |

Problems served by another system are under **Insert ▸ Interactive Exercises**: **MyOpenMath Problem**, by its problem number, and **WeBWorK Problem**, an Open Problem Library problem by its path. For exercises you build in PreTeXt.Plus itself, see [Exercises](/editor/exercises/).

### Pasting a link or embed code

Paste a link by itself where a block belongs — between paragraphs, say — and it arrives as the element that frames it:

| You paste | You get |
|---|---|
| A Desmos graph link (`desmos.com/calculator/…`) | `<interactive desmos="…"/>` |
| A GeoGebra link (`geogebra.org/m/…`, `ggbm.at/…`, and the like) | `<interactive geogebra="…"/>` |
| A YouTube link (`youtube.com/watch?v=…`, `youtu.be/…`, Shorts) | `<video youtube="…"/>`, keeping the start time if the link has one |
| A doenet.org activity's embed code or `/embed/` link | `<interactive iframe="https://doenet.org/embed/…"/>`, sized to fit its activity |

A site's embed code — a single `<iframe>` — is read as the link inside it, so the embed codes Desmos, GeoGebra, and YouTube offer work too. Pasted into the middle of a paragraph, or with `Ctrl`/`Cmd`+`Shift`+`V`, a link stays as you copied it. Like LaTeX and Markdown conversion, this happens only in PreTeXt source, and only while **Edit ▸ Convert Pasted LaTeX & Markdown** is on.

### Previews and other outputs

The [live preview](/editor/preview/) runs interactives and plays videos. WeBWorK problems are the exception: they appear only in a full [build](/building/outputs/).

A PDF or an EPUB cannot run an interactive. It shows the interactive's preview image (its `preview` attribute) or its `<static>` element instead. If your project has such an output, the editor adds a note to any interactive that has neither. A CalcPlot3D interactive with no `variant` shows nothing anywhere, so the editor warns about it and offers a quick fix.

## Find and replace

`Ctrl`/`Cmd`+`F` searches what you are editing; expand the search box to replace as well, or open it with replace showing from **Edit ▸ Replace in Current Editor…**. While the search box is open, **Switch to full Project** beside the menus closes it and opens **Find in project**.

To search the whole project, open **Find in project** from the project explorer — or press `Ctrl`/`Cmd`+`Shift`+`F`, or choose **Edit ▸ Find/Replace in Project…**. Matches in every division are listed by division as you type; click one to jump to it. Options: **Match case**, **Whole word**, and **Regex**. Enter replacement text to **Replace** a single match or **Replace All**.

## Cleaning up LaTeX

LaTeX pasted from an older document is often full of markup that means nothing to PreTeXt: spacing commands, font-size switches, low-level TeX, and publisher-specific macros. In a LaTeX-style division these are underlined, each with quick fixes (`Ctrl`/`Cmd`+`.`).

**File ▸ Clean Up LaTeX…** reviews them all at once. Changes the editor can make for you are applied with **Fix all**, or one kind at a time with each row's **Fix**. The rest — `\textbf` and its relatives, which describe appearance rather than meaning — are listed for you to check yourself, since only you know whether bold meant a warning, a defined term, or ordinary emphasis. Their quick fixes offer, least drastic first:

- replace the macro with a semantic one — `\alert`, `\term`, or `\emph` for `\textbf`, for example;
- remove the macro and keep its text;
- delete the macro and its text.

Each comes in an "all" version too, once the macro appears more than once.
