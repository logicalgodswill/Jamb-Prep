# JAMB 350+ Study Companion

An offline-first, installable study and practice PWA for the four UTME subjects: Use of English, Mathematics, Physics and Chemistry.

## Current build
Local candidate 2.8.0. See [2027 working evidence](curriculum/README.md). Read [deployment safety](DEPLOYMENT-SAFETY.md) before considering any remote write. Run `node scripts/cache-manifest.cjs` after editing any runtime asset. See VERSION.txt for the release identifier and SYLLABUS-STATUS.txt for the current syllabus-map scope and limitations.

The current interface includes:
- Four main areas: Home, Learn, Practice and Progress.
- A syllabus topic roadmap and topic-based practice.
- A 180-question timed CBT simulation (60 English and 40 each in Mathematics, Physics and Chemistry).
- A 120-minute CBT timer, answer review and local resume support.
- Focus timer, performance tracking, weak-topic drills and progress backup/restore.
- Service-worker caching for offline use after a successful online load.

## Study-first checkpoint

See [development progress](DEVELOPMENT-PROGRESS.md) for the current inventory, local test results, publishing restrictions and next task. The [2.6.1 checkpoint](STUDY-FIRST-CHECKPOINT.md) is historical. Check Pages automation before pushing. Updating the draft PR branch has triggered automatic publication.

## Important academic limitations
- The 180-question CBT is a practice simulation, not an official JAMB paper.
- Questions are original practice items, not authenticated past questions.
- The roadmap maps syllabus topics; it does not by itself prove that every official objective is taught or assessed.
- The prescribed Use of English reading text must be studied separately.
- Confirm the current syllabus and any updates through the official JAMB IBASS e-syllabus: https://ibass.jamb.gov.ng/e-syllabus

## Running and deploying
This is a static web app. Serve the repository root over HTTPS (GitHub Pages is suitable). Open it online once so the service worker can install and cache the app shell. Then test offline mode by disabling the network and reopening the installed app.

## Progress and privacy
Study records are stored in the browser's local storage on the current device. There is no account, server-side storage or automatic cloud sync. Export a progress backup before clearing browser storage or changing devices.

## Development notes
- Keep the app's release number, footer, cache name, backup metadata and this documentation in sync.
- Do not mark a syllabus objective complete merely because its topic heading exists.
- Validate generated questions, options, answer keys and explanations before increasing advertised question counts.
- Preserve existing work by developing on a feature branch and reviewing changes before merging to main.
