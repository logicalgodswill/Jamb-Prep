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
- Dedicated topic lessons currently include 23 Mathematics, 39 Physics, five English and five Chemistry lessons (72 total). Together with the 24 foundation/bridge lessons, the app has 96 guided lessons. This is a first expansion, not complete coverage of every topic.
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
