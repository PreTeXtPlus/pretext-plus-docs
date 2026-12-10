---
sidebar_position: 5
---

# Images

An **image** (an *asset*) is a picture the project owns that does not live in a division's prose: an uploaded picture, or a diagram you draw from source in PreFigure, TikZ, Asymptote, Sage, or PreTeXt. Images are kept apart from your text and placed with a reference, so the same image can appear in several places, at different widths, without duplicating anything.

This works differently from a local PreTeXt install, where an image is a file path in a repository. On PreTeXt.Plus you add the image once, give it an **ID**, and place that ID.

## Where images live

Open the **Images** panel from the project explorer. It lists every image with a thumbnail, its title, and its ID. Click one to open it in the editor; opened from a division, it gets a tab of its own above the editor, so you can step back to where you were.

The project page shows a read-only gallery of the same images.

## Adding an image

Click the **+** at the top of the Images panel, or choose **File ▸ New Image…** (offered while what is open is written in PreTeXt). The editor pane shows a **New image** form. Choose a source from its tabs; those that do not fit go under **More ▾**:

- **Upload** — paste an image, drag and drop a file, or click to browse. PNG, JPEG, GIF, SVG, and WebP are supported.
- **URL** — give the image's address. PreTeXt.Plus fetches it and stores a copy, so the image will not break if the original disappears.
- **PreFigure**, **TikZ**, **Asymptote**, **Sage**, **Custom PreTeXt** — an image drawn from source; see [Authored diagrams](#authored-diagrams).

Give it a **Title** — this is what the Images panel shows — and an **ID**, which is suggested from the title (for an upload, from the file name) until you edit it. Click **Create**. The new image opens with its settings showing, ready for you to copy its embed code.

When you [import](/getting-started/importing/) a project, its pictures come in as images: a picture of an uploaded file is placed with an image placeholder, and a drawn picture (TikZ, PreFigure, Asymptote, Sage) becomes a diagram.

## Placing an image

Put the placeholder wherever you want the image, using the syntax for the division's format. For an image with ID `fig-tangent`:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:image ref="fig-tangent"/>` |
| LaTeX-style | `\plus{image}{fig-tangent}` |
| Markdown-style | `::image{ref="fig-tangent"}` |

Rather than typing it, copy it from the **Embed code** in the image's settings: pick the format of the division you will paste into (it starts at the root division's format) and click **Copy**.

To place one image more than once, give every placement but one an `instance` name — see [Placing the same item twice](/editor/divisions/#placing-the-same-item-twice).

### Width

Width is a property of the *placement*, not of the image, so the same image can be full width in one place and half width in another. It is always a percentage.

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:image ref="fig-tangent" width="50%"/>` |
| LaTeX-style | `\plus[width=50]{image}{fig-tangent}` |
| Markdown-style | `::image{ref="fig-tangent" width="50%"}` |

In LaTeX-style a bare number on `width` is read as a percentage, because a literal `%` would start a comment. Any other attribute you add to the placeholder is copied onto the image too.

:::note[Markdown attributes are space-separated]
`::image{ref="fig-1" width="50%"}` — no commas between attributes.
:::

### What it becomes

At build time the placeholder is replaced by a real PreTeXt `<image>` element: for an uploaded picture, a `source` attribute naming the file (`fig-tangent.png`); the placement's attributes, such as `width`; the image's alt text as a `<shortdescription>`; and the image's own source — any PreTeXt you added to it, or a diagram's source inside its element (`<prefigure>`, `<latex-image>`, `<asymptote>`, `<sageplot>`). Downloaded source therefore stays portable.

## Image settings

Opening an image shows its source in the code editor, with its settings in the drawer under the editor's title bar. The gear button at the right of the title bar opens the drawer; **Hide** or `Esc` closes it. Each field is saved when you press `Enter` or leave it.

- **Title** and **ID** — the ID is the reference. Changing it updates every placeholder already in your divisions.
- **Alt text** — a brief, plain-text description of the image for readers who cannot see it, written into the document as PreTeXt's `<shortdescription>`. Alt text is required for accessibility: until an image has it, its title bar says **needs alt text** and its ID is highlighted in the Images panel.
- **Embed code** — the placeholder, in the format you pick, with a **Copy** button.
- **Made with** — for a diagram, what draws it.

Then the actions:

- **Replace image…** — for an uploaded or fetched picture: upload or fetch a different one, keeping the ID, so every placement updates at once.
- **Duplicate…** — copy the image under a new title and ID, for a variant that should be placed independently. A picture's copy gets its own copy of the file; a diagram's copy starts with the same source. The copy is not placed anywhere yet.
- **Remove from project** — delete the image *and* take its placeholders out of the document. You are asked to confirm.

The code editor holds the image's own source, between locked `<image>` lines that are generated from its settings; click one to open the drawer. For an uploaded picture the source is optional: extra PreTeXt for the image, such as a longer `<description>`. The preview panel shows the picture.

## Keeping document and images in step

The Images panel lists both what the project holds and what the document places, so both kinds of mismatch are visible:

| The panel shows | Meaning | Fix |
|---|---|---|
| ⚠ *ID* — **missing image** | The document places an ID that no image has | Click it to open **Add missing image**: create the image under that ID, or **Remove from document** |
| *ID* — **not used yet** | The image exists but no placeholder points at it | Paste its embed code where it belongs, or remove the image |

## Authored diagrams

A diagram is an image drawn from source you write in the code editor. Each kind has its own tab in the **New image** form, and a new diagram starts with an example to edit:

| Tab | You write | Preview |
|---|---|---|
| **PreFigure** | A PreFigure `<diagram>` | In your browser, a second after you stop typing |
| **TikZ** | A `tikzpicture` | In your browser, a second after you stop typing |
| **Asymptote** | Asymptote code | On the build server, when you click **Preview** or press `Ctrl`/`Cmd`+`Enter` |
| **Sage** | A Sage plot | On the build server, when you click **Preview** or press `Ctrl`/`Cmd`+`Enter` |

The preview panel shows the picture, a line saying whether it is up to date with the source, and **Download SVG**. The first browser preview takes a moment while its engine loads. A server preview waits its turn — **Waiting in line…**, then **Making preview…** with a timer — and once there is a picture its button reads **Refresh**. Server previews are limited to 30 every 10 minutes. If the source has an error, the message appears under the picture.

Each fresh preview is saved as the image's picture: it is what the Images panel and the live preview of your divisions show. When you build, the image is drawn again from its source.

A PreFigure diagram also has a tactile version, with braille labels, for embossing or a tactile display: switch the preview to **Tactile** to see it, and **Download tactile SVG** to save it.

TikZ is loaded for you (`\usepackage{tikz, pgf}`). Put TikZ libraries, styles, and other setup in the **Image preamble** tab of the [preamble](/editor/preamble/); TikZ previews use it and your math macros.

**Custom PreTeXt** is for anything else PreTeXt can draw. Give it a title, click **Create**, and write the image's PreTeXt in the code editor, for example:

```xml
<latex-image>
    \begin{tikzpicture}
        \draw[domain=-2:2] plot (\x, {\x*\x});
    \end{tikzpicture}
</latex-image>
```

The editor has no preview for a custom image; [build](/building/outputs/) a website output to see it.

Every diagram is placed like any other image, from any markup style, and gets the same alt text. You can also write such an image directly in a PreTeXt division, wrapped in the usual `<image>` element.

## Limits

A free account can hold **100 images** across all its projects (200 with student benefits); a paid subscription removes the limit. Diagrams count too. See [Accounts and limits](/getting-started/accounts-and-limits/).
