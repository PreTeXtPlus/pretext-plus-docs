---
sidebar_position: 4
---

# Live Preview

The preview renders your document to HTML **in your browser**, using the official PreTeXt XSLT stylesheets compiled to WebAssembly — no build server involved. The first preview in a session takes a moment while the renderer loads; after that, renders take a fraction of a second.

## When it updates

The preview follows you as you type: about a second after you pause, it re-renders and swaps in only what changed, keeping your place on the page. It also refreshes when you switch divisions, when you save (`Ctrl`/`Cmd`+`S`), when you press `Ctrl`/`Cmd`+`Enter`, and when you click **Refresh**.

## What it shows

Two buttons in the preview's header choose how much of the open division to show:

- **At cursor**, the default, shows just the division the cursor is in — one section of the chapter you have open, say — and follows the cursor when it moves into another. A division that holds other divisions shows as a summary page; click a row to open that division. This keeps the preview fast in a long document.
- **Everything** shows the whole open division, with every division inside it.

Your choice is remembered. A short document is always shown whole.

Either way, the division is rendered in the context of the whole project, so its numbering matches the built document. Cross-references are links; a link to a division that is not on the page — including the page's own table of contents and its previous and next links — opens that division in the editor.

A dismissible banner across the top is a reminder that this is a quick preview, and that some generated images appear only after you build. The preview starts in light mode; if you switch the page to dark mode, that choice persists across rebuilds.

### Build settings

The preview uses your project's [build settings](/building/build-settings/) — your account defaults and the project's own, not any one output's — so numbering, knowls, which parts of an exercise show, and the theme match a build. A few things a one-page preview cannot do are fixed: everything is on one page, cross-references are always links rather than knowls, there is no search box, and a theme you have customized (its colors, say) appears as it ships.

### Images and interactives

A TikZ, PreFigure, Asymptote, or Sage drawing kept as an [image asset](/editor/assets/) shows in the preview once its picture has been made in the image's own preview pane. One written straight into a division's source — a `<latex-image>`, say — appears only in a real [build](/building/outputs/).

Interactives and videos run in the preview, so a Desmos graph or a GeoGebra applet works as it will on your website. WeBWorK problems are the exception: they appear only in a build. See [Interactives and video](/editor/writing-tools/#interactives-and-video).

### Snippets, exercises, and images

With a snippet or an exercise open, the preview shows it on its own, outside the document. With an image open, the preview pane shows the image. A TikZ or PreFigure drawing's picture is redrawn as you type; an Asymptote or Sage drawing's is made on request, when you click **Preview** (or **Refresh**) or press `Ctrl`/`Cmd`+`Enter`. A Doenet activity has no preview pane: Doenet's editor shows the activity beside its code.

### Worksheets and handouts

When the division contains worksheets or handouts, a **Web view** menu appears in the preview's header. The web view follows your typing; choose a printout under **Print preview** to see it laid out on paper, with each workspace at the height you asked for. Whichever you chose last — paper or the web view — is what the next worksheet opens in.

### Slideshows

For a [slideshow](/writing/slideshows/), the header offers **Deck** — the whole deck as one scrolling page — and **Present** — one slide at a time, with pauses, as it will be presented — plus **−** and **+** to zoom. A slideshow is always shown whole.

## Two-way sync

Click anything in the preview and the cursor moves to the matching source line. Move the cursor and the preview scrolls to the matching element. Clicking content from another division opens *that* division and lands on the right line of its own source.

Line-level sync works for PreTeXt divisions. LaTeX and Markdown are converted before rendering, so clicking their content opens the right division but cannot place the cursor on a particular line.

## If a render fails

Most often this means the document is not well-formed mid-edit. The last good preview stays on screen, and a dismissible **Preview not updated** banner says what went wrong — for malformed XML, including the line to look at.

## Browser requirements

In-browser rendering needs WebAssembly JSPI, which Chromium-based browsers (Chrome, Edge) ship. In other browsers the preview is built on the server instead, and a tip suggests switching to Chrome or Edge. A server-built preview refreshes only when you save, press `Ctrl`/`Cmd`+`Enter`, or click **Refresh**; it always shows the whole open division, without your build settings; and it has no two-way sync.
