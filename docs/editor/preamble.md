---
sidebar_position: 8
---

# Preamble and Macros

Every PreTeXt document has a `<docinfo>` block holding project-wide settings: math macros, image preambles, cross-reference conventions, and so on. PreTeXt.Plus keeps it out of your source and gives it its own editor — you never write the `<pretext>` or `<docinfo>` wrapper yourself.

Open it from the **File** menu: **Edit Preamble…** in a LaTeX-style project, **Edit Macros…** in a PreTeXt or Markdown-style one. It opens the same **Macros and preamble** dialog either way. Change what you need, then click **Save**.

## The three tabs

### Math macros

LaTeX macros available throughout the document, stored in `<macros>`. Define them with `\newcommand` (avoid `\def`):

```latex
\newcommand{\R}{\mathbb{R}}
\newcommand{\abs}[1]{\left|#1\right|}
```

These are available in **every** division's math, whatever markup style the division uses — so `\abs{x}` works in the math of a PreTeXt, LaTeX-style, or Markdown-style division alike. This is the right home for notation you use across a book.

:::tip[Define macros here, not in a division]
A `\newcommand` written in the body of a LaTeX-style division is not shared with the rest of the project, and the conversion does not handle it cleanly. Put your macros here instead.
:::

### Image preamble

Extra LaTeX setup for TikZ and other `latex-image` graphics, stored in `<latex-image-preamble>`. TikZ and PGF are loaded for you (`\usepackage{tikz, pgf}`), so this is where `\usetikzlibrary{...}`, TikZ styles, and any other packages your pictures need belong:

```latex
\usetikzlibrary{arrows.meta, positioning}
\tikzset{node/.style = {circle, draw, minimum size=6mm}}
```

A TikZ drawing kept as an [image asset](/editor/assets/) is previewed in your browser with this preamble and your math macros, so a missing library shows up as you draw. One written straight into a division's source appears only in a [build](/building/outputs/).

### Advanced

Any other `<docinfo>` children — `<cross-references>`, `<rename>`, and so on — edited as raw XML, one element per line:

```xml
<cross-references text="type-global"/>
<rename element="theorem">Result</rename>
```

New projects start with a `<blurb>` here: the summary of your document that appears in search results and social-media previews. Edit it to describe your work.

## Shared macros and preamble across projects

If you write several projects with the same notation, you can keep one set of macros and preamble at the *account* level and reuse it.

In the dialog, tick **Use my shared macros and preamble (the same in all my projects)**. The project then uses your shared set instead of its own, and the dialog edits the shared set — a banner reminds you that changes apply to every project that uses it.

Untick it and the project falls back to its own macros and preamble, which are kept unchanged in the meantime. **Copy in my shared macros and preamble** merges your shared macros and elements into the project's own, as a starting point.

## What PreTeXt.Plus supplies for you

You do not write, and cannot edit here:

- the `<pretext>` root element;
- the `<docinfo>` wrapper itself;
- the `project.ptx` manifest — generated from your [build outputs](/building/outputs/);
- the publication files — generated from your [build settings](/building/build-settings/), which is also where you choose a theme, numbering depth, a custom logo, and other publisher options.

If you [download the project](/building/publishing/#download-source), all of these appear in the archive, ready for the PreTeXt CLI.
