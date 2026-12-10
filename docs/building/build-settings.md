---
sidebar_position: 2
---

# Build Settings

**Build settings** are the publisher options that shape how your outputs are built: the website's theme, how deep numbering goes, how a PDF is laid out, and more. They end up in PreTeXt's *publication file*, which PreTeXt.Plus writes for you.

## Three levels

Settings can be made at three levels, each overriding the one above it, **one option at a time**:

| Level | Where | Applies to |
|---|---|---|
| **Your account** | **Account ▸ Settings ▸ Edit build settings** | Every project you own |
| **A project** | **Build settings**, beside **Outputs** on the project page | Every output of that project |
| **An output** | **Build settings** in the output's drawer | That output only |

An option left blank inherits from the level above — the menu says what that means, as in *Inherit — Salem (from your account)*. So a project that sets only a theme still gets the numbering depth from your account defaults. Collaborators can change a project's and its outputs' settings.

Changes take effect the next time you build. Saving a project's settings marks its built outputs **Out of date**; saving an output's own settings, or your account defaults, does not.

The [live preview](/editor/preview/) uses your account's and the project's settings — numbering, knowls, exercise components, the theme — but not any one output's.

## What you can set

Settings are grouped into tabs by the outputs they reach. An output's own settings show only the tabs for its format. Options that depend on the document's structure, such as division numbering, are offered only where they apply; a slideshow has no divisions to number.

### General — every output

| Setting | What it does |
|---|---|
| **Division numbering** | How deep numbering runs on chapters, sections, and subsections |
| **Table of contents** | How much of the document the table of contents lists |
| **Version components** | Build only the parts marked with these components — see [below](#versions-student-and-instructor-editions) |
| More numbering options | Where numbering restarts, and which things share a counter, for blocks, equations, footnotes, exercises, figures, projects, and open problems |
| Exercise components | Show or hide statements, hints, answers, and solutions — separately for inline, divisional, and worksheet exercises, reading questions, and projects |
| Printout (worksheet and handout) options | Page margins for printed worksheets and handouts, and headers and footers (websites only) |

### HTML — website and SCORM

| Setting | What it does |
|---|---|
| **Theme** | The look of the site: Default-modern, Denver, Tacoma, Salem, Greeley, or Boulder |
| **Dark mode** | Whether readers can switch the site to a dark color scheme |
| **Logo** | An image from your project to show at the top of every page, instead of the PreTeXt.Plus logo *(subscribers)* |
| **Logo link** | Where clicking the logo takes a reader *(subscribers)* |
| **Webpage split level** | How much of the document goes on each web page |
| **Embed button** | A toolbar button that gives readers the code to embed a page in an LMS or another site — on by default |
| Knowls (expandable blocks) | Which kinds of blocks — proofs, examples, and so on — hide behind a link that expands in place, and which are shown in full |
| Navigation and contents | How **Previous** and **Next** move through the site, the **Up** button, how much of the sidebar's contents shows and how many levels start open, and whether the banner shows the authors and subtitle |
| Reader tools | A GeoGebra calculator, Hypothes.is annotations, the read-aloud button, whether cross-references open as knowls, privacy-enhanced YouTube embeds, and whether interactives resize with the page |

On a shared project, the logo and logo link depend on the owner's subscription, not yours.

### PDF — PDF and LaTeX

| Setting | What it does |
|---|---|
| **Journal style** | Typeset an article to a journal's or publisher's submission requirements, using its LaTeX style |
| **Intended use** | Screen or print. A print PDF drops the link coloring meant for a screen, and is double-sided unless you say otherwise. |
| **Page sides** | One- or two-sided layout |
| **Font size** | The size of the body text, from 8 to 20 pt |
| **Paper size** | US Letter, A4, A5, B5, US Legal, or Executive |
| Page margins | Top, bottom, inside, and outside margins, or all sides at once |
| **Right edge of the text** | Justified or ragged right |
| **Front cover**, **Back cover** | A PDF from your project, placed before the title page or as the last page |
| More PDF options | Where chapters start (books), whether pages stretch to fill, crop marks, how links are marked, page numbers in cross-references, draft mode, and how worksheets are laid out |

### EPUB — EPUB and Kindle

| Setting | What it does |
|---|---|
| **Cover image** | An image from your project for the book cover; PreTeXt makes a plain cover otherwise |

### Braille

| Setting | What it does |
|---|---|
| **Cells per line** | Your embosser's page width (40 by default) |
| **Lines per page** | Your embosser's page height (25 by default) |

### Slides (web) and Slides (PDF)

For a [slideshow](/writing/slideshows/), each slide format has a tab of its own:

| Tab | Settings |
|---|---|
| **Slides (web)** | **Theme** (one of the themes reveal.js ships with), **Slide numbers**, **Navigation**, and the arrow **Controls** |
| **Slides (PDF)** | **Theme** (one of Beamer's standard themes), **Slide numbers**, and **Slide shape** (16:9, 4:3, and others) |

The logo and covers are chosen from the images and PDFs uploaded to a project's [assets](/editor/assets/), so they are set on a project or an output, not on your account.

## Editing as XML

**Edit as XML** at the bottom of the dialog shows this level's settings as the publication-file XML they are stored as, and lets you edit it directly — for anything PreTeXt supports that the settings do not offer. See the publication file reference in the [PreTeXt Guide](https://pretextbook.org/doc/guide/html/). **← Back to settings** returns to the tabs. Switching views carries your unsaved changes across and saves nothing; **Save settings** saves.

**Check** reports problems without saving, and **Resulting publication file** shows the whole file a build at this level would get, including what it inherits. The XML is checked again before it is saved:

- **Refused:** XML that is not well formed, a DOCTYPE, XML namespaces, an outermost element other than `<publication>`, and a file reference with no usable filename.
- **Ignored, with a warning:** the parts PreTeXt.Plus manages itself — where source, assets, and generated files live, where a website loads PreTeXt's scripts from, and whether search engines may index a site, which follows [project visibility](/building/publishing/#project-visibility) — and a custom logo without a subscription.
- **Warned about:** element and attribute names PreTeXt does not read, and values it would ignore.

Files are named by their filename alone, as in `source="logo.png"`, since a project keeps all its files in one folder. A path with folders, as a PreTeXt-CLI project would write, is read as its bare filename, and a name with no matching asset is flagged.

Theme options PreTeXt reads from `<css>`, such as `primary-color`, can be set here too; a warning says when the theme in force ignores one. They show in builds, not in the live preview.

## Versions: student and instructor editions

PreTeXt can build different versions of one document from the same source. Mark the parts that belong to only one version with a `component` attribute — in a PreTeXt division directly (`<exercise component="instructor">`), or on the placeholder that includes a division, in any markup style:

```latex
\plus[component=instructor]{section}{sec-answers}
```

See [Placeholder attributes](/editor/divisions/#placeholder-attributes) for the PreTeXt and Markdown forms.

Then, in an output's build settings, list the components to include in **Version components**, separated by spaces. Everything unmarked is always included. Tick **Leave out every marked part** to build only the unmarked material, and leave the setting empty to build everything.

A common setup is two website outputs: "Student edition", which leaves out every marked part, and "Instructor edition", which includes `instructor`.

## In a downloaded project

[Download source](/building/publishing/#download-source) writes one publication file per output (`publication/<slug>.ptx`), each with the settings resolved through all three levels, so `pretext build <slug>` builds with the same settings locally.
