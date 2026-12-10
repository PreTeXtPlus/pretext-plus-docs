---
sidebar_position: 1
---

# Current Features

A summary of what PreTeXt.Plus can do today, with links to the details.

## Authoring

- **Three markup styles** — [PreTeXt XML](/writing/pretext-style/), [LaTeX-style](/writing/latex-style/), and [Markdown-style](/writing/markdown-style/), all converted to real PreTeXt before building. Markdown-style has tables, description lists, cross-references, and room for PreTeXt tags where Markdown runs out.
- **Mix styles in one project** — format is per-division, so a book can hold PreTeXt, LaTeX, and Markdown chapters side by side. See [Divisions](/editor/divisions/).
- **[Slideshows](/writing/slideshows/)** in any markup style, with Beamer pauses and blocks understood in LaTeX-style.
- **Front and back matter** — a preface, appendices, references, and the rest, added from the Table of contents. See [Front and back matter](/editor/divisions/#front-and-back-matter).
- **Conversion to PreTeXt, one division at a time**, keeping the original.
- **Completions, live diagnostics, and PreTeXt schema validation** as you type, and `Ctrl`/`Cmd`+click on a placeholder to open what it places.
- **[Spell checking](/editor/writing-tools/#spell-check)**, with a dictionary shared by everyone on the project.
- **An Insert menu** of common constructs, written in the division's own format, and **[typing shortcuts](/editor/writing-tools/#typing-shortcuts-in-pretext)** in PreTeXt — `$…$` becomes `<m>`, stray `<`, `>`, and `&` are escaped, and more.
- **Paste conversion** — LaTeX or Markdown pasted into a PreTeXt division arrives as PreTeXt, and a pasted Desmos, GeoGebra, or YouTube link becomes an interactive.
- **[Find and replace](/editor/writing-tools/#find-and-replace) across the whole project**, with regular expressions.
- **[LaTeX cleanup](/editor/writing-tools/#cleaning-up-latex)** — legacy markup flagged, with quick fixes and a one-click cleanup.
- **[Snippets](/editor/snippets/)** — reusable pieces of source, included anywhere, including raw text such as code for listings.
- **[Editor tabs](/editor/overview/#editor-tabs)** — open an image, snippet, or exercise beside the division you are writing, and step back to it.
- **Duplicate** a division, image, snippet, or exercise, with its IDs renamed for you.
- **Project-wide macros and image preambles**, optionally shared across all your projects. See [Preamble](/editor/preamble/).
- **A document language** for the text PreTeXt generates, such as "Theorem" and "Figure".

## Exercises and interactives

- **[Interactive exercises](/editor/exercises/#the-exercise-designer)** built in a form, not markup: true/false, multiple choice, Parsons problems, card sorts, matching, clickable areas, fill in the blanks, and coding.
- **[Doenet activities](/editor/exercises/#doenet-activities)**, written in Doenet's own editor and placed as an exercise, a project-like block, or on their own.
- **[Interactives and video](/editor/writing-tools/#interactives-and-video)** — Desmos, GeoGebra, CalcPlot3D, YouTube, and other web pages, from the Insert menu or by pasting a link.

## Graphics

- **Uploaded images** — paste, drag, browse, or fetch from a URL; managed as [images](/editor/assets/) with an ID you place in any markup style, at any width, with alt text.
- **[Diagrams drawn from source](/editor/assets/#authored-diagrams)** — PreFigure and TikZ, previewed as you type; Asymptote and Sage plots, previewed on request; and any other PreTeXt image. PreFigure diagrams can also be downloaded in a tactile version.
- **The same image in several places**, each placement named so that its IDs stay unique. See [Placing the same item twice](/editor/divisions/#placing-the-same-item-twice).

## Preview

An in-browser [live preview](/editor/preview/) using the official PreTeXt XSLT stylesheets — no build server. It updates as you type, renders the division at the cursor (or everything) in the context of the whole project, applies your account's and project's [build settings](/editor/preview/#build-settings), shows your drawn diagrams and running interactives, syncs clicks and scrolling both ways between source and output, lays out worksheets and handouts for print, and presents slideshows a slide at a time.

## Starting and organizing projects

- [From scratch](/getting-started/creating-a-project/) — a document or a slideshow — in the writing style of your choice.
- [From a template](/getting-started/templates/) curated by the PreTeXt.Plus team.
- [By importing](/getting-started/importing/) LaTeX, Markdown, or PreTeXt — or, through Pandoc, Word, OpenDocument, EPUB, HTML, Jupyter notebooks, and more — as single files or whole archives, split into divisions automatically, with pictures brought in as images. LaTeX and Markdown can stay in their own format or be converted to PreTeXt.
- [By copying](/getting-started/managing-projects/#copying-a-project) one of your projects, or anyone's shared source.
- **[Collections](/getting-started/managing-projects/#collections)** to group projects, and share them as a list.
- **[Automatic backups](/getting-started/managing-projects/#automatic-backups)**, each of which can be restored as a new project.

## Modular editing

Divisions are edited one at a time and assembled through include placeholders, so a large book stays manageable. Order follows the placeholders in the parent's source; a division can be left unused and parked, then placed again wherever you want it. Attributes on a placeholder, such as `component`, apply to what it includes. See [Divisions](/editor/divisions/).

## Building and publishing

- **[Nine output formats](/building/outputs/)**: website, course package for an LMS (SCORM), PDF, EPUB, Kindle, braille, LaTeX source, and slides for the web or as a PDF.
- **Multiple outputs per project** — a student and an instructor website, say — each with its own build history.
- **[Build settings](/building/build-settings/)** at the account, project, and output level: themes, numbering, table of contents, knowls, exercise components, page size and margins, covers, journal styles, slide options, braille page size, and more — or [edit them as XML](/building/build-settings/#editing-as-xml).
- **[Versions](/building/build-settings/#versions-student-and-instructor-editions)** — student and instructor editions from one source.
- **One-click builds** of everything that is new or changed, and a queue for builds beyond your concurrency limit.
- **Builds that report errors** but still produce output can be previewed, and used if they are good enough.
- **[Publish](/building/publishing/)** any built output to a stable public URL that always serves the last successful build.
- **Restore previous build** for a one-step rollback.
- **[Share source](/building/publishing/#share-source)** for others to read and copy.
- **[Download source](/building/publishing/#download-source)** as a complete, multi-file PreTeXt-CLI project.

## Collaboration

Invite co-authors by email, one at a time or several at once, and edit together in real time, with presence avatars, remote cursors, and synchronized divisions, images, snippets, and exercises. Hand a project to a collaborator when you are done with it. See [Collaborators](/editor/collaborators/).

## Accounts

Free accounts get unlimited projects, builds, and publishing, and one collaborator per project. Subscriptions raise the limits — unlimited collaborators and images, more outputs and simultaneous builds — and add one-click bulk builds, automatic backups, a public profile, shared collections, and a custom site logo. Full-time students can claim subscriber benefits at no cost. See [Accounts and limits](/getting-started/accounts-and-limits/).
