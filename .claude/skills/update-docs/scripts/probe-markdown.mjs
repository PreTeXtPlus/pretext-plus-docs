// Run the Markdown-style converter on sample constructs, to check claims in
// docs/writing/markdown-style.md against what actually converts.
//
// Usage (from anywhere):  node probe-markdown.mjs
// Needs a checkout of PreTeXtBook/pretext-tools with `npm install` done. Point
// PRETEXT_TOOLS at it if it is not a sibling of this docs repo. First confirm the
// checkout's packages/remark-pretext/src matches the version pretext-plus pins:
//   git -C $PRETEXT_TOOLS diff --stat "@pretextbook/remark-pretext@<ver>" HEAD -- packages/remark-pretext/src
// Add samples whenever the docs make a new claim.
//
// Alternatively, set PRETEXT_CONVERTERS to a folder where the published version
// is installed (`npm install @pretextbook/remark-pretext@<ver>`); the probe then
// imports that build and needs no pretext-tools checkout. Prefer this when the
// checkout is on another branch, since you must not switch it.
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
let markdownToPretext;
if (process.env.PRETEXT_CONVERTERS) {
  ({ markdownToPretext } = await import(
    pathToFileURL(
      path.join(process.env.PRETEXT_CONVERTERS, "node_modules/@pretextbook/remark-pretext/index.js"),
    ).href
  ));
} else {
  const tools =
    process.env.PRETEXT_TOOLS ?? path.resolve(here, "../../../../../pretext-tools");
  const { createJiti } = await import(
    pathToFileURL(path.join(tools, "node_modules/jiti/lib/jiti.mjs")).href
  );
  const jiti = createJiti(import.meta.url);
  ({ markdownToPretext } = await jiti.import(
    path.join(tools, "packages/remark-pretext/src/index.ts"),
  ));
}

const samples = {
  emphasis: "*em* _term_ **strong** `code` $x^2$",
  link: "Read [the guide](https://pretextbook.org) or <https://pretextbook.org>.",
  image: "See ![a cat](cat.png) here.",
  table: "| a | b |\n|---|---|\n| 1 | 2 |",
  strike: "Some ~~struck~~ text.",
  comment: "Before.\n\n<!-- a comment -->\n\nAfter.",
  thematicBreak: "One.\n\n---\n\nTwo.",
  hardBreak: "Line one  \nLine two",
  textDirective: "A :term[word] here.",
  headingId: "---\ndivision: section\ntitle: T\n---\n\n# Sub {#sub-id}\n\nText.",
  theorem: ":::theorem[Pythagoras]{#thm-p}\nRight.\n\n::::proof\nObvious.\n::::\n:::",
  indentTheorem: "Theorem[Pythagoras]{#thm-p}:\n    Right triangles.\n\n    Proof:\n        Obvious.",
  unknownDirective: ":::foo\nbody\n:::",
  displayMath: "$$\na &= b \\\\\n  &= c\n$$",
  slideshow: "---\ndivision: slideshow\nid: document\ntitle: Deck\n---\n\n# Part one\n\n## First slide\n\nHello.",
  slideshowFlat: "---\ndivision: slideshow\ntitle: Deck\n---\n\n## First slide\n\nHello.",
  includes: '::section{ref="sec-a" component="instructor"}\n\n::image{ref="fig" width="50%"}\n\n::snippet{ref="s1"}',
  // remark-pretext 0.3.0 – 0.5.0
  tableAligned: "| Left | Center | Right |\n|:---|:---:|---:|\n| a | b | c |",
  tableTitled: ":::table[Squares]{#tab-sq}\n| n | n^2 |\n|---|---|\n| 1 | 1 |\n| 2 | 4 |\n:::",
  headingAttrs: "---\ndivision: section\ntitle: T\n---\n\n# Sub {#sub-id label=\"x\"}\n\nText.",
  xrefEmpty: "See [](#thm-p).",
  xrefText: "See [the theorem](#thm-p).",
  rawInline: 'Text with <xref ref="a"/> and <url href="https://x.org">a *link*</url> and <fn>a **note**</fn>.',
  rawBlock: '<figure xml:id="f1">\n<caption>Cap</caption>\n\n<image source="a.png"/>\n</figure>\n\nAfter.',
  rawBad: "A <br> and <div>x</div> here.",
  dollars: "It costs $2 to $5, or $5-$10. Escaped \\$3. Math $x+1$ here. the $n$th term. $ x $ padded.",
  mathInTitle: "---\ndivision: section\ntitle: The $\\epsilon$ argument\n---\n\n# Using *both* $x$ {#h1}\n\nText.",
  dlist: "Apple\n: A fruit.\n\nCarrot {#dl-carrot}\n: A vegetable.",
  dlistWidth: ":::dl{width=narrow}\nApple\n: A fruit.\n:::",
  paragraphsDir: ":::paragraphs[A Remark]{#par-a}\nSome text.\n:::",
  paragraphsIndent: "Paragraphs[A Remark]:\n    Some text.",
  colonInProse: "Let f:X be a map and :term[word] here.",
  imageOwnLine: "Before.\n\n![a cat](cat.png)\n\nAfter.",
  frontmatterOnly: "---\ndivision: section\nid: sec-x\nlabel: lab-x\ncomponent: instructor\ntitle: X\n---\n\nBody.",
  blockquote: "> quoted *text*",
  fencedCode: "```python\ndef f(x):\n    return x\n```",
  displayNotAllowed: "**bold $$x$$ text**",
  frame: "---\ndivision: slideshow\ntitle: D\n---\n\n## S1\n\n- a\n- b",
  exerciseTasks: ":::exercise\nIntro $f$.\n\n::::task\nOne.\n::::\n\nBetween.\n\n::::task\nTwo.\n::::\n\nAfter.\n:::",
  instancePlaceholder: '::image{ref="fig" instance="ch3"}\n\n::exercise{ref="ex-1" title="no"}',
  // older claims on the page
  idAliases: "---\ndivision: section\nxmlid: sec-a\ntitle: A\n---\n\nX.\n\n---\ndivision: section\nxml:id: sec-b\n---\n",
  idAliasColon: "---\ndivision: section\nxml:id: sec-b\ntitle: B\n---\n\nX.",
  caseInsensitive: ":::Theorem\nX.\n:::",
  introBeforeHeading: "---\ndivision: chapter\ntitle: C\n---\n\nIntro text.\n\n# S1\n\nA.\n\n## SS\n\nB.\n\n### Deep\n\nC.\n\n#### Deeper\n\nD.",
  headingRightAfterTitle: "---\ndivision: chapter\ntitle: C\n---\n\n# S1\n\nA.",
  leadingHashTitle: "---\ndivision: section\n---\n\n# My Title\n\nBody.",
  bookRoot: "---\ndivision: book\ntitle: B\n---\n\n# Chapter one\n\nText.",
  introBeforeLeaf: "---\ndivision: chapter\ntitle: C\n---\n\nIntro.\n\n::section{ref=\"s1\"}\n\n::image{ref=\"f\"}",
  imageLeafNoIntro: "---\ndivision: chapter\ntitle: C\n---\n\nText.\n\n::image{ref=\"f\"}",
  anyLeafName: '::doenet{ref="activity-3"}',
  mathInCode: "Price `$5` and\n\n```\n$x$\n```",
  colonNesting: ":::theorem\nA.\n\n::::proof\nB.\n::::\n:::",
};

for (const [name, md] of Object.entries(samples)) {
  let out;
  try {
    out = markdownToPretext(md);
  } catch (e) {
    out = `THREW: ${e.message}`;
  }
  console.log(`===== ${name}\n${out}\n`);
}
