// Run the LaTeX-style converter on sample constructs, to check claims in
// docs/writing/latex-style.md against what actually converts.
//
// Usage (from anywhere):  node probe-latex.mjs
// Needs a checkout of PreTeXtBook/pretext-tools with `npm install` done. Point
// PRETEXT_TOOLS at it if it is not a sibling of this docs repo. First confirm:
//   git -C $PRETEXT_TOOLS diff --stat "@pretextbook/latex-pretext@<ver>" HEAD -- packages/latex-pretext/src
// and that node_modules/@pretextbook/unified-latex-to-pretext has the version
// pretext-plus's package-lock.json pins. Add samples whenever the docs make a new claim.
//
// Alternatively, set PRETEXT_CONVERTERS to a folder where the published versions
// are installed (`npm install @pretextbook/latex-pretext@<ver>
// @pretextbook/unified-latex-to-pretext@<ver>`); the probe then imports that
// build and needs no pretext-tools checkout. Prefer this when the checkout is on
// another branch, since you must not switch it.
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
let latexToPretext;
if (process.env.PRETEXT_CONVERTERS) {
  ({ latexToPretext } = await import(
    pathToFileURL(
      path.join(process.env.PRETEXT_CONVERTERS, "node_modules/@pretextbook/latex-pretext/index.js"),
    ).href
  ));
} else {
  const tools =
    process.env.PRETEXT_TOOLS ?? path.resolve(here, "../../../../../pretext-tools");
  const { createJiti } = await import(
    pathToFileURL(path.join(tools, "node_modules/jiti/lib/jiti.mjs")).href
  );
  const jiti = createJiti(import.meta.url);
  ({ latexToPretext } = await jiti.import(
    path.join(tools, "packages/latex-pretext/src/index.ts"),
  ));
}

// Most samples sit inside a section, the way a real division's body does.
const S = (body) => `\\section{S}\\label{sec-s}\n\n${body}`;

const divisionMacros = [
  "part", "chapter", "section", "subsection", "subsubsection", "paragraph",
  "subparagraph", "paragraphs", "exercises", "readingquestions", "preface",
  "glossary", "solutions", "handout", "biography", "dedication", "worksheet",
  "references", "bibliography",
];

const samples = [
  ...divisionMacros.map((m) => [`header \\${m}`, `\\${m}{T}\\label{x-${m}}\n\nBody.`]),
  ["root article", "\\article{A Paper}\\label{document}\n\nHello."],
  ["environment-style section", "\\begin{section}\n\\title{Limits}\n\nText.\n\\end{section}"],
  ["theorem + proof", S("\\begin{theorem}[Pythagoras]\\label{thm-p}\nRight.\n\\begin{proof}\nObvious.\n\\end{proof}\n\\end{theorem}")],
  ["alias", S("\\begin{thm}\nX.\n\\end{thm}")],
  ["description list", S("\\begin{description}\n\\item[Apple] A fruit.\n\\end{description}")],
  ["semantic inline", S("\\term{t} \\emph{e} \\alert{a} \\code{c} \\q{q} \\fn{f} \\foreignlanguage{french}{bonjour} \\fillin \\verb|x_1|")],
  ["presentational", S("\\textbf{b} \\textit{i} \\texttt{tt} \\textsc{sc} \\underline{u} \\textcolor{red}{r} {\\large big} \\makebox{mk} \\vspace{1cm} x")],
  ["refs", S("\\ref{a} \\eqref{b} \\cref{c} \\hyperref[e]{text} \\cite{f} \\citep{g} \\index{h} \\href{https://x.org}{x}")],
  ["metadata", S("\\email{a@b.c}\\keywords{x}\\subjclass[2020]{05C}\nText.")],
  ["math", S("$x$ \\(y\\) \\[z\\] \\begin{equation}E\\end{equation} \\begin{align}a&=b\\\\&=c\\end{align} \\begin{gather*}d\\end{gather*}")],
  ["figure", S("\\begin{figure}\n\\includegraphics{a.png}\n\\caption{Cap}\n\\end{figure}")],
  ["listing", S("\\begin{listing}\n\\caption{L}\n\\begin{program}[python]\nx\n\\end{program}\n\\end{listing}")],
  ["list env", S("\\begin{list}\n\\caption{L}\nSome text.\n\\end{list}")],
  ["poem", S("\\begin{poem}[Ode]\nline one\\\\\nline two\n\\end{poem}")],
  ["exam", S("\\begin{questions}\n\\question What?\n\\begin{parts}\n\\part Show.\n\\end{parts}\n\\end{questions}")],
  ["frame", "\\slideshow{Deck}\\label{document}\n\n\\begin{frame}{First}{Sub}\nHi.\n\\end{frame}"],
  ["plus includes", S("\\plus[width=50]{image}{fig}\n\\plus{snippet}{s1}\n\\plus[component=instructor]{section}{sec-a}\n\\plus[wide]{image}{fig}")],
  ["newcommand in body", S("\\newcommand{\\R}{\\mathbb{R}}\nLet $x\\in\\R$.")],
  ["comment", S("Keep % drop me\nthis.")],
  // latex-pretext 0.4.x / latex-style-pretext 0.5.3–0.6.0
  ["crlf paragraph", S("Line one\r\nline two\r\n\r\nNext para.")],
  ["beamer pause", "\\slideshow{Deck}\\label{document}\n\n\\begin{frame}{F}\nA.\n\\pause\nB.\n\\begin{itemize}[<+->]\n\\item x\n\\item y\n\\end{itemize}\n\\end{frame}"],
  ["beamer overlay", "\\slideshow{Deck}\\label{document}\n\n\\begin{frame}{F}\n\\alert<2>{hot} and \\only<3>{later}\n\\end{frame}"],
  ["beamer title+outline", "\\slideshow{Deck}\\label{document}\n\n\\begin{frame}\n\\titlepage\n\\end{frame}\n\\begin{frame}{Outline}\n\\tableofcontents\n\\end{frame}\n\\begin{frame}{Real}\nHi.\n\\end{frame}"],
  ["beamer blocks", "\\slideshow{Deck}\\label{document}\n\n\\begin{frame}{F}\n\\begin{block}{Key idea}\nX.\n\\end{block}\n\\begin{alertblock}{Careful}\nY.\n\\end{alertblock}\n\\end{frame}"],
  ["address", "\\article{A}\\label{document}\n\n\\author{Ann}\\address{Somewhere}\\email{a@b.c}\nHello."],
  ["plus instance+exercise", S("\\plus[instance=ch3]{image}{graph}\n\\plus[title=no]{exercise}{ex-1}\n\\plus{project}{proj-1}")],
  ["includegraphics bare", S("\\includegraphics[width=0.5\\textwidth]{plot.png}")],
  ["tabular hline", S("\\begin{tabular}{|l|c|}\n\\hline\na & b \\\\\n\\hline\nc & d\n\\end{tabular}")],
  ["table caption", S("\\begin{table}\n\\caption{T}\n\\begin{tabular}{ll}\na & b\n\\end{tabular}\n\\end{table}")],
  ["sidebyside", S("\\begin{sidebyside}\n\\begin{stack}\nA.\n\\end{stack}\n\\begin{stack}\nB.\n\\end{stack}\n\\end{sidebyside}")],
  ["tikz inline", S("\\begin{tikzpicture}\n\\draw (0,0)--(1,1);\n\\end{tikzpicture}")],
  ["subsection header", "\\subsection{Sub}\\label{ss}\n\nText."],
  ["appendix header", "\\appendix{Tables}\\label{app-a}\n\nText."],
  ["structural env", S("\\begin{exercises}[Practice]\n\\begin{exercise}\nDo it.\n\\end{exercise}\n\\end{exercises}")],
  ["center/quote", S("\\begin{center}\nC.\n\\end{center}\n\\begin{quote}\nQ.\n\\end{quote}")],
  ["code envs", S("\\begin{program}[python]\nx=1\n\\end{program}\n\\begin{console}\n$ ls\n\\end{console}\n\\begin{sage}\n1+1\n\\end{sage}\n\\begin{code}\nraw\n\\end{code}")],
  ["symbols", S("\\LaTeX\\ \\PreTeXt\\ \\today\\ \\eg\\ \\ie\\ \\mdash\\ \\textdegree\\ \\S\\ \\copyright")],
  ["quotes+abbr", S("\\q{a} \\sq{b} \\enquote{c} \\abbr{d} \\ac{e} \\acro{f} \\init{g} \\foreign{h} \\booktitle{i} \\kbd{Ctrl} \\insert{j} \\sout{k} \\stale{l}")],
  ["textbf etc", S("\\textbf{b} \\textit{i} \\textrm{r} \\textsf{sf} \\texttt{tt} \\textsl{sl} \\underline{u}")],
  ["url/cite", S("\\url{https://x.org} \\cref{a} \\Cref{b} \\footnote{fn}")],
  ["bare key plus", S("\\plus[wide]{section}{s2}")],
];

for (const [name, tex] of samples) {
  let out;
  try {
    out = latexToPretext(tex);
  } catch (e) {
    out = `THREW: ${e.message}`;
  }
  console.log(`===== ${name}\n${String(out).trim()}\n`);
}
