OFFLINE FIX FOR THE REPOSITORY SHOWN IN YOUR SCREENSHOT

Your screenshot shows icon-192.png and icon-512.png directly in the repository root.
The previous service worker expected them inside an icons/ folder. Its precache operation
therefore failed, preventing the service worker from installing. This patch matches the
flat file layout shown in your repository.

1. Extract this ZIP.
2. In your existing GitHub repository, replace sw.js and manifest.webmanifest with these.
3. Commit the changes to the main branch.
4. Wait for GitHub Pages to finish deploying.
5. Open the exact Pages site address while online and refresh it twice.
6. Leave the page open for about 10 seconds, then close it.
7. Turn on Airplane Mode and reopen the same site/app.

If the app was already installed, remove the old home-screen shortcut first and reinstall
using Chrome's menu > Install app / Add to Home screen after the site is updated.

Important: the repository must also contain index.html, styles.css, app.js, icon-192.png,
and icon-512.png at the same root level as sw.js and manifest.webmanifest. The app must
be opened through the HTTPS GitHub Pages address, not the github.com repository page.

If it still fails, send the exact public Pages URL (not the github.com repository URL)
and a screenshot of GitHub Pages settings showing the deployment branch/folder.
