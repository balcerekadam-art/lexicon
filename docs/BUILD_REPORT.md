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

---

# BUILD 001.2 / EXAM ENGINE v0.3
Date: 2026-12-03 · release candidate for owner review

## Baseline and scope
Build 001.1 v0.2 deployed at 981110efb50fdde6624d2472d6e2097e1ee4f65b; owner confirmed UI works and liked the dark theme. Existing content and grammar preserved byte-for-byte; Full Unit Test replaced by a practice paper. Essential Unit Test remains the original quick mixed session. The owner requested authentic self-assessment, multiple forms, contexts, reading and True/False. The 40-point marking scheme, 36 response fields, A/B/C versions, and delayed answer key are implementation choices subject to academic acceptance.

## New features
- 18 original reading passages and 18 original cloze texts, four True/False and four comprehension questions per passage, 174 original contextual sentence prompts. All six units represented. No textbook exercise or text copied.
- 8 typed translation items (4 in each direction), 12 gap items in three four-word banks, 8 cloze gaps, 4 True/False and 4 two-point reading MCQs. 28 unique lexical entries in sections A–C. Vocabulary sampled; cloze and reading tied to the version. Provisional official titles and ranks flagged in the vocabulary data are excluded from scored questions. No time limit or pass threshold.
- Whole paper, answer edits, completion count, explicit confirmation before submitting blanks, score by section, complete answer key, reading explanations and completed cloze, repeat/new version. Answers not persisted. Strict stored translation variants; not a secure assessment system or a complete semantic marker.
- Local Check form layout fix, preserved dark theme. Separate exam engine/UI/data modules, updated offline manifest cache key. Existing grammar and script content untouched.

## Actual tests
- `node tests/engine.test.mjs`: PASS (4800 generated sets, 355 entries, 22 grammar tasks).
- `node tests/exam.test.mjs`: PASS (18 reading/cloze versions, 1800 complete papers, 40/40 score, blank score, mixed deductions, section counts, unique terms and eligibility).
- `python tests/exam_dom.py`: PASS (18 full paper flows, 390 px, edits, progress, delayed review, 40/40 and 0/40, blank confirmation, repeat reset, all 36 answer reviews, Check within panel, no page errors).
- `python tests/dom_smoke.py`: PASS (6 units, both vocabulary sets, bidirectional flashcards, search, 48 practice flows, 6 quick essential tests, grammar regression, mobile width).
- HTTP/offline Chromium test BLOCKED by environment (ERR_BLOCKED_BY_ADMINISTRATOR). In-memory browser tests do not exercise actual module loading or service-worker activation. Safari/iPad and installed PWA/offline update still pending.
- Academic review of all questions, translation variants and syllabus alignment pending. Reading passages are short B1–B2-oriented practice texts, not formal level-certified material. User can self-review correct alternatives not stored by the engine. Full means sampled unit scope, not every term tested in a single attempt.

## Deployment protocol
Preserve baseline and candidate branch; publish exact changed files in one non-force fast-forward commit. Verify blob hashes and deployment. No change to public visibility or approved branding. Owner review before student distribution.


---

# BUILD 001.3 / REFINEMENT v0.4
Date: 2026-12-03 · release candidate for owner review

Owner approved streamlining and stage icons. Four unit tiles replace nine. Vocabulary integrates existing examples, translations, notes and scope switch; Flashcards adds scope and mixed directions; Vocabulary Practice integrates the previous quick test as Mixed Practice (15 questions) with mistakes review; Exam Centre retains all 18 existing papers. Older deep links remain functional for compatibility. No persistent progress or true pair matching introduced. No changes to learning data or scoring engines. Cache name bumped; existing colours and L/X logo retained.

Tests run: Node engine 4800 sets PASS; Node exam 1800 papers PASS; Chromium in-memory six unit screens with four icons, 36 flashcard configurations, 48 practice paths, 12 complete mixed sessions and scope-preserving returns, search/filter, grammar and mobile width PASS; Chromium 18 full exam flows at 390 px PASS. HTTP smoke blocked by ERR_BLOCKED_BY_ADMINISTRATOR; real module imports, service worker, offline, Safari and academic acceptance not verified. Legacy Match it remains a multiple-choice exercise pending BUILD 002. Long-term My Progress remains BUILD 003.

Deployment: preserve main c9b4ad9f12f5a19d45154256e82f4187bd9e5dbb, stage candidate, verify hashes, non-force update of main and check Pages workflow. Owner test before student distribution.


# BUILD 001.4 / SHOWCASE v0.5 — 2026-12-15

Scope: premium Academic Command home, icons, source attribution and prototype notice, bordered 46px Back controls, Polish-default bilingual interface (UI only, local preference where supported). Language switch preserves answers and active sessions. Content, engines and exam questions unchanged. Cache updated to include app/interface.js. Baseline f1e68bafb8d1bc11812bf3d1da86b44f2f23472e. Prior build must be retained on a backup branch before updating main.

Tests run: Node engine 4800 sets PASS; Node exam 1800 papers PASS; Chromium in-memory dom_smoke (six units, flashcards, 48 practice paths, 12 mixed sessions, grammar, mobile width) PASS; exam_dom (18 full papers, scoring, unanswered confirmation, review, Check containment) PASS; showcase_dom (PL default, EN toggle, navigation, four icons, unchanged content, answer retention, Back target >=44px, 390px width) PASS. Visual screenshots checked at 390px. HTTP/route-backed Chromium blocked by environment ERR_BLOCKED_BY_ADMINISTRATOR; real origin storage persistence, Safari, PWA and offline not tested. No academic approval or official university endorsement implied. GitHub Pages deployment to be confirmed after commit. No changes to Match It or My Progress roadmap.

# BUILD 001.5 / FOUNDATION v0.6 — 2026-12-15

Scope: approved five additions: four-stage guide, install guidance, anonymous project credits and development history, local British English pronunciation on vocabulary and English flashcard side, targeted revision from practice and submitted exam A–C. Footer credit exactly “Inspired by magnificent work of J.W.”; current textual files redacted, public Git history not rewritten. Stored data: term and unit IDs, error counts and correct streak only, no student accounts or typed answers. Two successive correct answers retire a term; maximum 15 PL→EN questions per targeted session; clear list with confirmation. Local storage failure falls back to memory with a visible notice. No silent US or remote voice fallback; real device speech depends on local en-GB voice. Full progress analytics still planned. All three teaching JSON files and both scoring engines unchanged.

Test results: Node engine 4800 sets PASS; Node exam 1800 papers PASS; Node support.test.mjs PASS (simulated storage reload, denial, reset, unit separation, speech routing); Chromium DOM regression PASS (48 practice paths, 12 mixed sessions, 18 complete exam flows, Showcase bilingual and retention checks); foundation_dom.py PASS (3 help routes PL/EN, 71 audio buttons and simulated playback, exercise error capture, two correct retire, submitted exam 28 lexical terms, simulated storage, 390 px). Real audio, persistent browser-origin storage, HTTP/PWA/offline and Safari not tested. Academic and owner acceptance pending. Deployment baseline 9d862e0d732c5b8296b51ce96da732439f9592f8; protect before fast-forward.

# BUILD 001.6 / NAVIGATION v0.6.1 — 2026-12-15

Owner requested a prominent one-click Home button next to Back. Added bilingual Home shortcut and house icon in the shared navigation and flashcard controls; no duplicate on home itself. In-app Back, Home and brand links confirm before discarding an active examination. Cancelling leaves answers intact; this does not protect browser history, reload or tab close. No content, marking, revision or speech changes. Cache key and visible version updated. Baseline 8a5febec26a68e7658f81f77018ebefa06586cd5.

Actual tests: Node engine 4800 sets PASS; exam 1800 papers PASS; support PASS; Chromium navigation_dom.py PASS (16 routes, PL/EN, Back/Home, flashcards, practice, exam cancellation, acceptance and review, 320/390 px); showcase_dom.py and foundation_dom.py PASS. In-memory DOM only, no real HTTP, Safari, installed PWA/offline or audio verification. Preserve baseline before publishing.

## BUILD 001.7 KNOWLEDGE — 2026-12-15 — v0.7
Owner-approved UI freeze and discreet credit on About page. New separate starter data bank: 30 units, 360 terms, 240 essential; 715/471 overall. Parts 2 and 6 unavailable. New exams not yet authored, explicit placeholder. Original content and scoring preserved, no CSS changes. Node: 4800 baseline, 2400 expansion, 1800 exam sets, support PASS. In-memory Chromium: expansion routes (30 units), navigation 16 routes, baseline 48 practice paths/12 mixed sessions, grammar, 18 exam flows PASS. Actual device audio, storage, Safari, HTTP and offline pending. Academic review and expansion pending. Base e4475126ac4d265fe74b8d1b9f11265abce88b1d.

## BUILD 001.8 DEPTH / v0.8 — 2026-12-15
- 220 new independent vocabulary entries (144 Essential), all nine Semester 3 units. Total 935 / 615. Existing entry IDs, content and earlier exams preserved.
- Road Accidents: 35 contextual items, three original reading and cloze variants; 21 examinations overall. Remaining eight units in Semester 3 awaiting exams. Vocabulary remains draft pending academic review.
- Frozen stylesheet and scoring engines unchanged. Node tests: 4800 baseline + 2400 expansion sets, 2100 papers, support PASS. In-memory Chromium: 21 full examination flows, all 30 expansion units, 48 baseline practice paths, 12 baseline mixed sessions, grammar, language and navigation, personal revision PASS. Real device audio, storage, HTTP/PWA/offline and Safari not tested. No official endorsement asserted.
- Baseline 77472fdf3c327680117f974930f53b12ed20edb0. Preserve before release; no force push.


## BUILD 001.9 / EXAM FACTORY v0.9
Date: 2026-12-15 · release candidate

Owner approved DEPTH and requested a discrete footer signature: `designed by A.Balcerek`. Added exact signature in existing footer in PL/EN; design remains locked. About credit and J.W. initials retained.

Semester 3: 24 new original 40-point papers (A/B/C for eight remaining units), 24 reading passages (123–138 words), 24 cloze passages with eight English meaning cues per passage, 96 true/false statements and 96 multiple-choice reading questions. Section B uses 251 distinct existing original example sentences enhanced with English meaning cues, sampled by the existing engine. This is scaffolded practice, not a secure exam or new source textbook; passages are fictional educational reports, not operational instructions. All 27 semester 3 papers and all 18 semester 1 papers are available; 45 total. No additional terms; 935 vocabulary positions, 615 essential. Railway guard note added to preserve source-specific SOK sense while flagging the British railway staff ambiguity; excluded from automatic exam scoring pending review. ID and translations unchanged. Other vocabulary and previous 21 versions unchanged.

Tests: Node exam 4500 papers PASS; expansion 2400 sets PASS; support mock PASS. Chromium in-memory 45 complete exam flows at 390px PASS; 30 expansion units, all 27 new-semester exam menus and signature PL/EN PASS. Comparison: CSS, all previous 21 versions, original base, 935 term IDs, engines and icons unchanged, one note added. Baseline 4800-set Node test was started but the combined run timed out before it reported a result; not counted as passed for this build. Actual HTTP, Safari, PWA/offline, pronunciation and academic review remain pending. No claim of academic completeness or institutional endorsement.

Base e23323ecb692245ab199735e2464e61af1b7d53e. Preserve backup before fast-forward, update cache, deploy atomically.

## BUILD 001.10 / INFERNO v0.10 — 2026-12-15
- Source inspected: Fire University Part 4, chapter contents and chapter vocabulary references (printed pp. 5–46); selected terminology plus supplementary vocabulary, independently written examples and fictional language-learning documents, not a transcription of the source. No operational procedures or reconstruction of real tragedies.
- Seven Semester 4 units expanded by 24 entries each (16 Essential/8 Additional): 252 entries, 168 Essential; totals 1103 positions, 727 Essential. All earlier 935 entries and IDs unchanged. All 21 new practice papers (A/B/C per unit), 252 contextual bank items with English meaning cues, 21 cloze passages and 21 original reading passages (118–135 words), 84 T/F and 84 MC questions. Previous 45 papers intact. The exercise texts focus on documentation, language and interpretation; review distractor plausibility, translations and terminology before academic adoption. No guarantee of full syllabus coverage.
- Design lock: CSS, two grading engines, exam UI, support, icons and earlier content unchanged. Updated status and history labels, version and cache. Retained footer credit and J.W. initials.
- Tests: Node syntax PASS; 6600 generated papers, 4800 baseline practice sets, 2400 expansion sets, support PASS; Chromium in-memory 66 full exams (390px), all 30 expanded/starter units and 16 navigation screens (320/390px), Polish/English footer PASS. Verified all previous entries, previous 45 exam banks and frozen CSS byte-for-byte or structural equality. HTTP, Safari, installed PWA/offline, real-device audio/storage and independent academic validation not tested in this build.
- Base commit ac60d21f492317a6dc288c24e8d396b3c570d74c. Candidate prepared for atomic deployment after backup; deployment status tracked on GitHub Actions. Next: Semester 5 Fire Science, Semester 7 and grammar expansion.


## BUILD 001.11 — PROMETHEUS v0.11 (2026-12-15)

Semester 5 vocabulary expanded by 144 original-context entries, 96 Essential. 216/144 in this semester; 1247/823 overall, 36 units. Three original Combustion & Extinction papers added: 36 context prompts, 3 reading texts (109–116 words), 3 cloze texts, 12 T/F and 12 MC questions; 69 total practice papers. 15 Semester 5 papers remain pending. Content is an independently selected, academically unreviewed supplement to Part 5, not a complete glossary or operational instruction. Existing materials, IDs, design and scoring engines retained.

Tests: 6900 generated papers (all 69 versions), 480 question sets in six Semester 5 units, support test PASS. Targeted in-memory Chromium: all 3 new examination flows at 390px; expansion_dom PASS (30 units, scopes, flashcards, practice, navigation and exam availability). Full expansion Node test timed out; earlier examination UI flows not rerun. Actual HTTP, Safari, PWA/offline, device speech/storage and academic validation remain open. Base commit 960425a4b85fd66727738c062107f3d3b1fe4752.

## BUILD 001.12 — PROMETHEUS COMPLETE v0.12 (2026-12-15)

Owner approved continuing PROMETHEUS. Part 5 chapter contents and vocabulary references for chapters 2–6 inspected (printed pp. 15–66). Added 15 original papers for the remaining five Semester 5 units. 180 contextual items use existing original examples with English meaning cues, 15 original cloze texts, 15 original reading passages (113–124 words), 60 T/F and 60 MC questions. The fictional educational texts focus on scientific distinctions, terminology and documentation; no operating instructions. Semester 5: 18 papers; overall 84 papers, 1247 vocabulary positions / 823 Essential. All existing 69 versions and vocabulary retained. CSS, scoring engines, navigation, personal revision, grammar and credits unchanged. Added history line and changed release/cache identifiers. Academic review and distractor difficulty assessment still required.

Tests: Node syntax PASS; targeted 1500 new papers PASS; 15 complete in-memory Chromium examination flows at 390px PASS; 30 expansion units and 66 expansion exam versions/menu routes PASS. Full 8400-paper engine run exceeded the execution limit; not counted as passed. HTTP/Safari/PWA/offline and device audio/storage not verified. Base commit d63591e017bebc86cd3500d437f0bd13e9fa89dd; previous PROMETHEUS Pages deployment confirmed successful. Candidate prepared for guarded publication. Next: Semester 7 and World of Grammar.


## BUILD 001.13 — HUMANITAS v0.13 (2026-12-15)

Owner approved continuing after PROMETHEUS COMPLETE (Pages deployment confirmed successful). Source: private Fire University Part 7 with KEY, contents printed p. 3 and vocabulary references for chapters 1–8, printed pp. 10–11, 19, 26, 32, 37–38, 44, 49–50, 55–56. Independent selection, Polish equivalents and original examples, with additional contextual terminology; no reproduction of source exercises, passages, keys or complete glossaries. Eight units expanded from 12 to 36 positions (24 Essential each), adding 192 positions / 128 Essential. Semester 7 total 288/192; overall 1439/951 across 36 units. Numbers count entries, not unique lexical items. Six original 40-point papers for Physical Fitness and Nutrition, Hydration and Recovery: 72 contextual bank items with English meaning cues, six reading and six cloze texts, 24 T/F and 24 MC questions. Educational fictional materials, not medical or operational guidance. Remaining six units / 18 papers are still pending. All previous 84 versions and lexical entries retained. Corrected semester banners for expanded semesters 5 and 7; added history line and changed release/cache identifiers. Frozen CSS, scoring engines, navigation, personal revision, grammar and credits unchanged. Academic/terminological review and distractor difficulty assessment still required.

Tests actually run: Node syntax PASS; targeted Semester 7 lexical sets (640) PASS; 600 generated papers from six new variants PASS; support mock-storage/voice PASS; six complete in-memory Chromium examination flows at 390px PASS; 30 expansion units incl. 72 expansion exam variants/menu routes PASS. Previous 84 exam objects, previous lexical records and unchanged CSS/engines/grammar/manifest/icons compared with previous ZIP. Full regression of all 9000 generated papers and older UI flows not rerun this build. Actual HTTP/Safari/PWA/offline, real-device speech/storage and academic validation remain open. Base commit 1ec4a6e51855f6742d98265fea131bb4975a6e16. Candidate prepared for guarded publication. Next: 18 remaining Semester 7 papers, then World of Grammar.


## BUILD 001.14 — HUMANITAS COMPLETE v0.14 (2026-12-15)

Owner approved continuing. Source scope checked against private Fire University Part 7, contents and chapter 3–8 vocabulary references (printed pp. 21–56). Added 18 original 40-point papers for the remaining six Semester 7 units, each with A/B/C variants. 216 context bank items from existing original examples plus English meaning cues, 18 cloze passages, 18 original reading passages (114–123 words), 72 T/F and 72 MC questions. Fictional educational texts focus on documentation, terminology, evidence, communication and accountability rather than clinical, legal or operational guidance. No source passages or keys reproduced. 108/108 planned papers, 36 units, 1439 vocabulary entries / 951 Essential unchanged. Earlier 90 papers preserved. Parts 2 and 6 remain unavailable. Academic and terminological review and distractor difficulty assessment still needed. Updated release identifiers, About history and test expectations only; frozen CSS, marking, navigation, personal revision, grammar and credit unchanged.

Actual tests: Node syntax PASS; targeted 1800 new generated papers PASS; support mock-storage/voice PASS; 18 new full in-memory Chromium exam flows at 390px PASS; 30 expansion units incl. 90 expansion exam versions/menu routes PASS. Full 10800-paper run exceeded execution limit, not counted as passed. Earlier 90 UI flows not rerun. Byte comparison of vocabulary, CSS, engines, grammar, icons and manifest and structural equality of earlier exam banks PASS. Actual HTTP/Safari/PWA/offline and device storage/audio not verified. Base f4457b0de1443f24c861f06cd37780da969bb00b; prior Pages deployment confirmed. Candidate prepared for guarded publication. Next: World of Grammar.

## BUILD 001.15 — GRAMMATICUS v0.15 (2026-12-15)

Owner approved six grammar worlds and a human, accessible teaching method: memorable Polish explanations, everyday purposes (hotel complaints, online orders, plans, rules and consequences), professional examples, forms and common mistakes. Original content, British English. Added data-driven world navigation and eight new lessons; retained and supplemented the existing two. Three active worlds (tenses, conditionals, passive); three explicitly pending (modals, reported speech, structures). 10 lessons, 104 questions in 13 groups (22 previous + 82 new; 16 typed forms), mixed tenses and conditional practice, six timeline illustrations using existing SVG style. Return to the originating lesson after practice. Existing grammar routes preserved. Polish explanations retained under English interface, results session-only, fixed accepted forms rather than semantic marking. No CSS change; all 1439 vocabulary entries and 108 examinations, marking engines, support, icons and credits preserved byte-for-byte.

Actual checks: Node syntax, grammar keys/104 questions/13 groups, support mock storage/speech, targeted 600 generated examinations (1,s7-08), in-memory Chromium full grammar (104 correct responses incl. 16 typed, incorrect marking and switching interface without losing input, PL/EN, 320/390px), navigation 16 routes with exam leave protection, expansion navigation (30 units, 90 expansion versions) PASS. Full earlier regression of 10800 generated examinations and all exam UI flows not rerun. Actual network, Safari, installed PWA/offline and device speech/storage unverified; independent teaching review pending. Base b81c714b06d8c4023ff41fb4893ead368079ddc4; Pages for HUMANITAS COMPLETE verified successful. Candidate ready for guarded publication. Further grammar worlds and advanced tenses/conditionals pending.

## BUILD 001.16 — GRAMMATICUS EXPANSION v0.16 (2026-12-15)

Owner approved further grammar expansion. Added 13 original lessons: Past Perfect, Present Perfect Continuous, Past Perfect Continuous, Future Continuous, Future Perfect, Future Perfect Continuous, Third Conditional, Mixed Conditionals, Passive Voice across tenses, Passive Voice with modals, Must/have to/should/need to, Can/could/may/might and Reported Speech: statements. Existing 10 lessons and 104 questions preserved unchanged. Each new lesson includes Polish explanations, memorable motto, practical reason, forms, uses, pitfalls, everyday and professional English examples. Added 78 lesson questions (26 typed), 15 mixed-review questions (six tenses, three conditionals, three passive, three modals); overall 23 lessons, 197 questions, 44 typed, 28 practice groups. Added reference-point timelines with accessible labels and Polish legend for relevant new tenses; existing CSS, navigation pattern and grading retained. Five worlds active; Structures and further reported/modal topics still pending. Accepts specified variants, not unrestricted free writing; grammar results are not persistent. Future forms covered in twelve lessons using conventional classroom categories, not a claim English has twelve morphological tenses.

Actual checks: Node syntax PASS; grammar.test.mjs 197 keys/28 groups incl. 44 typed PASS; support mock PASS; 600 generated examinations (1,s7-08) PASS. Chromium in-memory grammar_dom.py: all six worlds, 23 lessons, 28 complete practice sessions / 197 correct responses including 44 typed, wrong-answer feedback, preservation of typed input under PL/EN switch, navigation, 390px and 320px passive check PASS. navigation_dom.py 16 routes PASS; expansion_dom.py 30 units/90 expansion examination versions PASS. Structural comparison of previous 10 lessons and 104 questions, byte comparison of 1439 vocabulary entries/108 exams, CSS, engines, support, icons and manifest PASS. No complete 10800-paper run or all exam UI flows rerun. Actual HTTP, Safari, installed PWA/offline, real storage/voice, independent teaching review remain pending. Base 221685f38862ff3b46697d5945ed083829ae3e96; Pages for GRAMMATICUS verified successful. Candidate ready for guarded publication. Next: reported questions/requests, modal deduction and past modals, Structures, richer comparisons and production practice.


## Aktualizacja 15.12.2026 — BUILD 001.17 / GRAMMATICUS UNIVERSALIS (Project Bible v0.19)

- Właściciel zatwierdził kontynuację. D-032 design lock, D-035 praktyczne polskie wyjaśnienia, przykłady życia codziennego i zawodowego, British English. Wszystkie sześć światów aktywne. 12 nowych autorskich lekcji: Reported Speech questions/requests and instructions; Modal deduction present i Modals about the past; Used to, Be/get used to, Wish/if only, Gerunds/infinitives, Relative clauses, Articles, Have/get something done, Comparatives/superlatives. Zakres i liczebność to decyzja inżyniersko-dydaktyczna; nie oznacza kompletnego kursu ani zatwierdzenia akademickiego.
- 72 nowe zadania lekcyjne (24 wpisywane) i 16 mieszanych (4 reported, 4 modals, 8 structures, 4 wpisywane). Łącznie 35 lekcji, 285 zadań, 72 wpisywane, 42 grupy. Wszystkie poprzednie 23 lekcje i 197 zadań zachowano. Odpowiedzi oceniane kluczem, wybrane warianty, nie swobodne wypowiedzi; wyniki gramatyki nadal nieutrwalane.
- CSS, 1439 haseł/951 Essential, 108 kolokwiów, silniki punktacji, support, manifest i ikony identyczne bajtowo. Zmiany tylko w treści gramatycznej, historii, wersji/cache i testach.
- Faktyczne testy: Node syntax PASS; grammar.test.mjs PASS (285 kluczy, 42 grupy, 72 wpisywane); support mock PASS; 600 arkuszy dla jednostek 1 i s7-08 PASS; Chromium in-memory grammar_dom.py PASS (35 lekcji, 42 sesje, 285 odpowiedzi, negatywna odpowiedź, zachowanie wpisanego tekstu PL/EN, 320/390 px); navigation_dom.py PASS (16 tras, ochrona kolokwium); expansion_dom.py PASS (30 jednostek i 90 wersji rozszerzenia). Przy aktualizacji asercji testu gramatyki początkowo wystąpiła błędna oczekiwana liczba 425 zamiast 285, poprawiono, ponowny test PASS. Pełnej regresji 10800 arkuszy ani wszystkich UI nie powtarzano. Rzeczywiste HTTP/Safari/PWA/offline i niezależna weryfikacja dydaktyczna nadal otwarte.
- Bazowy commit bbe03d6d4d55e655fc7ff0e4f286ffe4ee6da522; poprzednia publikacja potwierdzona. Kandydat lokalny v0.17 do chronionej publikacji. Następny etap: pogłębienie ćwiczeń kontrastowych, gramatyczne kolokwia i większy bank produkcyjny; później MY PROGRESS.


## Aktualizacja 15.12.2026 — BUILD 001.17.1 / WORDING HOTFIX (Project Bible v0.20)

- Na życzenie właściciela zmieniono opis World of Structures: „Buduj bardziej naturalne i precyzyjne zdania.” Angielski opis bez zmian.
- Zmieniono numer wydania i identyfikator cache; CSS, dane, logika i pozostałe tłumaczenia bez zmian.
- Test ukierunkowany: Node syntax i Chromium in-memory (polska i angielska etykieta, przełączanie języka, numer wydania i stopka) PASS. Nie powtarzano pełnej regresji ani testów rzeczywistych urządzeń/offline.
- Bazowy commit 9a9686f2388533a9f82f762ea3e9a271827b9821; publikacja v0.17 potwierdzona. Następna misja: GRAMMATICUS ARENA.

## Aktualizacja 16.12.2026 — BUILD 001.18 / GRAMMATICUS ARENA (Project Bible v0.21)

- Właściciel zatwierdził plan ARENA, a po nim TRAINING CENTRE EXPANSION, MEMORIA, IMMERSION, LEXICON EDITOR i ACADEMIC RELEASE. Zachowano D-032 (zamrożony wygląd), praktyczne wyjaśnienia po polsku, naturalność polszczyzny, British English oraz kontekst życia codziennego i zawodowego.
- Nowy moduł `app/arena.js` z niezależnym bankiem `content/arena.json`, dostępny przez WORLD OF GRAMMAR → GRAMMATICUS ARENA. Cztery tryby treningowe (Grammar Battles, Build the Sentence, Error Detective, Translate It) i Grammar Exam Centre. Każdy świat ma po pięć zadań w każdym trybie: 120 unikatowych pozycji (30 wyborów, 30 rozsypanek, 30 korekt, 30 tłumaczeń); 198 zapisanych odpowiedzi/wariantów. Trening: pięć pytań z wybranego świata lub dziesięć losowanych z puli wszystkich światów; natychmiastowy feedback, wynik i pełne omówienie. Rozsypanki obsługują cofnięcie i wyczyszczenie kolejności. Wstępny dobór liczebności i podział na tryby są decyzjami inżyniersko-dydaktycznymi.
- Sześć arkuszy tematycznych (po jednym na świat) i trzy mieszane A/B/C, po 20 zadań, 40 punktów (po 2 za zadanie). Każdy arkusz: 5 wyborów, 5 zdań z podanych wyrazów wpisywanych ręcznie, 5 korekt i 5 tłumaczeń. Wersje mieszane mają 60 różnych pozycji, ale arkusze korzystają z tego samego banku co trening i arkusze tematyczne; nie są niezależnymi testami egzaminacyjnymi. Brak limitu czasu, możliwość edycji przed oddaniem, potwierdzenie przy brakujących odpowiedziach oraz opuszczaniu przez nawigację aplikacji, pełny klucz i wyniki sekcji po oddaniu. Własne odpowiedzi oceniane względem klucza z wariantami, z ignorowaniem wielkości liter, przecinków i końcowej interpunkcji; nie jest to ocena znaczeniowa. Wyniki nadal tylko na czas sesji, bez zapisu. Nie chroni przed odświeżeniem/zamknięciem strony ani historią przeglądarki. Materiały PL/EN interfejsu; polskie polecenia tłumaczeń i objaśnienia pozostają po polsku.
- Łącznie 405 zadań gramatycznych (285 dotychczasowych + 120 nowych), 35 lekcji, 9 arkuszy gramatycznych, 108 leksykalnych i 1439 haseł. Istniejące dane i CSS, silniki SCRIPT, support, manifest i ikony identyczne bajtowo. Rozszerzenie gramatyki przez nowe pliki, dodana trasa, etykiety, cache i dokumentacja. Kolejny etap: indywidualne powtórki gramatyczne i leksykalne w TRAINING CENTRE, następnie MEMORIA. Stabilne ID zadań ARENA i tagi tematów przygotowują integrację, ale jej jeszcze nie implementują.
- Faktycznie wykonane testy: `node tests/arena.test.mjs` PASS (120 pozycji, 198 wariantów, 24 pule, 9 arkuszy, pełna/częściowa/pusta punktacja, 60 różnych pozycji mieszanych), `python tests/arena_dom.py` PASS (24 sesje/120 odpowiedzi, 9 arkuszy po 40 punktów, puste oddanie, ochrona nawigacji, błędna odpowiedź, PL/EN, cofanie/czyszczenie, 320/390 px; Chromium in-memory), `node tests/grammar.test.mjs` i `python tests/grammar_dom.py` PASS (35 lekcji, 285 odpowiedzi, 42 sesje), support mock PASS, navigation_dom.py PASS (16 tras). Poprawiono selektor testu błędnej odpowiedzi i usunięto powtórzone zdanie w jednym arkuszu. Pełny expansion_dom.py nie zakończył się przed limitem czasu; nie powtarzano 10800 generowanych kolokwiów. Próba rzeczywistego HTTP zatrzymana przez politykę środowiska (ERR_BLOCKED_BY_ADMINISTRATOR), więc service worker/offline, Safari, fizyczne urządzenia i niezależna weryfikacja dydaktyczna pozostają otwarte. Bazowy commit ba5de8bfcb4a34d0dc87061bd1d3b1800e8a871c; kandydat do chronionej publikacji.


## Aktualizacja 16.12.2026 — BUILD 001.18.1 / ARENA REFINEMENT (Project Bible v0.22)

- Właściciel zaakceptował działanie GRAMMATICUS ARENA i poprosił o lokalne dopracowanie graficzne. Zgoda dotyczy tylko Areny; D-032 design lock pozostałych ekranów nadal obowiązuje.
- Pięć pełnoszerokich kart z ikonami, numerami i strzałkami, opartych na istniejących komponentach stage-tile; błękit gramatyki, złoty akcent Exam Centre. Wyrównano nagłówki ćwiczeń, pole rozsypanki, przyciski i wskaźnik postępu. Wybór arkuszy wykorzystuje karty w siatce 3 kolumn (1 na małych ekranach), wersje mieszane wyróżnione złotą krawędzią. Sekcje arkusza A–D z oznaczeniem punktów. Konkretne decyzje wizualne przyjęto w ramach prośby właściciela, do jego akceptacji. CSS wyłącznie w dopisanym bloku selektorów #arena-root; pozostałe reguły identyczne.
- Zmiany w prezentacji app/arena.js, lokalnym bloku app/style.css, wersji/cache, dokumentacji i nowym teście. Logika oceniania, nawigacja, pola odpowiedzi, istniejące dane, tłumaczenia, main.js, support, podpis i pozostałe moduły zachowane. Liczebność: 1439 haseł, 108 kolokwiów leksykalnych, 35 lekcji, 405 zadań gramatycznych, 9 kolokwiów gramatycznych. Brak zapisu wyników Areny, bez zmian.
- Testy faktyczne: Node syntax i arena.test.mjs PASS (120 zadań, 198 wariantów, 9 arkuszy; pełna/częściowa/pusta punktacja); arena_dom.py PASS (24 sesje/120 odpowiedzi, 9 arkuszy, negatywna odpowiedź, PL/EN, puste oddanie, ochrona nawigacji, cofanie/czyszczenie); arena_visual_dom.py PASS (5 kart, 9 arkuszy, sekcje A–D, min. 44 px, brak poziomego przewijania na 320/390/1024 px); ręczny przegląd renderów menu 390/1024, rozsypanki 390 i wyboru arkuszy 1024 px. grammar.test.mjs PASS (35 lekcji, 285 zadań); navigation_dom.py PASS (16 tras, ochrona kolokwium). Chromium in-memory, nie pełne HTTP; nie powtarzano całego banku kolokwiów ani pozostałych testów. Safari/PWA/offline i kontrola dydaktyczna pozostają otwarte.
- Bazowy commit 596754853d726f8d4889bad26dbeb978fcb7bd5c; publikacja v0.18 potwierdzona. Kandydat 001.18.1 do chronionej publikacji. Następna misja pozostaje TRAINING CENTRE EXPANSION.

## BUILD 001.18.2 / RENAISSANCE — 29.12.2026 (preview candidate)

Baseline: main 0f787a684e961c9e7ec43bd3ba890983c2956129. Backup branch backup/pre-renaissance-v0.18.1. No production merge.
- Implemented additive CSS theme, original LX book emblem and raster icons, 35 English grammar lesson explanations, expanded PL chrome, 30 Arena build prompt translations, initial grammar feedback translations. Original content JSON and scoring/support engines byte-identical. Local storage keys are unchanged; separate preview origin has independent storage.
- PASS Node arena.test.mjs (120 tasks, 198 accepted variants, 9 papers, full/partial/blank scoring); grammar.test.mjs (35 lessons, 285 questions, 42 groups); expansion.test.mjs (2400 question sets); support.test.mjs (mock persistence and speech). Syntax checked for changed scripts. engine.test.mjs fails its legacy 22-question assertion against the unchanged 285-question bank; exam.test.mjs timed out after 45 seconds. 
- Chromium executable in local executor missing (/usr/lib/chromium/chromium); legacy DOM harnesses could not start. Live cloud-browser preview: home rendered, language switching PL/EN, Present Simple explanation in both languages, correct grammar feedback and Arena build exercise visible in both languages; initial screenshot reviewed at desktop viewport. Found missing feedback translations, addressed a subset; further completion necessary. No full responsive/device, offline/service worker, installation or exhaustive exam UI test. Not production-ready; approval of visual direction only.
- Original JSON banks: 1439 lexical entries, 951 Essential, 108 lexical papers, 35 grammar lessons, 405 grammar exercises, 9 grammar papers. No change to mechanisms or stored records. Full localization is an open release gate, not a passed result.
