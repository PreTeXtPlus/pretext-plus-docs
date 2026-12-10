---
sidebar_position: 4
---

# Markdown-Style PreTeXt

Markdown-style PreTeXt is CommonMark with a few additions: **tables** (as in GitHub-flavored Markdown), **description lists**, **directives** that carry the PreTeXt-specific structure Markdown has no syntax for, and the freedom to write **PreTeXt tags** directly where Markdown runs out.

Everything converts to PreTeXt XML before preview or build.

## Frontmatter

Every Markdown division is described by a `---` frontmatter block. You do not type it: the editor draws it, locked, above the text you write, from the division's settings:

```markdown
---
division: section
id: sec-limits
title: Limits
---

The body starts here.
```

| Key | Meaning |
|---|---|
| `division` | What this division is. Either a document root (`book`, `article`, `slideshow`) or a division type (`chapter`, `section`, `subsection`, `worksheet`, `exercises`, `introduction`, `conclusion`, ...). |
| `id` | The division's id, used as both its `xml:id` and its `label`. |
| `title` | The division's title. It may contain math, emphasis, and code, like any other title. |
| *other keys* | Further attributes of the division, such as `component`. |

When `division` names a **document root**, `#` headings become its outermost child division — `#` under `book` is a chapter, under `article` a section, under `slideshow` a section (with `##` for individual slides; see [Slideshows](/writing/slideshows/)).

To change any of these, click the locked lines to open the division's settings. See [Protected regions](/editor/divisions/#protected-regions).

## Headings become divisions

Headings nest divisions relative to the division's own level:

```markdown
Some introductory text.

# Convergence {#sec-convergence}

## The formal definition
```

In a chapter, `#` here is a section and `##` a subsection. Once the hierarchy runs out, deeper headings become `paragraphs`.

Give a heading an id in braces at the end of the line, `{#sec-convergence}`, so that you can cross-reference it. Other attributes go in the same braces: `## Title {#sec-a component="instructor"}`.

Content appearing **before** the first heading is wrapped in an `<introduction>` automatically — unless the heading comes first, in which case no introduction is added.

:::tip[A heading does not title the division]
The division's title comes from its settings, so a `#` at the top of the body starts its first subdivision rather than naming the division.
:::

## Mathematics

| Form | Syntax | Converts to |
|---|---|---|
| Inline | `$x^2$` or `\(x^2\)` | `<m>` |
| Display | `$$ ... $$` or `\[ ... \]` | `<md>` |

A display block spanning multiple lines (or split on `\\`) becomes an `<md>` containing one `<mrow>` per line:

```markdown
$$
a &= b + c \\
  &= d
$$
```

Math works anywhere inline content does, including headings, titles, emphasis, and link text. Where display math is not allowed, such as in a title, it becomes inline math. Inside math you may use whatever KaTeX supports.

### Dollar signs that are not math

So that prices do not turn into math, `$…$` counts as math only when:

- it opens and closes on the same line;
- there is no space just inside either `$` — `$ x $` stays text;
- the dollar signs are not attached to a letter or digit on the outside — `$2 to $5` and `the $n$th term` stay text.

`\$` is always a literal dollar sign, and math delimiters inside inline code or a fenced code block are left alone, so `` `$5` `` stays literal text. `$$…$$`, `\(…\)`, and `\[…\]` are not affected by these rules.

## Inline formatting

| Markdown | Converts to | Note |
|---|---|---|
| `*emphasis*` | `<em>` | asterisks |
| `_term_` | `<term>` | **underscores mean something different** |
| `**strong**` | `<alert>` | |
| `` `code` `` | `<c>` | |
| `$math$` | `<m>` | |
| `[text](https://…)` | `<url>` | also `<https://…>` |
| `[](#thm-pyth)` | `<xref ref="thm-pyth"/>` | a link to an id is a cross-reference |
| `[the theorem](#thm-pyth)` | `<xref ref="thm-pyth">the theorem</xref>` | cross-reference with your own text |

The asterisk/underscore distinction is the one surprise for Markdown veterans: in most Markdown, `*x*` and `_x_` are the same. Here `_x_` marks a **defined term**, matching PreTeXt's `<term>`.

## Blocks

| Markdown | Converts to |
|---|---|
| Paragraph | `<p>` |
| `- item` / `1. item` | `<ul>` / `<ol>` with `<li>` |
| `> quoted` | `<blockquote>` |
| Fenced code | `<program>`, with `language` taken from the info string |
| Pipe table | `<tabular>` — see [Tables](#tables) |
| Term, then `: definition` | `<dl>` — see [Description lists](#description-lists) |

````markdown
```python
def f(x):
    return x + 1
```
````

becomes `<program language="python">`.

## Tables

Write tables as pipe tables, as in GitHub-flavored Markdown:

```markdown
| $n$ | $n^2$ |
|:----|------:|
| 1   | 1     |
| 2   | 4     |
```

The first row becomes the header row, and the colons in the separator line set each column's alignment. The table converts to a `<tabular>`.

For a titled, numbered table that you can cross-reference, wrap it in a `table` directive:

```markdown
:::table[Squares]{#tab-squares}
| $n$ | $n^2$ |
|-----|-------|
| 1   | 1     |
| 2   | 4     |
:::
```

For anything a pipe table cannot express — borders, column widths, cells spanning columns, paragraphs inside cells — write the `<tabular>` in PreTeXt (see [Writing PreTeXt directly](#writing-pretext-directly)).

## Description lists

A term on a line of its own, followed by a line starting with `: `, makes a description list:

```markdown
Limit {#dl-limit}
: The value a function approaches.

Derivative
: The instantaneous rate of change.
```

Each term becomes the title of its entry, and an optional `{#id}` after the term gives the entry an id. To set attributes on the list itself, such as the width of the column of terms, wrap it in a `dl` directive: `:::dl{width=narrow}` … `:::`.

## Container directives

Container directives are how you write theorems, examples, proofs, and the rest. The colon-fence form is:

```markdown
:::theorem[Pythagoras]{#thm-pyth}
In a right triangle, $a^2 + b^2 = c^2$.

::::proof
See any geometry text.
::::
:::
```

- `[...]` after the name is the **title**.
- `{#id}` sets `xml:id`. Other `{key=value}` pairs pass through as attributes.
- Nesting is by colon count: an inner directive uses *more* colons than its parent. Close each directive with the same number of colons that opened it — the editor flags a mismatch.
- Directive names are case-insensitive.

### Supported container directives

Directives marked **statement** have their body wrapped in `<statement>`, with `proof`, `hint`, `answer`, and `solution` hoisted out as siblings.

| Category | Directives | Statement |
|---|---|---|
| Theorem-like | `theorem`, `lemma`, `corollary`, `proposition`, `claim`, `fact`, `conjecture`, `axiom`, `principle`, `hypothesis`, `algorithm` | ✓ |
| Definition-like | `definition`, `notation` | ✓ |
| Remark-like | `remark`, `note`, `observation`, `warning`, `insight`, `assemblage` | |
| Example-like | `example`, `question`, `problem`, `activity`, `exploration`, `investigation` | |
| Exercise-like | `exercise`, `project`, `task` | ✓ |
| Proof-like | `proof`, `case` | |
| Solution-like | `solution`, `hint`, `answer` | |
| Other | `table` (see [Tables](#tables)), `dl` (see [Description lists](#description-lists)), `paragraphs` | |

`:::paragraphs[Title]{#id}` places a titled `<paragraphs>` anywhere among a division's blocks, without starting a new subdivision.

Anything else is a warning in the editor and becomes a `<TODO>` placeholder in the output, carrying your original source inside it so nothing is lost.

### Nested tasks

`exercise`, `project`, and `task` accept nested `task` children. Content before the first task becomes an `<introduction>`, and content after the last becomes a `<conclusion>`:

```markdown
:::exercise
Consider the function $f(x) = x^2$.

::::task
Find $f'(x)$.
::::

::::task
Find $f''(x)$.
::::
:::
```

Content sitting *between* tasks has nowhere to go in PreTeXt and is dropped.

## Indentation-style directives

Directives can also be written Python-style: the name, a colon, and an indented body. This is often more comfortable for prose-heavy documents.

```markdown
Theorem[Pythagoras]{#thm-pyth}:
    In a right triangle, $a^2 + b^2 = c^2$.

    Proof:
        See any geometry text.
```

Rules:

- The keyword must be a known directive name (case-insensitive) and the line must end with `:`.
- Anything after the name must be `[title]` and/or `{attributes}` — a line like `Proof by contradiction:` is ordinary text, not a directive.
- The body is whatever is indented under it; the block closes when indentation returns.
- Relative indentation inside the body is preserved, so nested lists work. A four-space-indented body is **not** treated as a code block.
- Directive markers are not detected inside fenced code blocks.

Colon-fence and indentation styles can be mixed in the same document.

## Writing PreTeXt directly

Where Markdown has no syntax for something, write the PreTeXt element itself. Tags in running text keep Markdown working between them:

```markdown
See <xref ref="thm-pyth" text="type-global"/>, and <url href="https://pretextbook.org">the *PreTeXt* site</url>.<fn>A **footnote**.</fn>
```

A block element, such as a `<figure>` or a `<program>`, stays PreTeXt from its opening tag through to its closing tag, even across blank lines.

Tags that are not PreTeXt (`<br>`, `<div>`), or that do not balance, are flagged with a `<TODO>` placeholder. HTML comments (`<!-- … -->`) are dropped from the output.

## Includes and assets

Leaf directives (`::` — two colons) are the include syntax:

```markdown
::section{ref="sec-limits"}
::chapter{ref="ch-intro"}
::image{ref="fig-tangent" width="50%"}
::snippet{ref="worksheet-instructions"}
::exercise{ref="ex-derivative"}
```

Each becomes `<plus:KIND ref="..."/>`, with attributes passed through verbatim and copied onto whatever the placeholder brings in — `::section{ref="sec-answers" component="instructor"}` marks the section for [versions](/building/build-settings/#versions-student-and-instructor-editions). Attributes are space-separated, in the usual directive style — not comma-separated. See [Images](/editor/assets/), [Snippets](/editor/snippets/), and [Exercises](/editor/exercises/) for what each kind accepts.

Content appearing before a **division-typed** leaf directive is wrapped in an `<introduction>`, just as it is before a heading. An image, snippet, or exercise include does not trigger that.

## What is not supported

- **Images** written as `![alt](src)` become `<TODO>` placeholders. Add it to the project's [images](/editor/assets/) and place it with `::image{ref="…"}` instead.
- **Strikethrough** (`~~text~~`) and the other GitHub extensions besides tables come through as ordinary text.
- **Horizontal rules** (`---` in the body) and **hard line breaks** (a line ending in two spaces) become `<TODO>` placeholders.
- **Inline directives** (`:name[…]`) are not recognized, so a colon in prose such as `f:X` stays as you typed it. Use the inline formatting above instead; `_term_` covers the common case.
- **HTML** that is not PreTeXt, as described [above](#writing-pretext-directly).

Placeholders are visible in the full-source view and in the build, so you always know where they are. If you need a construct that is missing, tell us with **Help ▸ Support / Feedback** or at [feedback@pretext.plus](mailto:feedback@pretext.plus).
