# JAMB 350+ PWA — starter version

This is the first working foundation of your personal JAMB preparation app.

## Included
- Installable PWA structure (manifest + service worker)
- Offline caching after the first successful load
- Local study-time tracking
- Focus timer
- Daily goal selector (2 to 6 hours)
- Four subject sections with starter topic outlines
- Progress saved in the browser on this device

## Publish free with GitHub Pages
1. Create a GitHub account and a new **public** repository, e.g. `jamb-350-pwa`.
2. Upload all files and folders from this ZIP to the repository root. Keep the folder structure.
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Open the provided HTTPS address in Chrome on Android.
6. In Chrome, use the three-dot menu → **Install app** or **Add to Home screen**.

## Important
- This is a starter MVP, not the complete syllabus/question bank yet.
- Service workers require HTTPS (GitHub Pages provides HTTPS) or localhost.
- Progress is currently stored only on this browser/device. Clearing site data can erase it.
- The first load needs internet; after the assets are cached, the app shell opens offline.
- No personal data is uploaded to a server.
- Before relying on study content, we will align lessons and practice questions with the current official JAMB syllabus.
