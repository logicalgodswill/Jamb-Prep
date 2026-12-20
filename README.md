# JAMB 350+ PWA — Version 0.2

## New in this version
- Four starter foundation lessons (English, Mathematics, Physics, Chemistry)
- Interactive one-question-at-a-time practice
- Correct/incorrect feedback and explanations
- Daily study timer and goal tracking
- Local persistence for study minutes, quiz attempts and completed starter checks
- Offline app-shell caching and installable PWA manifest

## Update the existing GitHub Pages project
1. Download and extract this ZIP on your phone.
2. Open your existing GitHub repository.
3. Replace `index.html`, `styles.css`, `app.js`, `sw.js`, and `manifest.webmanifest` with the files in this package. Upload the `icons` folder too if it differs.
4. Commit the changes to the `main` branch.
5. Wait for GitHub Pages to deploy.
6. Open the same app address. If the old version remains, close the installed PWA fully, open the site in Chrome and refresh. The service worker uses a new cache version (`jamb350-v2`).

## Important limitations
- This is an early learning-engine preview, not the complete JAMB syllabus or a full CBT simulator.
- Starter lesson topics are foundational examples. They must be mapped against the current official JAMB syllabus before being treated as complete coverage.
- The official syllabus portal is https://ibass.jamb.gov.ng/e-syllabus.
- Progress is saved in this browser/device only. No cloud backup or sync is implemented.
- The first updated load requires internet; cached app resources should then work offline.
