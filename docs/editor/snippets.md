---
sidebar_position: 6
---

# Snippets

A **snippet** is a named piece of source that you write once and include wherever you need it — the standard instructions at the top of every worksheet, a recurring notation box, a course-wide acknowledgement. Edit the snippet and every place that includes it changes too.

Snippets work like [images](/editor/assets/): the snippet lives in the project, and the document holds only a reference to it.

## Creating a snippet

Open the **Snippets** panel from the project explorer and click the **+** at its top, or choose **File ▸ New Snippet…** (offered while what is open is written in PreTeXt). The **New snippet** form asks for:

- **Title** — optional: a name for the snippet, shown in the Snippets panel and the editor's title bar.
- **ID** — the reference you include it with, such as `worksheet-instructions`. It is suggested from the title until you edit it.
- **Source format** — **PreTeXt**, **LaTeX**, **Markdown**, or **Raw text**, independent of the divisions that include it.

Click **Create**, then write the snippet's content in the code editor. While a snippet is open, the preview shows it on its own.

A PreTeXt, LaTeX, or Markdown snippet is converted to PreTeXt when the document is assembled. **Raw text** is inserted exactly as written, as plain text: nothing in it is converted or needs escaping, and placeholders in it are not expanded. Use it for text that must reach the document untouched, such as code to reuse in listings:

```xml
<program language="python"><code><plus:snippet ref="loop-code"/></code></program>
```

## Including a snippet

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:snippet ref="worksheet-instructions"/>` |
| LaTeX-style | `\plus{snippet}{worksheet-instructions}` |
| Markdown-style | `::snippet{ref="worksheet-instructions"}` |

Copy the placeholder from the **Embed code** in the snippet's settings: pick the format of the division you will paste into (it starts at the root division's format) and click **Copy**. A snippet can itself include images and other snippets.

Including a snippet in more than one place? Give every placement but one an `instance` name — the editor warns until you do, and its quick fix adds one. See [Placing the same item twice](/editor/divisions/#placing-the-same-item-twice).

## Managing snippets

Click a snippet in the Snippets panel to open it in the editor; opened from a division, it gets a tab of its own above the editor, so you can step back to where you were. Its settings are in the drawer under the editor's title bar (the gear button opens it; **Hide** or `Esc` closes it):

- **Title**.
- **ID** — changing it updates every placeholder already in your divisions.
- **Source format** — changing it does not translate the snippet's source.
- **Embed code**.
- **Duplicate…** — copy the snippet under a new title and ID. The copy is not included anywhere yet.
- **Remove from project** — delete the snippet along with its placeholders, after you confirm.

As with images, the Snippets panel flags mismatches between the project and the document: *ID* — **missing snippet** for a placeholder with no snippet behind it (click it to open **Add missing snippet**: create the snippet, or **Remove from document**), and *ID* — **not used yet** for a snippet that nothing includes.
