# LEXICON — FOUNDATION v0.6.1

English for Fire & Safety Professionals. Independent educational prototype for the Department of Foreign Languages at Fire University. Not an official university website.

Build 001.6 candidate: SCRIPT Semester 1, six units; existing grammar pilot retained. Full Unit Test offers three practice papers per unit (40 points, five sections), with original contextual sentences, reading and cloze passages, delayed marking and full review. Four learning stages: Vocabulary (Essential/Full), Flashcards (scope and direction), Vocabulary Practice (including Mixed Practice), and Exam Centre. Examples and session mistake review remain integrated. No account or LEXICON telemetry. Vocabulary error IDs and counts are stored locally where permitted; full results and reading responses are not saved. Educational self-assessment, not a secure or official exam. The source textbook is not reproduced.

Static PWA for GitHub Pages. Serve via HTTP (not file://). Keep paths intact. `node tests/engine.test.mjs` and `node tests/exam.test.mjs` (Node 22); `python tests/dom_smoke.py` and `python tests/exam_dom.py` (Playwright + Chromium; in-memory UI); `python tests/smoke.py` (HTTP/offline; requires local HTTP access). See docs/BUILD_REPORT.md.

Deployment: preserve previous builds; stage all changed files together, test before publishing. Final academic review and device/offline verification remain pending.

SHOWCASE: Polish-default UI, PL/EN language selector, improved navigation and home presentation. Learning materials and answer keys unchanged. Run `python tests/showcase_dom.py` for in-memory interface regression.

FOUNDATION: guide, install and about links; credit “Inspired by magnificent work of J.W.”; local en-GB speech when available; targeted vocabulary revision in Training Centre from practice and submitted exam A–C errors. Two successive correct answers retire a term. No cross-device sync. Run `node tests/support.test.mjs` and `python tests/foundation_dom.py`.

NAVIGATION: direct Home shortcut beside Back on all subpages, including flashcards. In-app Home, Back and brand links ask before leaving an unsubmitted examination. Run `python tests/navigation_dom.py`.

### BUILD 001.7 — KNOWLEDGE v0.7
First independent starter vocabulary wave for semesters 3, 4, 5 and 7 (30 units, 360 terms). Existing semester 1 and 18 practice examinations remain unchanged. New examinations and extended vocabulary are in development. UI frozen by owner. Designed by Adam Balcerek for Studium Języków Obcych APoż. Run `node tests/expansion.test.mjs` and `python tests/expansion_dom.py` for expansion checks (in-memory Chromium).

### BUILD 001.8 — DEPTH v0.8
Semester 3 expanded by 220 independently authored entries; 935 vocabulary positions (615 Essential) overall. Road Accidents has three original 40-point practice papers (21 total). Remaining new exam banks pending; no claim of academic completeness. Design locked. Run the existing Node and in-memory Chromium tests for regression.

### BUILD 001.9 — EXAM FACTORY v0.9
All nine Semester 3 units now have A/B/C practice papers (27 Semester 3; 45 overall). 24 new reading and cloze passages, 251 contextual items with English meaning cues. Footer: designed by A.Balcerek. Design, scoring engines and previous papers retained. One provisional railway terminology note added. Academic review and real-device checks pending.

### BUILD 001.10 — INFERNO v0.10
Semester 4: 168 additional independently selected vocabulary entries, 112 Essential; seven expanded units (36 entries/24 Essential each) with three original 40-point practice papers per unit. Overall 1103 vocabulary positions, 727 Essential, 66 practice papers. Previous IDs, examples, papers, scoring engines, credit and CSS retained. All materials are draft educational content awaiting terminology and academic review. Real-device and offline checks remain pending.


### BUILD 001.11 — PROMETHEUS v0.11
Six Semester 5 units expanded by 144 independently selected vocabulary positions (96 Essential). Three Combustion & Extinction practice papers added; remaining 15 pending. Overall 1247/823 vocabulary positions and 69 papers. Design and previous content retained. Targeted tests: `LEXICON_SEMESTER=5 node tests/expansion.test.mjs`, `LEXICON_EXAM_UNIT=s5-01 python tests/exam_dom.py`; full exam engine and expansion UI tests also passed. Full expansion Node regression timed out. Academic and actual device verification pending.

### BUILD 001.12 — PROMETHEUS COMPLETE v0.12
All six Semester 5 units now have A/B/C papers (18 in Semester 5; 84 overall). 15 original new reading and cloze passages, 180 contextual items with English cues. 1247 vocabulary positions / 823 Essential unchanged. Frozen design and all previous papers retained. Targeted Node and Chromium tests passed; the full engine regression timed out. Academic review and real-device testing remain pending.

### BUILD 001.13 — HUMANITAS v0.13

Semester 7 vocabulary expanded by 192 independent entries (128 Essential); six new Physical Fitness and Nutrition, Hydration and Recovery practice papers. Total: 1439 positions / 951 Essential, 90 examination versions. Remaining 18 Semester 7 versions pending. Existing content and frozen design preserved. Targeted Node and in-memory Chromium tests passed; academic review and real-device validation pending.


### BUILD 001.14 — HUMANITAS COMPLETE v0.14

All 36 available units now have A/B/C practice papers (108/108 planned, including 24 Semester 7 papers). 18 original reading and cloze passages, 216 contextual items with English cues. 1439 vocabulary positions / 951 Essential unchanged. Earlier content and frozen design preserved. Targeted Node and in-memory Chromium tests passed; full engine run timed out. Academic review and real-device validation pending. Next: World of Grammar.

### BUILD 001.15 — GRAMMATICUS v0.15
World of Grammar now offers six worlds (three active), 10 lessons, 104 questions incl. 16 typed forms and 13 practice groups. Polish learner-friendly explanations, everyday and professional examples, six timelines, common pitfalls, mixed practice and return to the originating lesson. Three worlds remain in development. Original content; 1439 lexical entries and 108 examination papers unchanged. Run `node tests/grammar.test.mjs` and `python tests/grammar_dom.py`. Grammar results are session-only. Academic and actual device/offline verification remain pending.

### BUILD 001.16 — GRAMMATICUS EXPANSION v0.16
23 lessons across five active grammar worlds, 197 questions (44 typed) in 28 groups. Added six tense lessons (including the less frequent Future Perfect Continuous), Third and Mixed Conditionals, two passive lessons, two modal lessons and reported statements. Added mixed passive and modal practice and extended existing tense/conditional reviews. Twelve tense/form lessons have timelines, with reference points for the new past/future forms. World of Structures and further modal/reported topics remain pending. All previous lessons, questions, vocabulary and examinations retained. CSS unchanged. Targeted Node and in-memory Chromium tests passed; academic review, real-device and offline checks remain pending.

### BUILD 001.17 — GRAMMATICUS UNIVERSALIS v0.17
All six grammar worlds active: 35 lessons, 285 questions (72 typed), 42 practice groups. Added reported questions and requests, modal deduction and past modals, eight structure lessons, and mixed practice. Earlier 23 lessons, 197 grammar questions, all vocabulary and 108 examinations preserved. Targeted Node and in-memory Chromium tests passed; academic review, real-device and offline validation remain open. Grammar results are session-only.

### BUILD 001.17.1 — WORDING HOTFIX
Owner-requested Polish wording correction for World of Structures. Targeted in-memory Chromium check passed; no other content or design changes.

### BUILD 001.18 — GRAMMATICUS ARENA v0.18
Open World of Grammar → Arena. Four practice modes and a Grammar Exam Centre: 120 new items, 198 accepted answers/variants, six topic papers and three distinct mixed papers (20 questions / 40 points each). Papers reuse the practice bank. 35 existing lessons and 285 questions, 1439 vocabulary entries and 108 lexical papers preserved. Session-only results; stored answer variants rather than semantic marking. Run `node tests/arena.test.mjs` and `python tests/arena_dom.py`. Targeted in-memory tests passed; actual HTTP was blocked, full expansion regression timed out, academic and real-device/offline review pending. Next: Training Centre Expansion.

### BUILD 001.18.1 — ARENA REFINEMENT v0.18.1
Owner-requested Arena-only visual alignment with Academic Command. Existing stage tiles, icons, grammar-blue and gold accents, exam cards and section headings. All data, grading and other modules preserved. Arena engine and UI, responsive layout at 320/390/1024px, grammar data and navigation tests passed in Node/in-memory Chromium. Actual-device/offline review pending. Next: Training Centre Expansion.

### RENAISSANCE v0.18.2 — previous release
Modern Academic Premium + reduced-motion-aware transitions. See docs/PROJECT_BIBLE.md and docs/BUILD_REPORT.md. Released and superseded by v0.20; remaining individual feedback localisation gaps are documented. Serve the branch with a static HTTP server (e.g. `python3 -m http.server 8000`) for independent testing.

### BUILD 001.20 — Training Centre Expansion (owner-approved release)
Daily training, personal revision, custom practice, quick challenge, local progress and portable LEXICON Passport JSON. No account or back end. See docs/PROJECT_BIBLE.md and docs/BUILD_REPORT.md for scope and test results. Owner accepted the private preview on 29 December 2026 and authorised production promotion. The Renaissance backup remains available.
