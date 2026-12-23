# Study-first checkpoint — build 2.6.1

Date: 22 December 2026  
Development branch: `audit-and-completion`  
Purpose: make the existing study material usable as early as safely possible, without waiting for every planned content expansion.

## What is already present

- 132 guided lessons: 24 foundation/bridge, 23 Mathematics, 39 Physics, 22 English and 24 Chemistry.
- 907 in-lesson checks: Mathematics 277, Physics 352, English 134 and Chemistry 144.
- A 180-question timed CBT simulation: 60 English and 40 each in Mathematics, Physics and Chemistry.
- Topic practice, weak-topic drills, a focus timer, progress tracking, and local backup/restore.
- Generated practice inventory from the source audit: Mathematics 1,380; Physics 2,173; Chemistry 991; English 635. Generated variants are not equivalent to independently reviewed questions.

## What the latest automated check proves

GitHub Actions run #596 completed successfully on the latest recorded development-branch commit (22 December 2026). It reported:
- 109 roadmap topic headings mapped to lessons (22 English in-app headings plus the intentionally external prescribed reading text; 23 Mathematics; 39 Physics; 24 Chemistry).
- 907 lesson checks and the generated practice counts above.
- All configured CBT source-level contracts present.
- Zero structural errors and zero warnings.

This is a source and structure audit. It does **not** prove that every answer is academically correct, that every detailed syllabus objective is fully taught, or that the app works correctly on every Android browser.

## Study-first use plan

1. Open the deployed app online once, allow all assets to load, and install it from the browser if the install option is available.
2. Open it again with mobile data/Wi-Fi disabled. Confirm the Home, Learn and Practice screens load.
3. Start a short topic practice, answer a few questions, close/reopen the app, and confirm progress is retained.
4. Export a progress backup before clearing browser data or changing devices.
5. Begin studying from the existing lessons and use the official IBASS syllabus to mark any objective that needs extra coverage.

## Academic cautions

- The app is a study companion, not a JAMB product or endorsement.
- The 180-question CBT is a practice simulation, not an authenticated JAMB paper.
- No questions are included from the prescribed English reading text, by user instruction; study the current prescribed text separately.
- Detailed objective-by-objective coverage and independent answer-key review remain incomplete. Do not treat a topic heading or generated question count as proof of mastery.

## Development priority change

The repository does not currently provide a verified live deployment URL, and the audit workflow only runs source checks; it does not deploy the PWA. The immediate next gate is **publish the development build to a reachable HTTPS URL, then perform real Android smoke testing**, not another broad question-count expansion. Repository-owner action may be required to enable GitHub Pages or provide an existing deployment URL. After that, work should focus on high-impact academic gaps and answer-key corrections. Cosmetic changes and low-value numerical variants must not delay study access.
