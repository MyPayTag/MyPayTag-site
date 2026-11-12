# Site #5 translation reconciliation

Integrated translation commit ed8acdca101a9644f43132b811b6d9f43090b395
onto site dev d020d3379044c246a5e5cf67df558f642bbd35cb in the isolated
codex/site-5-reconciled-20261112 worktree.

The only cherry-pick conflict was the locale switch persistence. Kept dev's
cookie preference and removal of the legacy fixture storage override.
The newer history pagination translations and the portal implementation remain
in the candidate. The original translation branch and worktree are retained.

Focused checks passed after reconciliation.

- pnpm check:i18n
- pnpm exec next typegen
- pnpm typecheck
- pnpm lint
- pnpm check:hosted-actions
- pnpm check:hosted-action-a11y
- pnpm check:solver-content
- pnpm privacy:route-selection
- git diff --check and staged whitespace check

Reused the existing matching dependency installation through a local node_modules
symlink. No lockfile or dependency update was needed.

The original agent's browser evidence is historical. A fresh visual check of the
reconciled candidate, especially signed-in developer and hosted-action screens,
remains pending the configured account and permitted browser rehearsal.
This local checkpoint includes no build, hosted call, publication or deployment.
