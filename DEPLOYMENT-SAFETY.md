# Deployment safety · Phase 2

Local development only. No remote write, merge, workflow dispatch, settings change or cancellation is authorized.

GitHub Actions lists the active dynamic workflow `dynamic/pages/pages-build-deployment` and the checked-in `.github/workflows/source-audit.yml`. The latest successful [Pages run 51390873124](https://github.com/logicalgodswill/Jamb-Prep/actions/runs/51390873124) is a dynamic event on audit-and-completion at 21164b65fc45c9208227f41373ac6190f6e26fe4. The preceding successful Pages run 50993606736 used the same branch at d2a2cc8. The development push advanced that branch and triggered GitHub's managed Pages build. Neither the PR review state nor the failed CI jobs gated publication. The source audit runs on pushes to audit-and-completion, PRs targeting main and manual dispatch. It has read-only contents permissions and no publishing job. Remote main remains 34d113e.

These records support automatic branch publication. They identify the last recorded deployment source, not the exact current settings or live bytes. Pages settings, deployment API and live VERSION.txt returned 403. Root is consistent with the tree but the configured directory is unverified. No other branch is certified safe merely by its name.

## Owner checklist before any remote write

1. Open Settings → Pages → Build and deployment. Record source, exact branch and folder, URL and custom domain. Compare Actions → pages-build-deployment and Environments → github-pages deployment history to the intended production SHA. Do not switch branches to test, as the settings change can trigger publishing.
2. Inspect Actions → All workflows, repository and organisation webhooks, installed apps and external hosting integrations for push, pull_request, workflow_run and branch patterns. Verify a candidate development ref cannot match any publish trigger. Keep work local until verified.
3. With separate approval for settings changes, choose GitHub Actions as Pages source instead of publishing directly from a development branch. Protect the github-pages environment with required owner review, prevent self-approval where available, limit deployment to protected main and disable bypass. If the plan cannot enforce review, keep publishing disabled until equivalent safeguards exist. Plan for possible availability changes.
4. Keep CI read-only on development PRs. Require source and browser jobs on protected main. In a separately reviewed release workflow allow only workflow_dispatch from main, verify the selected commit and successful checks, stage an allowlist of static assets and require environment approval before the deploy-pages job gets pages:write and id-token:write. Never publish the repository directory or backups wholesale. No such workflow was installed here.
5. After owner approval for a CI-only push, confirm Actions shows only expected tests and Pages deployment history stays unchanged. A production merge and a release each require explicit approval.
