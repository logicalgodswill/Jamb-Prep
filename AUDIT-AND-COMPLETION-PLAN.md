# Repository audit and completion plan — 21 December 2026

## Repository and safety
- Repository: logicalgodswill/Jamb-Prep
- Work branch: audit-and-completion
- Default branch: main (left untouched)
- The connected GitHub account has push/admin permissions. Changes in this phase are committed only to the work branch.

## Verified application structure
- Four main tabs: Home, Learn, Practice and Progress.
- PWA manifest and service worker are present.
- The three icon files are at the repository root. The HTML, manifest and service worker all reference the root paths (icon-192.png, icon-512.png and icon-maskable-512.png). The earlier audit note claiming an icons/ path mismatch was incorrect.
- README.md already describes the current 2.4.x app and does not contain the alleged Version 0.2 preview text. The earlier audit note about README being stale was incorrect.
- 24 foundation/bridge lessons are defined in app.js (six per subject).
- Dedicated topic lessons currently include 23 Mathematics, 39 Physics, 22 English and 24 Chemistry lessons (108 total). Together with the 24 foundation/bridge lessons, the app has 132 guided lessons. All roadmap topic headings are mapped, but detailed objective coverage and academic validation remain incomplete.
- The syllabus roadmap has 23 English, 23 Mathematics, 39 Physics and 24 Chemistry topic entries (109 total). The roadmap is topic-level, not a complete line-by-line objective map.

## Question-bank inventory (source-level counts)
- The CBT builder targets 180 questions: 60 English and 40 each in Mathematics, Physics and Chemistry.
- The four primary authored arrays contain 156 rows before the English passage/cloze and legacy-fill logic (36 English, 40 each in Mathematics, Physics and Chemistry).
- Practice-only supplementary arrays contain 167 items (26 English, 30 Mathematics, 77 Physics and 34 Chemistry). These are not included in the 180-question CBT.
- The deterministic Mathematics generator produces 1,380 items at 60 per syllabus topic (23 × 60).
- The Physics generator produces 2,173 valid items at the current 60-per-topic request; some generated candidates are rejected by its validity filters.
- The source architecture therefore exposes a much larger practice bank than the 180-question CBT, but generated variants still require quality review and should not be described as independently authored questions.
- A static source inventory is not proof that every answer, distractor, explanation or generated variant is academically correct.

## Automated source-audit result
The Node.js source audit completed successfully on the v2.4.2 work-branch commit (GitHub Actions run 48):
- 109 roadmap topic entries detected.
- All primary question rows, passage rows and cloze rows passed structural checks.
- 167 supplementary practice items detected.
- 1,380 generated Mathematics items and 2,173 generated Physics items passed option-structure and duplicate-stem checks.
- 23 Mathematics, 39 Physics, five English and five Chemistry topic lessons detected; the ten new English/Chemistry lessons passed structure, roadmap-topic and lesson-question checks.
- Version metadata, HTML script assets, manifest icons and service-worker core assets passed consistency checks, including the new English/Chemistry lesson module.
- Result: zero errors and zero warnings.

This is structural/source validation only. It does not verify that every academic answer or explanation is correct, and it does not simulate the PWA in Android Chrome.

## Confirmed consistency defects repaired in v2.4.1

## v2.4.2 curriculum and PWA changes
- Added five dedicated English lessons and five dedicated Chemistry lessons, each with teaching sections, worked examples and three practice checks.
- Loaded the new lesson module before app initialization and added it to the service-worker core cache for offline availability.
- The prescribed novel is deliberately not assessed in-app at the user's direction. The English section retains 60 practice questions using other English skills; the UI tells learners to study the current JAMB-prescribed novel independently and does not claim an exact official English paper distribution.
1. Progress-backup metadata identified the app as version 2.1.0 while the release was 2.4.0. It now reports 2.4.1.
2. The service-worker cache name, visible footer and VERSION.txt are now aligned at 2.4.1.
3. The About text now distinguishes the 24 foundation/bridge lessons from the 62 dedicated Mathematics and Physics topic lessons, rather than advertising only 24 total lessons.

## Remaining work — priority order
1. Extend the passing automated checks to validate topic mapping, answer indices, and more of the CBT data flow.
2. Audit the Chemistry and English teaching paths. They now have five dedicated topic lessons each, but coverage remains incomplete compared with the 23 Mathematics and 39 Physics topic lessons. SYLLABUS-STATUS.txt was refreshed with the current English, Chemistry and Physics IBASS PDF sources and records that Mathematics still needs explicit current-document verification.
3. Compare every roadmap topic against the detailed objectives in the current JAMB IBASS syllabus and create an objective-to-lesson-to-question coverage map.
4. Review mathematical calculations, Physics units/formulae, Chemistry facts, English grammar and all explanations. Review generated question families for repeated templates, ambiguous wording and distractor quality.
5. Test CBT behaviour: question split, answer persistence, resume, timer expiry, flag/review, submission, score calculation and progress analytics.
6. Test PWA behaviour in a real browser: installability, first online cache, offline relaunch, offline navigation, cache update and backup/restore. Source inspection alone cannot verify browser behaviour.
7. After all checks pass, prepare a release candidate and review it before merging to main.

## Limitations
This is a source-level audit. No Android Chrome execution test has been performed in this pass, and this app is not endorsed by JAMB. The official JAMB IBASS e-syllabus remains the authority for current syllabus objectives and revisions: https://ibass.jamb.gov.ng/e-syllabus. Current PDF links and the verification boundary are recorded in SYLLABUS-STATUS.txt.


## Expanded completion mandate — requested 21 December 2026
The next phase is a syllabus-first rebuild, not a cosmetic release. The user's requirement is that no examinable syllabus topic or detailed objective be omitted, with challenging UTME-style practice arranged by increasing difficulty.

### Required curriculum standard
- Use the current JAMB IBASS syllabus as the source of truth for all four subjects. Record the exact source document, retrieval date and any uncertainty for each subject; do not infer a missing document from a third-party summary.
- Convert every official topic into a checklist of its subtopics and every "Candidates should be able to" objective into a traceable objective ID.
- Each objective must map to (1) a teaching explanation, (2) at least one worked example or model analysis where applicable, and (3) assessment questions. A roadmap heading alone is not coverage.
- Keep the user's English reading-text exclusion: no in-app questions from the prescribed novel. Mark that objective as intentionally self-study/external reading, not silently completed.

### Topic question-bank target
- Design a per-topic bank with a baseline target of 40 distinct, quality-checked questions per topic; allow 60–100 for broad, calculation-heavy or multi-objective topics where additional genuinely different items improve mastery.
- Divide questions into progressive tiers: Level 1 (core understanding and direct application), Level 2 (multi-step application and interpretation), Level 3 (challenging UTME-style reasoning, unfamiliar contexts and distractor discrimination).
- A question counts toward the target only if it is valid, syllabus-aligned, has one defensible best answer, a checked answer key and a useful explanation. Do not pad counts with trivial number substitutions, near-duplicate stems or unreviewed generated variants.
- Build deterministic generation only where parameter changes preserve validity and yield genuinely distinct problems. For language, conceptual and experimental topics, use curated question sets and passage-based assessment instead of forced numeric generators.
- Show the learner the topic's bank size and difficulty distribution; let them practise by tier, mixed difficulty, or adaptive review. Keep the 180-question CBT blueprint separate from the larger topic mastery bank.
- The 40–100 figure is a bank size per topic, not the number of questions a learner must complete in one sitting.

### Work sequence and release gates
1. Verify the exact current syllabus documents and transcribe the full objective inventory for English, Mathematics, Physics and Chemistry.
2. Build a machine-readable objective-to-lesson-to-question coverage matrix and fail the audit if any required objective has no lesson or assessment mapping (with explicit exception for the novel self-study item).
3. Expand English and Chemistry lessons and assessments from their current partial five-topic coverage; audit Mathematics and Physics lessons against every detailed objective rather than relying on their current topic counts.
4. Expand and quality-review topic banks to the target above, with subject-specific answer validation and difficulty labels.
5. Add automated coverage, duplicate, answer-index, generator-boundary, and CBT regression tests.
6. Run source/CI checks, then perform real Android Chrome installation, offline relaunch/navigation, topic practice, CBT save/resume/timer/scoring, and backup/restore tests.
7. Keep the PR draft and main branch untouched until every release gate is met. Never label generated totals as verified quality questions before review.


## Progress update — build 2.4.3
- Added six more English and seven more Chemistry topic lessons (11 English and 12 Chemistry topic lessons now exist). With the existing Mathematics, Physics and foundation lessons, the app now contains 109 guided lessons.
- New lesson module remains loaded as a core service-worker asset; cache and app/backup version advanced to 2.4.3.
- Current official IBASS English, Chemistry and Physics PDF sources were confirmed in the latest source review. Mathematics PDF could not be independently verified from the JavaScript-only IBASS portal and remains an explicit verification blocker.
- The detailed objective map and 40–100 quality-checked questions per topic are still not complete. Lesson checks are not a substitute for the planned mastery bank.


## Progress update — build 2.4.4
- Added four English lessons: synonyms, antonyms, sentence interpretation, and degree/question tags. English topic lessons increased from 11 to 15; total guided lessons increased from 109 to 113.
- Strengthened the source audit to check authored-bank duplicate stems, blank/repeated answer options, explanations, and lesson question option/key structure across all subjects. These are structural checks only; they cannot establish that a keyed answer is academically correct.
- The official IBASS English objectives include passage main points, implied meanings, grammatical functions, writer intention/mood/attitude, and synthesis; the app roadmap still needs an explicit objective-level mapping to demonstrate coverage. Prescribed reading-text assessment remains external self-study at the user's request.
- Current Mathematics syllabus PDF verification and complete objective-level mapping remain blockers. Do not call this a complete release.


## Progress update — build 2.4.5
- Expanded Chemistry from 12 to 24 dedicated topic lessons, covering all 24 roadmap entries. Each new lesson includes explanatory sections, a worked example and three practice checks.
- Chemistry's 24 roadmap entries now have matching dedicated lessons by topic label; this does not yet prove every detailed IBASS objective is taught or assessed.
- Total guided lessons are now 125: 24 foundation/bridge, 23 Mathematics, 39 Physics, 15 English and 24 Chemistry.
- Remaining high-priority work: verify Mathematics against the current official IBASS PDF; complete the detailed objective-to-lesson-to-question matrix for all subjects; audit all answer keys; expand quality-reviewed topic mastery banks; and run CBT/PWA browser regression tests.


## Progress update — build 2.4.6
- Added seven English lessons for the remaining roadmap areas. English now has 22 topic lessons; the prescribed reading-text objective remains an explicit external self-study exception.
- Added an automated exact-label topic coverage gate: every roadmap heading must map to a dedicated lesson, except the approved reading-text item. This gate also checks duplicate topic labels. It is deliberately labelled topic-level coverage, not detailed objective-level completion.
- Guided lesson inventory is now 132 (24 foundation/bridge, 23 Mathematics, 39 Physics, 22 English, 24 Chemistry).


## PWA reliability update — build 2.4.7
- Changed service-worker installation from best-effort partial caching to an all-core-assets install gate. The new worker calls skipWaiting only after cache.addAll(CORE) succeeds, so an incomplete cache cannot be treated as an offline-ready release.
- Added a source-audit assertion for the atomic cache installation. Real Android Chrome offline testing remains outstanding.


## First detailed objective matrix — Use of English
- Added ENGLISH-OBJECTIVE-MAP.md using the current IBASS English PDF. It maps all four comprehension objectives, the five Lexis and Structure objectives, and the three Oral Forms objectives to named lessons and assessment routes.
- The approved reading-text objective is explicitly marked external self-study and excluded from in-app questions as instructed.
- The matrix is a traceability document, not a declaration that every assessment key has been academically validated. Detailed objective matrices for Mathematics, Physics and Chemistry remain outstanding.


## Topic coverage gate result — 21 December 2026
- CI source audit run 123 passed on commit 515e8a39f0f1db20383d0168166f9cf5024fde8d with zero warnings and zero errors.
- Exact roadmap-heading coverage: Use of English 22/22 in-app headings (approved reading text intentionally excluded), Mathematics 23/23, Physics 39/39 and Chemistry 24/24. Total: 108 mapped headings; one explicit external reading-text exception.
- This is a meaningful curriculum-structure milestone, not proof that every detailed sub-objective is taught or every question key is correct. The English objective matrix exists; the detailed Mathematics, Physics and Chemistry objective matrices remain to be built.
- Current bank inventory remains far below the proposed 40–100 quality-reviewed questions per topic. Existing generated Mathematics/Physics variants and small authored sets are not to be marketed as fully reviewed mastery banks.


## Topic practice integration — build 2.4.8
- Integrated the questions from dedicated topic lessons into the larger topic practice bank. This allows learners to revisit lesson checks through the Practice tab; it does not alter the fixed 180-question CBT blueprint.
- Added a source-audit guard to prevent future changes from accidentally dropping lesson checks from topic practice.
- The question-bank quality target remains unmet: lesson checks are useful reinforcement, not a replacement for 40–100 distinct, academically reviewed questions per topic.


## Physics objective inventory — 21 December 2026
- Added `PHYSICS-OBJECTIVE-MAP.md` from the current official IBASS Physics PDF. It inventories all 39 numbered syllabus topics, their required objective areas, the matching app lesson, and the two current checks per lesson.
- This is an objective inventory and traceability aid, not a completed content audit. Every detailed objective still requires a covered/partial/missing verdict against the actual lesson body and assessments; two checks per topic are not enough to claim mastery-bank coverage.
- Physics source: https://ibass.jamb.gov.ng/static/media/Physics%20edited.65b8f641c277efa3d4c8.pdf


## Mathematics source and objective inventory — 21 December 2026
- Located the current Mathematics PDF URL on the official IBASS domain and recorded the limitation that the PDF text reader returned the JavaScript shell.
- Added `MATHEMATICS-OBJECTIVE-MAP.md` with the 23 syllabus topic areas and matching lesson labels. The detailed objective-to-content assessment is not complete; the official PDF still needs visual verification and each objective needs a covered/partial/missing audit.


## Chemistry objective inventory — 21 December 2026
- Reviewed the current official IBASS Chemistry PDF and added `CHEMISTRY-OBJECTIVE-MAP.md`.
- The official syllabus has 17 broad numbered topics, represented by 24 smaller app lesson units. The map records the broad topic areas and their lesson routes.
- This is an inventory, not a completed objective-level content audit. Each detailed objective still needs a covered/partial/missing verdict against lesson text, worked examples and questions, followed by academic answer-key review.


MATHEMATICS QUESTION EXPANSION — BUILD 2.5.0
- Added 22 original topic-tagged questions across 11 Mathematics topics that previously had only one or very few authored checks: Sets, Variation, Inequalities, Binary Operations, Loci, Coordinate Geometry, Application of Differentiation, Integration, Representation of Data, Measures of Dispersion, and Permutation/Combination.
- Mathematics lessons now contain 3–5 checks depending on topic; the overall lesson-check inventory rises from 285 to 307, subject to CI verification.
- These additions are a first targeted expansion, not the planned 40–100 distinct, academically reviewed questions per topic. The new items still require expert content review and full syllabus-objective mapping.
- App version, visible footer, backup metadata and service-worker cache were advanced to 2.5.0; audit minimum raised to 300 lesson checks.


PHYSICS QUESTION EXPANSION — BUILD 2.5.1
- Added one new original application question to each of the 39 Physics topic lessons, taking Physics lesson checks from 78 to 117.
- Across all four subjects, dedicated lesson checks rise from 307 to 346. The audit threshold is raised to 340.
- These are additional reinforcement questions, not 40–100-question mastery banks. Correct-answer review, full objective-level mapping and more questions per topic remain outstanding.


CHEMISTRY QUESTION EXPANSION — BUILD 2.5.4
- Added 48 original Chemistry questions: two per each of the 24 Chemistry lesson units. Chemistry now has six in-lesson checks per unit (144 total).
- Total dedicated lesson checks across all subjects are now 440: Mathematics 91, Physics 117, English 88, Chemistry 144.
- Automated audit gate raised to at least 440 total checks, six per Chemistry lesson, and four per English lesson.
- Build metadata advanced to 2.5.4. The additions remain starter practice, not 40–100 questions per topic; answer-key review and detailed objective mapping are still required.


USE OF ENGLISH QUESTION EXPANSION — BUILD 2.5.5
- Added 44 original English questions: two per each of the 22 topic lessons. English now has six in-lesson checks per unit (132 total).
- Dedicated lesson checks now total 484: Mathematics 91, Physics 117, English 132, Chemistry 144.
- Audit gate now requires six checks in each English and Chemistry lesson, at least 132 English checks, 144 Chemistry checks, and 484 total lesson checks.
- Build metadata advanced to 2.5.5. These remain introductory topic checks, not the requested 40–100 distinct questions per topic; objective-level syllabus validation and academic answer review remain outstanding.
