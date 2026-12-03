# LEXICON — GENESIS EXPANSION 0.2

English for Fire & Safety Professionals. Independent educational prototype for the Department of Foreign Languages at Fire University. Not an official university website.

Build 001.1 candidate: SCRIPT Semester 1, six units; existing grammar pilot retained. Static PWA for GitHub Pages; no accounts or student data. Content is independently authored and thematically aligned with Fire University Part 1 (Justyna Wieczorek), not a digital copy of the book.

Serve from an HTTP server or GitHub Pages (not file://). Keep paths intact. Run `node tests/engine.test.mjs` (Node 22), `python tests/dom_smoke.py` (Playwright + Chromium), or `python tests/smoke.py` for HTTP/offline testing. See docs/BUILD_REPORT.md.

Deployment: preserve Build 001 baseline; stage all changed files together, test before merging.
