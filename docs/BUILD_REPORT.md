# BUILD 001.1 / GENESIS EXPANSION 0.2
Date: 2026-12-03 · candidate, not deployed

## Scope
- All six Part 1 themes; 355 entries / 231 essential; independently written example sentences, not a reproduction of the source glossaries.
- Original PSP IDs preserved; added rank reference and further terminology.
- Multi-unit URL routing; legacy deep links default to unit 4; practice and tests now support essential and full.
- Dark navy theme, gold and red accents; independent L/X logo retained. Grammar JSON and icons unchanged.
- Corrected gap selection and distractor uniqueness; common English alternatives; Polish gap cues. New cache version.

## Tests
- Node engine.test.mjs: PASS, 4800 generated sets, all 355 gap examples, unique IDs, grammar keys.
- Chromium in-memory DOM smoke: PASS, 6 units, both vocabulary sets, search, bidirectional flashcards, 48 practice entry paths, 12 completed 15-question tests, grammar regression, mobile width. HTTP imports and service worker deliberately not exercised.
- HTTP smoke: BLOCKED (ERR_BLOCKED_BY_ADMINISTRATOR). Longer DOM variant timed out; dedicated dom_smoke.py passed. Safari, installed PWA, actual cache upgrade, offline: NOT TESTED.
- Content review: source themes checked; selected vocabulary, not all source glossary entries. Institutional titles/ranks provisional; IB1 syllabus alignment and academic acceptance pending. No claim of official endorsement.

## Limitations
Match it is still a sequential multiple-choice exercise. Full test samples from entire unit; not every term tested in a single session. English in Context is example browsing plus gap practice. Pronunciation, difficult-term marking, progress persistence and additional grammar planned.

## Deployment
Original GENESIS 0.1 ZIP retained unmodified. Candidate is not pushed to GitHub. Preserve current main as baseline and test candidate branch; publish all changed files in a single commit. Do not send students link until accepted.
