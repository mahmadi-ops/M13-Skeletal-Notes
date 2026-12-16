# MATH 13 — Skeletal Notes

PreTeXt book of *skeletal* (fill-in) lecture notes for SCU's MATH 13.
Students complete them by hand — printed, or annotated on an iPad over
the PDF — while the derivation is done in class.

## The Posting Desk

This book is one of three repos driven by the instructor's Posting Desk
panel (https://claude.ai/code/artifact/806060e5-7cc7-41fe-bee1-014bc1fbc2aa).
**Skeletal notes, the ten assignments, the four review problem sets, and
solution locking/releasing are all posted from here**; the completed
lecture notes are posted from `mahmadi-ops/M13-Mehdi`, whose `CLAUDE.md`
holds the full desk rulebook (request kinds, standing authorization to
commit panel-initiated changes to `main`, the SOLUTION-LOCKED
convention). Repo-specific facts:

- `scripts/desk_action.py` maps every section, assignment, and review
  set to its `<xi:include>` and toggles it with the UNPOSTED wrapper;
  `.github/workflows/desk-requests.yml` applies `desk-requests/*.json`
  committed by the panel and dispatches `pretext-deploy.yml`.
- The self-contained assignments (all but 8) and review sets 1/3/4
  toggle instantly; the sections and the pairs A8↔RP3, A5→RP2 are
  cross-referenced from other live pages, so those requests queue for
  Claude, who takes the referencing worksheets down or up together.
- Chapters 2-4 and the Exercises chapter are wrappers holding only
  `<xi:include>`s, and PreTeXt rejects an empty chapter or an empty book.
  `sync_containers()` therefore drops a chapter from `main.ptx` once its last
  section is unposted, brings it back when a section is posted, and swaps in
  `ch-coming-soon.ptx` (a contentless placeholder chapter) while nothing else
  is live. Never hand-edit those chapter includes; run the script.
- `frontmatter.ptx` is always live, so it must never `<xref>` anything that
  can be unposted -- its two references to the Exercises chapter were made
  plain text for exactly that reason.
- `scripts/build-site.sh` guards against a truncated PDF with a page floor
  that scales with the number of content files reachable from `main.ptx`
  (six pages each, so zero for the empty book and 252 for the full one).
  Do not put a fixed floor back: the empty book is a legitimate state.
- Locking wraps blocks in XML comments, which may not contain `--`. Where a
  solution holds TikZ (`\draw a -- b`) the lock escapes each `--`: inside
  `CDATA` as `]]>&#45;&#45;<![CDATA[`, elsewhere as `&#45;&#45;`. Both parse
  back to `--` as soon as the two marker lines come off, so release stays a
  two-line deletion and the LaTeX the build sees is unchanged. A comment
  nested inside a block is illegal whatever the escaping, so the lock hoists
  it above the block instead of dropping it.
- Solutions here are **public by default** (`publication.ptx` shows
  divisional solutions; the AI tutor in the Exercises introduction
  assumes that). A `lock` request wraps an assignment's
  `<solution>`/`<answer>`/`<hint>` blocks in SOLUTION-LOCKED markers;
  `release` (after the due date) removes only the marker lines; `relock`
  re-wraps. A WeBWorK problem is rebuilt by the WeBWorK server on every
  deploy, and the server reports each answer blank's correct answer, which
  PreTeXt prints as an Answer whatever the source locks. So the quadric
  matching problem of Assignment 7 (`exercise-quadric-graph-match`) hides
  its four answers in its `pg-code`: until release, its blanks use
  checkers (`evaluator="$ev1"` and so on) whose displayed correct answer is
  empty, though they still grade against the real answers, and a
  SOLUTION-LOCKED block inside the `pg-code` swaps in the ordinary
  checkers, so releasing Assignment 7 brings the answers back.
- True/false questions in locked assignments use a plain `<statement>`, with
  the truth value in `<answer>` and its proof or counterexample in `<solution>`.
  Lock both blocks together with the assignment's existing SOLUTION-LOCKED
  markers. Do not use `statement/@correct` or live `<feedback>` there: PreTeXt
  generates an answer from `@correct` even when other solutions are locked.
  Release still removes only the two marker lines. `scripts/check_solution_locks.py`
  checks this before each site build, and the clean web build removes stale
  answer knowls when solutions are locked again.
- Everything that uses the **binomial series** outside its own section (the
  starred problems of Assignment 3 and Review Problems #1, and the sentences
  that cite the section) is marked `component="binomial"`. The student-facing
  books' publication files keep only the `web`/`print` components, so PreTeXt
  drops it there; the instructor books list `binomial` in their
  `<version include>` and keep it. To show it to students again, add
  `binomial` to the student publication files' `<version include>`.
  `desk_action.py` drops hidden components before its cross-reference check,
  exactly as the build does, so Assignment 3 and Review Problems #1 are
  self-contained in the student books even while the section is unposted.
- Assignments 4 to 9 differ from their M13-Mehdi copies on purpose: at the
  instructor's request three dot-product problems (`rs19-4`, `rw22-4`,
  `rw17-4`) open Assignment 5 in this student-facing book only, locked
  with Assignment 5's due date, and Assignment 4's introduction no longer
  cites the dot-product section. Likewise the five lines-and-planes
  problems (`rf-4`, `rw21-5`, `rs19-5`, `pp-17`, `m2b-5`) moved from the
  end of Assignment 5 to the start of Assignment 6 in this book only,
  followed there by `dp-constrained-work` (a force along a plane, which
  had moved from Assignment 4 to 5), all locked with Assignment 6's due
  date; Assignment 5 no longer
  cites the lines-and-planes section and Assignment 6 does. And the five
  quadric-surface problems (`exercise-quadric-graph-match`, `rf-5`,
  `rw23-7`, `rw21-10`, `m2b-2`) moved from Assignment 6 to the start of
  Assignment 7 in this book only, locked with Assignment 7's due date, so
  Assignment 6 is lines and planes plus conic sections (its file keeps
  its old name) and Assignment 7's introduction cites the quadric-surfaces
  section. Then the three partial-derivative problems (`rm2-pd-1`,
  `pp-28`, `q1-3`) moved from the end of Assignment 7 to the start of
  Assignment 8 in this book only, locked with Assignment 8's due date;
  Assignment 7's introduction no longer cites the partial-derivatives
  section and Assignment 8's does. Review Problems #3 cites `q1-3`, so the
  pair that posts together is now A8↔RP3 rather than A7↔RP3. Finally the
  nine directional-derivative and gradient problems (`rev-gr-1`,
  `rev-gr-3`, `rm2-gr-2`, `rw23-3`, `rw21-8`, `rw17-8`, `pp-31`,
  `ex-electrostatic-plate`, `ex-isobars-low`) moved from the end of
  Assignment 8 to the start of Assignment 9 in this book only, locked with
  Assignment 9's due date, so Assignment 8 is partial derivatives and the
  chain rule, and Assignment 9 is gradients plus tangent planes (its file
  keeps its old name); Assignment 8's introduction no longer cites the
  directional-derivatives section and Assignment 9's does. Then seven
  problems left Assignment 9 for Review Problems #3, in this book only
  (Nov 2026): `pp-31`, `ex-electrostatic-plate` and `ex-isobars-low` (with
  the paragraph that introduces the last two) after `ex-fall-line`, then
  `rev-tp-2` (its statement now names the tangent plane it uses, which
  `rev-tp-1` finds in Assignment 9), `rev-tp-3` and `pp-33`, and `q1-2`
  after `q2-2`. Their locks came off, since review solutions are public, so
  Assignment 9 was eleven problems; then `rw17-8` (its problem 6) followed
  them into Review Problems #3, after `rw22-7`, so it is ten. Its introduction names Section 4.6 in
  plain text, so that it could be posted before that section. Likewise
  `exer-parallel-tangent-plane` (Assignment 10's problem 6) moved to Review
  Problems #4, before `exer-xy-on-circle`, with its lock off, so Assignment
  10 is ten problems. Do not sync assignments 4-10 from M13-Mehdi, or carry
  these moves into it, without asking.
- Review Problems #2 and #3 differ from their M13-Mehdi copies the same
  way: the four quadric-surface problems of Review Problems #2 (`rs19-3`,
  `rs-multiselect-quadrics`, `ex-3d-parabolic-cylinder`,
  `ex-3d-cylinder-paraboloid-solid`) open Review Problems #3 in this book
  only, which now cites the quadric-surfaces section while #2 no longer
  does; and #2's six starred problems close it: the Runestone proof
  `rs-parsons-no-work` (starred at the instructor's request), then
  `ex-cross-circular-motion`, the three projectile exercises and
  `exer-parabolic-antenna`. Do not sync these two review sets from M13-Mehdi
  without asking.
- `sample-past-exam-1.ptx` (page `worksheet-sample-past-exam-1.html`) is a
  copy of the instructor's completed-notes worksheet Sample Past Exam 1,
  solutions included, after Review Problems #1; its four topic links point
  at this book's ids. It is live, and `desk_action.py` can toggle it by the
  key `sample-past-exam-1`; the desk panel does not list it.
- `sample-past-exam-2.ptx` (page `worksheet-sample-past-exam-2.html`) is a
  past second midterm with solutions, transcribed from the instructor's
  solutions PDF, placed right after Review Problems #2: point values left
  out, rules worded as in Sample Past Exam 1, seven topic links pointing at
  this book's Chapter 3 ids. The same file, with the completed-notes ids,
  is in MATH13-Instructor. It is live, `desk_action.py` toggles it by the
  key `sample-past-exam-2`, and the desk panel does not list it.
- `exam-1.ptx` (page `worksheet-exam-1.html`) is this quarter's Exam 1
  with solutions, transcribed from the instructor's answer key (the
  solutions from its revised version) and
  placed right after Sample Past Exam 1; the same file, with the
  completed-notes ids, is in MATH13-Instructor. It is live, the desk
  script toggles it by the key `exam-1`, and the desk panel does not
  list it.
- `exam-2.ptx` (page `worksheet-exam-2.html`) is this quarter's Exam 2
  with solutions, transcribed from the instructor's solutions PDF
  (MATH13-Exam2-Fall2026-Solutions) and placed right after Sample Past
  Exam 2: point values kept as on Exam 1, no formula sheet (the exam had
  none), the five sketches of Problems 4 and 5 redrawn in TikZ, seven
  topic links pointing at this book's Chapter 3 ids. The same file, with
  the completed-notes ids, is in MATH13-Instructor. It is live, the desk
  script toggles it by the key `exam-2`, and the desk panel does not
  list it.
- `sample-past-exam-3.ptx` (page `worksheet-sample-past-exam-3.html`) is
  the instructor's Spring 2026 third midterm with solutions, placed right
  after Review Problems #3: points in the titles as in Sample Past Exam 1,
  the four quadric graphs of Question 2 redrawn in TikZ as outlines, its
  conics question replaced by a conceptual partial-derivatives one and a
  tangent-plane Question 7 added, both at the instructor's request. The
  same file, with the completed-notes ids, is in MATH13-Instructor. It is
  live, the desk script toggles it by the key `sample-past-exam-3`, and the
  desk panel does not list it.
- `exam-3.ptx` (page `worksheet-exam-3.html`) is this quarter's Exam 3
  with solutions, transcribed from the instructor's solutions PDF
  (MATH13-Exam3-Fall2026-Solutions) and placed right after Sample Past
  Exam 3: five problems worth 20 points and the two optional bonus problems
  6 and 7 (6 points), points in the titles as on Exams 1 and 2, no formula
  sheet. The hyperboloid of Problem 4 is drawn in Asymptote and the
  hyperbola of Problem 7 in PreFigure, at the instructor's request. Its
  topic links and the link to the Mixed Derivative Theorem point at this
  book's ids; the same file, with the completed-notes ids, is in
  MATH13-Instructor. It is live, the desk script toggles it by the key
  `exam-3`, and the desk panel does not list it.
- `final-review-session.ptx` (page
  `sec-exercises-final-review-session.html`, the last section of the
  book, after Review Problems #4) embeds the instructor's final exam review
  deck, `assets/final-review-slides.html`, in an iframe: twelve problems
  with solutions in numerical order, a menu of the problems on the first
  slide, no timers and no split into sessions, and a Save as PDF button
  that prints every slide, one to a page. It was added **unposted** (Dec 2026) at the
  instructor's request: its include is wrapped UNPOSTED in
  `exercises.ptx`, and `desk_action.py post-notes final-review-session`
  posts it; the desk panel does not list it. While it is unposted the
  deck file is still copied to the site's `external/` directory, so it
  is reachable by its direct address, though nothing links to it. The same section and deck
  are in MATH13-Skeletal-Instructor and MATH13-Instructor (live there);
  keep the three copies identical apart from the book address in its
  print paragraph. The deck is one self-contained file built outside
  these repositories, so replace the whole file rather than editing it.
- Postings are tracked only on the desk panel — the syllabus's
  posted-materials table was removed at the instructor's request, so no
  posting action touches the syllabus repo. Page filenames come from
  xml:ids (assignments are `worksheet-assignment-<n>.html`).

## Where the content comes from

Every section here is a transformation of a section of the **full
lecture notes**, a separate public repo: `mahmadi-ops/M13-Mehdi`.

```bash
scripts/sync-lecture-notes.sh      # clone/refresh .reference/lecture-notes/
```

That puts the book's `source/` and `publication/` in
`.reference/lecture-notes/` (gitignored; ~2 MB, shallow + sparse).
**Read the original before writing a skeletal section** — do not
reconstruct the mathematics from scratch. The original supplies the
wording, the numbering, the figures, the `latex-image` code, the
prefigure diagrams and their accessibility annotations.

Chapter map (full notes → this book):

| Full notes                          | Source files                          | Skeletal |
| ----------------------------------- | ------------------------------------- | -------- |
| Ch 1 · Hyperbolic Functions (7.3)    | `ch-7-3.ptx`                          | `ch-hyperbolic-skeletal.ptx` |
| Ch 2 · Series and Sequences          | `ch-10-2`, `ch-10-8`, `ch-10-10`      | `ch-series-skeletal.ptx` + `sec-skel-series-*.ptx` |
| Ch 3 · 3D Space and Vector Algebra   | `ch-12-1`, `ch-12-2`, `Dotproduct`, `the-cross-product`, `Parametrization`, `ch-12-5`, `Conics`, `QuadricSurface` | `ch-geometry-skeletal.ptx` + `sec-skel-geom-*.ptx` |
| Ch 4 · Functions of Multiple Variables | `ch-14-1`…`ch-14-4`, `directional-derivatives`, `TangentPlanesDifferentials`, `extreme-values-saddle-points`, `LagrangeMultipliers` | `ch-functions-multiple-variables-skeletal.ptx` + `sec-skel-fmv-*.ptx` |

The sparse checkout covers `source/` and `publication/` only, so a
section that keeps a video or an interactive needs its asset pulled
separately and copied into `assets/`:

```bash
git -C .reference/lecture-notes sparse-checkout set --no-cone \
    source publication assets/videos/<name>.mp4
```

Reset it to `source publication` afterwards so the cache stays small.

Where a section of the full notes `xi:include`s a file of its own, the
skeletal section includes a skeletal copy of it too:
`art11-projectile-incline.ptx` → `act-skel-geom-projectile-incline.ptx`,
and 4.5/4.7's three companion files → `subsec-skel-fmv-scalar-fields.ptx`,
`exercises-skel-fmv-gradient-applications.ptx`, and
`subsec-skel-fmv-why-second-derivative-test.ptx`.

Three traps when writing a new section, each of which costs a build:

- XML comments may not contain `--` (use parentheses instead).
- A bare `<` or `>` inside a `latex-image` that is not wrapped in `CDATA`
  has to be written `&lt;` / `&gt;`.
- `\$` in a `latex-image` is a *literal* dollar, not math mode, so any
  `\Delta`, `\to` etc. after it lands in text mode and LaTeX fails. Easy
  to introduce when generating a tikz box from a script that escapes `$`.

## The skeletonizing recipe

See `.claude/skills/skeletonize/SKILL.md` for the full rules. In short:

- **Keep** objectives, definitions, theorems, `assemblage` summaries,
  problem statements, real-world applications, videos and interactives.
- **Replace** every derivation, computation and solution with a blank
  `latex-image` workspace box, preceded by a **one-line parenthetical
  instruction** naming what to do — not how. Terse. The calibration
  target is `source/sec-skel-series-binomial.ptx`.
- **Graphs**: complex plots are reproduced in full, then followed by
  blank boxes that ask the student to read properties off them. Simple
  shapes are left as empty space or an empty grid to draw on. The
  calibration target is the `sec-skel-hyp-graphs` section of
  `ch-hyperbolic-skeletal.ptx`.
- Every `xml:id` is prefixed `skel-` (or is `sec-skel-…` / `fig-skel-…`)
  so this book and the full notes can coexist.
- A header comment in each file records which original it mirrors and
  what was done with the figures.

## Runestone interactive exercises

A handful of auto-gradable Runestone problems live in `review-problems-2.ptx`
(three Chapter 3 ones), `review-problems-3.ptx` (the quadric-surface
multiple-select and two Chapter 4 ones) and `review-problems-4.ptx` (a card sort).
They came from a sampler worksheet, `exercises-runestone-samples.ptx`, that
held one example of each question type; the sampler was dissolved into the
review sets once the formats had been evaluated. What it established:

| Type | Markup that triggers it |
| ---- | ----------------------- |
| `truefalse` | `statement/@correct` |
| `multiplechoice` | `statement` + `choices` (2+ correct choices give checkboxes) |
| `fillin-basic` | `statement//var` (answers live in a sibling `setup`) |
| `parson` | `statement` + `blocks` |
| `cardsort` | `statement` + `cardsort` |
| `clickablearea` | `statement` + `areas` |

(see `pretext-assembly.xsl`, `mode="exercise-interactive-attribute"`).

Three types are unused. **`matching`** is unusable here: PreTeXt emits no
static representation for it, so on the web target the exercise renders as a
bare title with no statement and no items — reproduced with a minimal example
under both 2.44.0 and 2.45.0. A multiple-select `multiplechoice` is the
substitute. **`coding`** (an ActiveCode cell) has no role in this course.
**`shortanswer`** (`statement` + `response`, instructor-graded) shows its
response box only on Runestone — the static template in
`pretext-runestone-static.xsl` skips the `response` element, so a web build
shows the prompt alone. That is PreTeXt's design, not a defect.

Two more things to know:

- All but `truefalse` are **dev-schema** elements, so the two review-problems
  files that hold them must be validated with the CLI's dev schema option;
  the stable schema reports false positives on them.
- A Parsons block is line-oriented: keep the content of each `<m>` on one
  source line, or the newline splits the `\( \)` delimiters and MathJax
  leaves the LaTeX as literal text.

Hints, answers and solutions are suppressed in the Runestone build by
`publication/publication-runestone.ptx`; due dates and release are set in the
Runestone instructor dashboard, not in the source.

## Building

```bash
pretext build web      # output/web
pretext build print    # output/print (PDF — this is what students annotate)
pretext view web

scripts/build-site.sh  # both, with the PDF copied into output/web
```

Validate XML before building: `xmllint --noout source/<file>.ptx`
(or `python3 -c "import xml.etree.ElementTree as ET; ET.parse('source/<file>.ptx')"`
where xmllint is not installed).

### The PDF buttons

The navbar carries the **Book PDF** and **Section PDF** buttons of the
MATH 53 notes (Dec 2026; the same code is in every MATH 13 and MATH 14
book, skeletal and completed, so keep the copies alike): the book button on
every page and, on a section's pages (its subsections included), its
outlined twin for that section's own PDF, which shows the section number on
phones. The pieces:

- `project.ptx` — the print target's `output-filename` (`math13-skeletal-notes.pdf`),
  and `latex.preamble.late` on the print and latex targets: a hook that
  starts every section on a new page, except the first section of a
  chapter, which stays under the chapter heading.
- `scripts/build-site.sh` — copies the PDF into `output/web/` and runs
  `scripts/split_section_pdfs.py --new-pages`, which cuts it at those page
  breaks into `output/web/section-pdfs/<section id>.pdf` and writes
  `output/web/pdfs.json` (the book PDF, and every page name mapped to its
  section's file). It matches the PDF's bookmarks to the web table of
  contents chapter by chapter, skips with a warning anything that does not
  line up, and never fails the build. The Exercises chapter's worksheets are
  not sections and get no file, and `--skip sec-exercises-` passes over
  its Final Exam Review section.
- `assets/custom.js` and `assets/custom.css` — read `pdfs.json` and draw
  the buttons. Without it (a plain `pretext build web`) there are none, so
  use the script to check them.
- The files follow the Posting Desk: an unposted section has no file and
  no button, and posting it brings both back on the next deploy.

Do **not** give the print target a `deploy-dir` to publish the PDF: that
makes it a deploy target, which switches `pretext deploy` from its
"default_target" strategy to Pelican and would publish all 154 MB of
`output/print` rather than the 3 MB PDF.

Deployed to GitHub Pages by `.github/workflows/pretext-deploy.yml`
at https://mahmadi-ops.github.io/M13-Skeletal-Notes/
