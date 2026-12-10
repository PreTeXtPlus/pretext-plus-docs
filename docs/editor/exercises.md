---
sidebar_position: 7
---

# Exercises

An **exercise** is a project item of its own, like an [image](/editor/assets/) or a [snippet](/editor/snippets/): you build it once and place it in any division with a placeholder. There are two kinds:

- **Interactive exercises**, built in the **exercise designer** — a form, not markup — for readers to answer in the web version: true/false, multiple choice, Parsons problems, matching, fill in the blanks, and more.
- **Doenet activities**, written in DoenetML in Doenet's own editor.

To write an exercise straight into a division's source instead, use **Insert ▸ Exercise** or **Insert ▸ Interactive Exercises** — see [Writing tools](/editor/writing-tools/#the-insert-menu). For interactives that are not exercises, such as a Desmos graph or a video, see [Interactives and video](/editor/writing-tools/#interactives-and-video).

## The Exercises panel

Open the **Exercises** panel from the project explorer. It lists every exercise by title and ID. Click one to open it; opened from a division, it gets a tab of its own above the editor, so you can step back to where you were.

The panel also flags mismatches between the project and the document: *ID* — **missing exercise** for a placeholder with no exercise behind it (click it to open **Add missing exercise**: create the exercise, or **Remove from document**), and *ID* — **not used yet** for an exercise that nothing places.

## Creating an exercise

Click the **+** at the top of the Exercises panel, or choose **File ▸ New Exercise…** (offered while what is open is written in PreTeXt). The **New exercise** form asks for:

- **Title** — optional. It is printed as the exercise's title wherever the exercise is placed.
- **ID** — the reference you place it with. It is suggested from the title until you edit it.
- **Type** — one of the designer's types (you can change it later in the designer), or **Doenet activity**.

Click **Create**. The exercise opens in the designer, or a Doenet activity in Doenet's editor.

## The exercise designer

A designer exercise is edited as a form; you never write its markup. Pick its type from the buttons across the top:

| Type | The reader… |
|---|---|
| **True/false** | Marks a statement true or false |
| **Multiple choice** | Picks the correct choice, or choices |
| **Parsons** | Drags blocks of text or code into order |
| **Horizontal Parsons** | Drags blocks into order along a single line |
| **Card sort** | Drags cards onto the answers they match |
| **Matching** | Connects each premise to its responses |
| **Clickable area** | Clicks the correct parts of a passage |
| **Fill in the blanks** | Types answers into blanks in the statement |
| **Coding** | Writes a program, optionally checked by unit tests |

Every type has a **Statement** and, under **Hints, answer and solution**, any number of hints (**Add hint**), an optional **Answer**, and an optional **Solution**. Between them are the type's own fields: its choices, blocks, blanks, and so on, each with optional feedback where the type has it. In text fields, leave a blank line between paragraphs; PreTeXt markup works too, such as `<m>x^2</m>` for math.

**Load sample** fills the form with a worked example of the current type. Switching to another type and back keeps what you had entered.

While a designer exercise is open, the preview shows it on its own.

## Doenet activities

A **Doenet activity** is written in [DoenetML](https://doenet.org/) in Doenet's own editor, which takes the place of the code editor and shows its own live view of the activity beside the code. The preview panel is hidden while an activity is open. A new activity starts with a short example.

An activity's settings add two fields:

- **Width** — the width of the activity's frame on the page; `100%` to start with. Its height follows the activity.
- **Place as** — what surrounds the activity where you place it: **Exercise**, **Project**, **Activity**, **Exploration**, **Investigation**, or **Interactive only (no wrapper)**, which suits a figure, or a task inside an exercise you write yourself. This changes the embed code shown below it.

An activity placed as an exercise or a project-like block is interactive in the web version; in PDF and braille it is replaced by a note that the exercise is available online.

Activities run on DoenetML 0.7.29; the settings name the version in use. To use another, add `<doenetml version="…"/>` in the **Advanced** tab of the [preamble](/editor/preamble/).

## Placing an exercise

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:exercise ref="ex-derivative"/>` |
| LaTeX-style | `\plus{exercise}{ex-derivative}` |
| Markdown-style | `::exercise{ref="ex-derivative"}` |

Copy the placeholder from the **Embed code** in the exercise's settings: pick the format of the division you will paste into (it starts at the root division's format) and click **Copy**. The exercise becomes a PreTeXt `<exercise>`, with its ID as its `xml:id` and `label` and its title as its `<title>`. Any other attribute on the placeholder is copied onto it, as for [divisions](/editor/divisions/#placeholder-attributes).

A Doenet activity can also be placed as a project-like block, or bare, by changing the tag: `project`, `activity`, `exploration`, `investigation`, or `interactive` in place of `exercise`. For example:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:project ref="act-slopes"/>` |
| LaTeX-style | `\plus{project}{act-slopes}` |
| Markdown-style | `::project{ref="act-slopes"}` |

A designer exercise is always placed with `exercise`; under any other tag it is left out of the document.

To place one exercise more than once, give every placement but one an `instance` name — see [Placing the same item twice](/editor/divisions/#placing-the-same-item-twice). Placements under different tags count as the same exercise.

### A different title for one placement

To change the title for one placement, add `title` to its placeholder. `title="no"` leaves the exercise untitled there, which suits an exercise in an Exercises division:

| Format | Placeholder |
|---|---|
| PreTeXt | `<plus:exercise ref="ex-derivative" title="no"/>` |
| LaTeX-style | `\plus[title=no]{exercise}{ex-derivative}` |
| Markdown-style | `::exercise{ref="ex-derivative" title="no"}` |

Any other value is the title for that placement. The exercise keeps its own title in the panel and the editor.

## Managing exercises

An open exercise's settings are in the drawer under the editor's title bar (the gear button opens it; **Hide** or `Esc` closes it):

- **Title**.
- **ID** — changing it updates every placeholder already in your divisions.
- **Width** and **Place as**, for a Doenet activity.
- **Embed code**.
- **Duplicate…** — copy the exercise under a new title and ID. The copy is not placed anywhere yet.
- **Remove from project** — delete the exercise along with its placeholders, after you confirm.
