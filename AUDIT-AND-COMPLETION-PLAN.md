# Repository audit — 21 December 2026

## Scope
Initial static audit of the `audit-and-completion` branch, using the repository's current source files. No production code has been changed in this audit commit.

## Verified repository state
- The app is a four-tab PWA: Home, Learn, Practice and Progress.
- The page loads `official.js`, `more.js`, Mathematics and Physics lesson/generator files, `app.js` and `calc.js`.
- The UI advertises a 180-question timed CBT (60 English + 40 per other subject), topic practice, weak-topic drills, a 120-minute timer, local progress, backup/restore and offline support.
- Dedicated structured lesson files exist for Mathematics and Physics. There are no separate `lessons-chem.js` or `lessons-english.js` files in the repository tree; any such teaching content must therefore be in `app.js` or be absent.
- `SYLLABUS-STATUS.txt` explicitly says its roadmap is a topic-level map, not line-by-line objective coverage, and that the prescribed English reading text is not included.
- `README.md` still describes Version 0.2 and calls the project an early preview, while `VERSION.txt` and the UI identify Version 2.4.0.
- The manifest and service worker request icons under `icons/`, but the repository tree lists the three PNG icons at the repository root. This is a confirmed path mismatch.
- The service worker's install routine tolerates missing assets with `Promise.allSettled`; consequently missing icon files can fail silently rather than prevent installation. The rest of the app shell may still cache.

## Risks requiring tests or repair
1. **PWA icon paths:** fix manifest, HTML and service-worker paths to match the actual icon locations, or move icons into the expected directory. Verify installability after the change.
2. **Syllabus coverage:** compare every roadmap topic against each detailed syllabus objective, not just section headings. Keep a traceable objective-to-lesson-to-question mapping.
3. **Chemistry and English instruction:** verify depth and coverage in the existing `app.js` content. Mathematics and Physics have dedicated lesson files; the repository has no separate Chemistry or English lesson modules.
4. **Question bank quality:** calculate real counts by subject/topic, detect exact and near-duplicate stems, validate four distinct options and answer indices, and review calculations and explanations. Do not treat generated variants as independently authored questions without quality checks.
5. **CBT reliability:** test resume, timer expiry, subject split, answer persistence, scoring, review flags, and result analytics.
6. **Offline reliability:** test first online load, repeat offline launch, navigation, lessons, practice, CBT and calculator with network disabled. Confirm every required asset is cached.
7. **Documentation/versioning:** reconcile README, VERSION.txt, UI footer, cache name and backup metadata.

## Immediate implementation order
- Establish automated static checks for question structure, topic mapping, duplicate stems, option validity and syllabus key coverage.
- Repair icon paths and documentation/version inconsistencies.
- Expand Chemistry and English teaching content to the same standard as Mathematics and Physics.
- Close syllabus-objective gaps, then expand the practice bank with reviewed questions and controlled generated variants.
- Run browser-level PWA/CBT regression tests before proposing a merge to `main`.

## Important limitation
This is a source-level audit, not yet a full execution test in Android Chrome or a JAMB endorsement. No claim is made that the app covers every current UTME objective or matches official JAMB questions. The official IBASS syllabus remains the authority and must be checked for revisions.
