---
sidebar_position: 2
---

# Classic PreTeXt

A PreTeXt division holds native PreTeXt XML. This is the most capable option: no translation layer, and the full PreTeXt feature set is available.

For the PreTeXt language itself — every element, attribute, and idiom — use the [PreTeXt Author's Guide](https://pretextbook.org/doc/guide/html/). This page covers only what differs on PreTeXt.Plus.

## What a division's source looks like

You write only what goes *inside* a division. The editor shows the division's opening tag and title above your text, and its closing tag below, as locked lines built from the division's settings:

```xml
<section xml:id="sec-limits" label="sec-limits">
<title>Limits</title>
<p>
    A first paragraph.
</p>
</section>
```

Here only the `<p>` is yours to type. The root division is the document element (`<article>`, `<book>`, or `<slideshow>`), shown the same way. You do **not** write a `<pretext>` wrapper or a `<docinfo>` block either — PreTeXt.Plus assembles those for you from your [preamble](/editor/preamble/).

To change the title, type, or id, click one of the locked lines to open the division's settings. See [Protected regions](/editor/divisions/#protected-regions).

## Includes and assets

Child divisions, images, snippets, and exercises are referenced with `plus:` placeholders rather than XInclude:

```xml
<plus:chapter ref="ch-intro"/>
<plus:section ref="sec-limits"/>
<plus:image ref="fig-tangent" width="60%"/>
<plus:snippet ref="worksheet-instructions"/>
<plus:exercise ref="ex-derivative"/>
```

The `ref` matches the child division's id, or the ID of the image, snippet, or exercise. At assembly time each placeholder is replaced by the referenced content — converting it from LaTeX-style or Markdown-style first, if that is how it was written. Any other attribute on a placeholder, such as `component="instructor"`, is copied onto the content it brings in.

A placeholder inside an XML comment is ignored, so you can park one by commenting it out. To *show* the syntax in your document, write it as escaped text, as you would any markup you want to display — `<c>&lt;plus:image ref="graph"/&gt;</c>`. See [Placeholders inside verbatim content](/editor/divisions/#placeholders-inside-verbatim-content).

`Ctrl`/`Cmd`+click a placeholder to open what it places.

See [Divisions and modular editing](/editor/divisions/), [Images](/editor/assets/), [Snippets](/editor/snippets/), and [Exercises](/editor/exercises/).

## Editor features specific to PreTeXt divisions

PreTeXt divisions get the richest tooling:

| Feature | Where |
|---|---|
| Schema-driven completions and validation | As you type |
| [Typing shortcuts](/editor/writing-tools/#typing-shortcuts-in-pretext) — `$…$` becomes `<m>`, stray `<`, `>`, `&` are escaped, and more | As you type |
| **Wrap Selection in Element…** — put a tag around the selected text | Edit menu, or `Alt`+`Shift`+`W` |
| Pasted LaTeX and Markdown converted to PreTeXt, and pasted Desmos, GeoGebra, or YouTube links turned into [interactives](/editor/writing-tools/#interactives-and-video) | Paste (`Ctrl`/`Cmd`+`Shift`+`V` to paste as is) |
| **Format PreTeXt** — reformat and indent the source | File menu |
| **Import…** — convert LaTeX, Markdown, Word, and more for this division | File menu |

See [Writing tools](/editor/writing-tools/) for the details.

## When to use PreTeXt directly

- You are an experienced PreTeXt author.
- You need an element that the LaTeX-style or Markdown-style conversion does not cover.
- You are writing the structural spine of a large project and want the includes explicit.

A common pattern is a PreTeXt root division that mostly holds `plus:` placeholders, with the actual prose written in whichever style suits each chapter.
