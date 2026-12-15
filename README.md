# LEXICON — SHOWCASE v0.5

English for Fire & Safety Professionals. Independent educational prototype for the Department of Foreign Languages at Fire University. Not an official university website.

Build 001.4 candidate: SCRIPT Semester 1, six units; existing grammar pilot retained. Full Unit Test offers three practice papers per unit (40 points, five sections), with original contextual sentences, reading and cloze passages, delayed marking and full review. Four learning stages: Vocabulary (Essential/Full), Flashcards (scope and direction), Vocabulary Practice (including Mixed Practice), and Exam Centre. Examples and session mistake review remain integrated. No account, telemetry or persistent student results. Educational self-assessment, not a secure or official exam. The source textbook is not reproduced.

Static PWA for GitHub Pages. Serve via HTTP (not file://). Keep paths intact. `node tests/engine.test.mjs` and `node tests/exam.test.mjs` (Node 22); `python tests/dom_smoke.py` and `python tests/exam_dom.py` (Playwright + Chromium; in-memory UI); `python tests/smoke.py` (HTTP/offline; requires local HTTP access). See docs/BUILD_REPORT.md.

Deployment: preserve previous builds; stage all changed files together, test before publishing. Final academic review and device/offline verification remain pending.

SHOWCASE: Polish-default UI, PL/EN language selector, improved navigation and home presentation. Learning materials and answer keys unchanged. Run `python tests/showcase_dom.py` for in-memory interface regression.
