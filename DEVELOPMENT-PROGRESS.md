# JAMB Prep development progress

## Phase 1 · 2.6.2 · 23 December 2026

**Status** — reconciliation implemented and locally tested. Release approval remains outstanding. No merge into main. Do not push to audit-and-completion while it is linked to Pages unless deployment is explicitly approved.

**Next development task** — verify that a non-publishing development branch is isolated from GitHub Pages and any deployment automation, then run the browser job from 0cc6d22 there. Require successful hosted source and browser jobs before considering integration. Keep production publishing independent of PR updates. No Pages settings changes or deployments are authorized by this checkpoint.

### Publication incident and CI

The fast-forward update to draft [PR #1](https://github.com/logicalgodswill/Jamb-Prep/pull/1) at 21164b6 triggered an automatic [Pages build and deployment](https://github.com/logicalgodswill/Jamb-Prep/actions/runs/51390873124) without deployment approval. The cancellation request returned HTTP 403. GitHub reported the deploy job succeeded. No independent live URL check or rollback was performed. The repository workflow file alone did not reveal this external publishing configuration. Check Pages settings and prior Actions runs before any future push. Main remained at 34d113e.

[Push CI](https://github.com/logicalgodswill/Jamb-Prep/actions/runs/51390875600) and [PR CI](https://github.com/logicalgodswill/Jamb-Prep/actions/runs/51390895439) passed source-audit but failed at Playwright browser dependency installation, before the browser suite ran. Detailed logs were inaccessible. The local follow-up uses the runner's existing Google Chrome or Chromium. It passed locally with Chromium. Hosted confirmation is outstanding. Commits after 21164b6 are local only.

### Preservation and conflict decisions

- Verified both audited GitHub tips before editing. Baseline branch baseline/phase1-d2a2cc8 points to d2a2cc864120edc1a6c29cf3fbdc7958d71e8f93. This remains the first-parent ancestor of phase1-reconciliation. For inspection use a separate worktree at d2a2cc8. Never force-push a rollback.
- 26b197c records main 34d113e as a second parent on development. Resolved five conflicts. Retained development SYLLABUS-STATUS.txt and VERSION.txt for the later records, app.js for validation and lesson reuse, and index.html and sw.js for root icons, matching scripts and atomic installation. Preserved the four objective maps, manifest, existing source audit and curated emulsion correction. Retained historical README.txt instead of replacing it with an older progress narrative. Both tips already included the Chemistry and English generators.
- The combined lessons-chem-eng.js stays authoritative. Main's separate lesson files remain retrievable from 34d113e. Loading both would duplicate topic units. [Review ledger](LESSON-REVIEW.md) accounts for every audited stem. Chemistry retained 5 and used existing material for 43. English retained 6, used existing material for 36 and excluded the 2 external-reading checks. Selected checks include nuclear notation, ammonium formation, surface area, amine classification, nylon-6,6, inference, clause function, modals, stress and possessives. These are editorial decisions, not independent curriculum certification.
- 4e6ba37 ports main's English rotation and ordered passage blocks, preserves development recovery guards, appends lesson checks and excludes seven redundant Physics records from new selection. Adapted English uses 5 comprehension, 10 cloze, 9 interpretation, 6 usage, 5 synonyms, 5 antonyms, 10 grammar and 10 oral questions. The extra four interpretation and six usage slots replace external reading. No novel-specific questions were added.
- 2d87788 replaces string-based zero cancellation with distinct coefficient/constant pairs. All 96 allowed initial-value combinations are tested. Legacy A/C responses to slot 1412 receive the same credit as D when resumed. New runs carry a version marker. No completed result was retroactively changed. Version, cache, UI and backup metadata advanced together.
- 21164b6 adds browser CI and fixes a reverse swipe failure reproduced over a lesson button. The scrollable page itself now accepts vertical panning and pinch zoom. Cancellation clears gesture tracking.
- 0cc6d22 removes the failed hosted dependency-install step. Local workflow command verified. This document and README record the handoff.

### Verified inventory

|Subject|Lessons including foundations|Topic checks|All lesson checks|Active practice|
|---|---:|---:|---:|---:|
|Mathematics|29|277|295|1,723|
|Physics|45|352|370|2,626|
|Chemistry|30|149|167|1,213|
|Use of English|28|140|158|856|
|Total|132|918|990|6,418|

There are 180 curated, 167 extra, 5,179 generated and 899 reused lesson records. These make 6,425 addressable exam slots. Seven retired slots remain addressable only for compatibility with previous exams. Active practice increased from 6,414 by 11 additions less 7 retirements. Lesson checks overlap practice. No new generator volume was added.

Retired → retained Physics pairs (zero-based) are 2738 → 270, 2856 → 274, 2857 → 275, 3087 → 282, 3165 → 286, 3665 → 306 and 3723 → 308. The regression checks equivalent retained records and keys. No data migration deletes user progress.

### Acceptance results

Run from the repository root with Node.js and Python 3 with Playwright installed. Set CHROMIUM to a compatible browser executable if needed.

- **PASS locally and hosted** — `node scripts/audit-content.cjs` returned zero errors and warnings. All 108 applicable topic headings are mapped. This does not measure detailed objective coverage.
- **PASS locally** — `python scripts/regression.py` using isolated Chromium at 360 × 720 and disposable storage. Compared the original 6,414 slot subject, topic, passage, stem and answer indexes to the d2a2cc8 snapshot. Choice wording is outside that fingerprint. All active records have distinct trimmed options and nonempty explanations. No exact repeated stem/passage/option set within a subject remains in the tested bank.
- **PASS locally** — 1,000 seeded 180-item orders with 1,000 English selections, 60/40/40/40 distribution, contiguous passage blocks, ordered gaps, both cloze passages and at least seven comprehension passages. No retired IDs or external reading topics.
- **PASS locally** — 18 cached URLs, opening a new offline page, offline fetches, four tab clicks and left/right touch swipes. Daily goal, syllabus checkbox, practice analytics, answer, flag and deadline persisted. Five malformed saves rejected. Legacy duplicate slot and ambiguous picks tested. Perfect score 400, expired blank score 0 and valid progress export/restore passed.
- **OPEN** — hosted browser validation, physical itel A06, installation, real update interruption, two-hour soak and full academic key review. A branch being mergeable is independent of its CI and release status.

### Remaining work in priority order

1. Close the hosted CI and publishing separation issue above. Keep PR #1 draft.
2. Introduce stable item and choice identifiers with a tested legacy mapping before moving slots. Seeded sort comparators can vary by engine. Preserve picks and explanation context through upgrades. Make backup import transactional, handle quota failures and specify active-run backup policy.
3. Scope cache cleanup to this app. Verify failed updates, offline restart, installed icons, vertical scrolling and full-length CBT on the itel A06.
4. Establish a versioned official IBASS objective matrix with teaching, example, assessment, difficulty and reviewer evidence. Audit short explanations, paraphrases, equivalent answers and generated distractors before expansion. Prioritize Chemistry practical coverage and varied English reading tasks. Keep the novel external. Measure skill breadth rather than enforcing per-topic quotas.
