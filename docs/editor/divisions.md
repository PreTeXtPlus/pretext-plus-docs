---
sidebar_position: 2
---

# Divisions and Modular Editing

In a local PreTeXt project, structure lives in files and `xi:include`. PreTeXt.Plus replaces both: a project is a **flat pool of divisions**, and hierarchy is expressed by *include placeholders* inside a parent division's source.

This is what lets you edit one section at a time instead of scrolling through a whole book — and what lets each division carry its own markup style.

## What a division is

A division is any structural element of a PreTeXt document: the root (`article`, `book`, `slideshow`), and everything under it — `part`, `chapter`, `section`, `subsection`, `subsubsection`, `introduction`, `conclusion`, `worksheet`, `handout`, `exercises`, `references`, `glossary`, `solutions`, `reading-questions`, `paragraphs`, and the [front and back matter](#front-and-back-matter) (`frontmatter`, `preface`, `acknowledgement`, `dedication`, `biography`, `contributors`, `colophon`, `backmatter`, `appendix`, `index`).

Each division has:

| | |
|---|---|
| **Title** | Its display title |
| **Type** | The PreTeXt element it becomes |
| **ID** | Its `xml:id`, which is also its `label` — this is what placeholders point at |
| **Source format** | PreTeXt, LaTeX-style, or Markdown-style |
| **Source** | The text you edit |

An ID may use letters, digits, `-`, and `_`, and starts with a letter or `_`. IDs are unique across the whole project: a division, an [image](/editor/assets/), a [snippet](/editor/snippets/), and an [exercise](/editor/exercises/) cannot share one.

## Include placeholders

A parent division points at a child by embedding a placeholder. The syntax depends on the parent's format, but all three mean the same thing:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:section ref="sec-limits"/>` |
| LaTeX-style | `\plus{section}{sec-limits}` |
| Markdown-style | `::section{ref="sec-limits"}` |

The `ref` is the child's **ID**. The tag is the child's type, and the two are kept in step: change the division's type in its settings and its placeholder's tag follows; edit the tag (`plus:section` to `plus:worksheet`) and the division's type follows. The generic `plus:division` places a division without saying its type.

At assembly time each placeholder is replaced by the child's content, converted to PreTeXt first if the child was written in LaTeX or Markdown. Because expansion happens on the *converted* output, a LaTeX division can include a Markdown child, which can include a PreTeXt child, and so on.

A division that references itself, directly or transitively, is rendered as a comment rather than looping forever.

`Ctrl`/`Cmd`+click a placeholder to open what it names. A placeholder whose `ref` names no division gets a warning; its quick fix (`Ctrl`/`Cmd`+`.`, or **Tools ▸ Quick Fix…**), **Create division "…"**, makes one.

A placeholder inside a comment is left out of the document. A commented-out division stays in the [table of contents](#the-table-of-contents), marked **commented out**, so this is a way to set one aside without losing its place.

The same placeholders place [images](/editor/assets/), [snippets](/editor/snippets/), and [exercises](/editor/exercises/).

### Placeholder attributes

Any other attribute on a placeholder is copied onto the division it brings in. The most useful is `component`, which marks a division for PreTeXt's [versions](/building/build-settings/#versions-student-and-instructor-editions) — say, instructor-only material:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:section ref="sec-answers" component="instructor"/>` |
| LaTeX-style | `\plus[component=instructor]{section}{sec-answers}` |
| Markdown-style | `::section{ref="sec-answers" component="instructor"}` |

Because the attribute lives on the include rather than on the division, the same division can be included in different places with different attributes.

### Placing the same item twice

An image, snippet, or exercise can be placed in several places. Each placement would repeat the IDs and labels inside it, which PreTeXt rejects, so every placement but one needs an `instance` name of its own:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:image ref="graph" instance="ch3"/>` |
| LaTeX-style | `\plus[instance=ch3]{image}{graph}` |
| Markdown-style | `::image{ref="graph" instance="ch3"}` |

The instance name is added to every ID and label inside that placement — `graph` becomes `graph-ch3` — and cross-references within the placement follow. The editor warns about a second placement with no instance name; its quick fix, **Name this copy "…"**, adds one. Instance names use letters, digits, `-`, and `_`.

## The table of contents

The **Table of contents** panel of the project explorer shows the division tree rooted at your document element. Click a division to open it in the editor, and click a chevron to expand or collapse its children. At first only the root is expanded; the tree remembers what you open and close, and always reveals the division you are editing.

### Adding a division

Point at a division's row and click its **+** (**Add sub-division**). It is offered only where subdivisions are allowed, so not on a worksheet or an exercises division, for example.

The editor pane shows a **New division** form, and a row in the tree marks where the division will go: at the end of its parent, ahead of any conclusion or back matter. Choose its **Title**, **Source format**, and **Type**, then click **Create**. Its **ID** is filled in from the title and type as you type — `sec-limits` for a section titled "Limits", `ws-practice` for a worksheet — until you edit it yourself. Nothing is created until you click **Create**; **Cancel** or `Esc` leaves the project as it was.

### Front and back matter

The root's **+** also offers **Front Matter** and **Back Matter**, once each per document (a slideshow takes front matter only). Both are written in PreTeXt and have no title, so the form asks only for the type and ID. Front matter is placed at the start of the document, back matter at the end.

- New front matter starts with the `<bibinfo>` and `<titlepage>` that front matter needs and, outside a book, an `<abstract>`; write these in its own source. In a book, the front matter's **+** adds a **Preface**, **Acknowledgement**, **Dedication**, **Biography**, or **Colophon**. An article's front matter holds no divisions.
- The back matter's **+** adds an **Appendix**, **Solutions**, **References**, **Glossary**, **Index**, or **Colophon**.

An existing division cannot be turned into front or back matter, and front or back matter cannot be turned into anything else.

### Division settings

A division's title, type, and ID live in the **settings drawer** under the editor's title bar. Open it with the gear button at the right of the title bar, or by clicking the division's locked lines in the code editor (see [Protected regions](#protected-regions)); close it with **Hide** or `Esc`. Each field is saved when you press `Enter` or leave it; `Esc` puts back the saved value.

- **Title** — shown in the division's locked lines: as a `<title>` element in PreTeXt, as the header macro's argument in LaTeX, as `title:` in Markdown frontmatter. An introduction, conclusion, preface, index, and the like may be left untitled.
- **Type** — only types valid under the parent are offered: a book offers **Chapter** and **Part**, a chapter offers **Section** and the specialized divisions like **Worksheet** and **Exercises**. On the root this switches between **Article** and **Book**; existing children are untouched, so their types may need a follow-up edit. A slideshow root cannot change type.
- **ID** — the `xml:id`, also used as the division's `label`. In LaTeX it is written as the `\label` after the header macro; in Markdown as `id:` in the frontmatter. Renaming updates every placeholder pointing at it.
- **Embed code** — the division's placeholder, in the format you pick (it starts at the root's format), with a **Copy** button. Not on the root.

Below the fields are the actions the division's place in the document allows. The root has none.

| Action | Effect |
|---|---|
| **Duplicate…** | Copy the division under a title and ID you choose. The copy is placed right after the original. In PreTeXt, IDs inside the copy that the project already uses are renamed. Offered only for a division that places no divisions of its own, and not for front or back matter |
| **Remove from document** | Delete the placeholder; keep the division |
| **Delete from project** | Delete the division itself, and its placeholder, after you confirm. Divisions it placed are kept, as unused divisions |
| **Place in document** | For an [unused division](#unused-divisions) that no other division places: add its placeholder at the end of the document |

A division's format is chosen only when it is created: an existing division's source cannot be losslessly translated between formats. Use [Convert to PreTeXt](#converting-a-division-to-pretext) instead.

### Unused divisions

A division whose ID appears in no other division's placeholders is *unused*. It still exists and is still editable, but it is not part of the document, so it is not built. Unused divisions are listed, each with any divisions it places, in a foldable **Unused divisions** section at the bottom of the table of contents. Their title bar says **not used yet**.

To put one back, copy the **Embed code** from its settings and paste it where it belongs, or use **Place in document** to add it at the end of the document.

Divisions become unused when you use **Remove from document**, delete a placeholder by hand, or delete the division that placed them. This is a feature: it is how you park a section you are not ready to include.

## Mixing markup styles

Because format is per-division, one project can hold all three. A typical shape:

```xml
<book xml:id="my-book">
    <title>A Book</title>
    <plus:chapter ref="ch-intro"/>
    <plus:chapter ref="ch-old-paper"/>
    <plus:chapter ref="ch-draft"/>
</book>
```

where `ch-intro` is PreTeXt, `ch-old-paper` is LaTeX-style pasted from an existing article, and `ch-draft` is Markdown-style. Each converts independently; the assembled document is one coherent PreTeXt file.

You can see the result at any time with **File ▸ Display Full Source**.

## Converting a division to PreTeXt

A LaTeX-style or Markdown-style division can be converted to PreTeXt XML with the **Convert to PreTeXt** button in the corner of the code editor, or **Tools ▸ Convert to PreTeXt**. A dialog shows the current source beside the converted PreTeXt; **Create PreTeXt copy** confirms.

The division keeps its ID and its place in the document, but from then on it is written in PreTeXt. Your original source is not lost: it is kept as a new, [unused](#unused-divisions) division in its original format, which you can delete once you are happy with the result.

There is no conversion in the other direction: PreTeXt cannot be turned back into LaTeX-style or Markdown-style source.

## Placeholders inside verbatim content

A placeholder written inside code is an example, not an include, so you can document the syntax. The editor leaves placeholders in these regions out of the table of contents and the explorer's panels:

| Format | Ignored inside |
|---|---|
| PreTeXt | `<pre>`, `<c>`, `<cd>`, `<program>`, `<console>`, `<sage>`, `<latex-image>`, `<sageplot>`, `<asymptote>`, `<prefigure>` |
| Markdown | Fenced code (backticks or tildes), inline code spans |
| LaTeX | `verbatim` and `lstlisting` environments, `\verb\|...\|` |

In PreTeXt, write such an example as escaped text — `<c>&lt;plus:image ref="graph"/&gt;</c>` — as you would any markup you want to show. A placeholder typed as markup inside one of these elements is still expanded when the document is assembled.

## Protected regions

In the code editor, a division's structural lines are drawn around its source and are read-only. They are generated from the division's settings:

| Format | Locked |
|---|---|
| PreTeXt | The opening tag (with its `xml:id` and `label`) and the `<title>` line above the source, and the closing tag below it |
| LaTeX-style | The header line above the source — `\section{Title}\label{id}`. Introductions, conclusions, appendices, and front and back matter have none |
| Markdown-style | The `---` frontmatter block above the source, with `division:`, `id:`, and `title:` |

Click any locked line to open the division's [settings](#division-settings), where the title, type, and ID are changed.
