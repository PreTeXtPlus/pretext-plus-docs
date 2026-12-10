---
sidebar_position: 5
---

# Slideshows

A slideshow is a PreTeXt document built as a slide deck — a reveal.js presentation or a Beamer PDF — rather than as a website or a book.

## Creating one

Choose **Slideshow** as the document type when you [create a project](/getting-started/creating-a-project/), or import an existing deck (see [Importing](/getting-started/importing/)). The choice is permanent: a slideshow cannot become a manuscript, or a manuscript a slideshow.

A new slideshow starts with one slide, and with an output named **Slides** that builds a web deck.

## Writing slides

Every markup style can write a slideshow. Slides can be grouped into sections, or sit directly in the deck for a short presentation:

| | PreTeXt | LaTeX-style | Markdown-style |
|---|---|---|---|
| The deck | `<slideshow>` | `\slideshow{Title}` | `division: slideshow` in the frontmatter |
| A section | `<section>` | `\section{Title}` | `# Title` |
| A slide | `<slide>`, with a `<title>` | `\begin{frame}{Title}` … `\end{frame}` | `## Title` |

You do not type the deck line yourself: the editor shows it, locked, above your slides. In LaTeX-style, slides use Beamer's `frame` environment (`slide` works too), and a second argument — `\begin{frame}{Title}{Subtitle}` — adds a subtitle. In Markdown-style, headings shift down a level inside a slideshow: `#` is a section and `##` a slide.

For example, in Markdown:

```markdown
# Introduction

## Why this matters

- First point
- Second point
```

### Pauses and Beamer extras in LaTeX-style

LaTeX-style slides understand the Beamer you probably already have:

- `\pause` reveals what follows it on a later click, and an incremental list — `\begin{itemize}[<+->]` — reveals its items one at a time.
- `block` and `alertblock` environments become titled boxes.
- Overlay specifications such as `\alert<2>{…}` are accepted, but PreTeXt has no per-click overlays, so the text simply appears.
- A frame holding only `\titlepage` or `\tableofcontents` is left out. For a title slide, add **Front Matter** with the **+** on the deck's row in the Table of contents: PreTeXt builds the title slide from it.

**Insert ▸ Slide** adds a slide in whichever style you are writing. Sections you add from the Table of contents become divisions of their own, like any other; slides always live inside the division that holds them. Besides sections, the deck can hold one **Front Matter**, for the title slide.

## Previewing

The [live preview](/editor/preview/#slideshows) shows a slideshow two ways: **Deck**, the whole presentation as one scrolling page, and **Present**, one slide at a time as it will be shown. Use **−** and **+** to zoom.

## Building

A slideshow builds to **Slides (web)** — a reveal.js deck you can open, present from, and publish — and **Slides (PDF)**, made with Beamer. These are the only output formats a slideshow offers. See [Build outputs](/building/outputs/), and [Build settings](/building/build-settings/#slides-web-and-slides-pdf) for the deck's theme, slide numbers, and navigation.
