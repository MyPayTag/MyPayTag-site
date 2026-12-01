# Release review: account assertions after reload

Production release PR26 includes the previously merged sign-in harness. Review
discussion4749897256 identified an HTTP200-only reload assertion that could miss
a foreign account response even with the expected local session subject. This
follow-up reuses the same schema and owned-Paytag digest assertions for initial
load and reload, with bounded response wait and separate redacted error labels.
Three negative browser fixtures cover foreign Paytag, empty groups and invalid
schema returned on reload. No product auth behavior or bypass is added.

Worktree /Volumes/MiniBot/scratch/worktrees/mypaytag-reload-assertion-20261201,
branch codex/reload-account-assertion-20261201 from dev39f38e7. Hosted dev remains
frozen during the Cubid owner's separate temporary-stage pilot. No own hosted
sign-in or pilot retry is included in this test repair.

Validation: all eleven synthetic local cases PASS using the retained pinned
Playwright module and installed Chrome; hostedSignInProven remains false. Targeted
ESLint and whitespace checks pass. The first invocation lacked the optional
module override because retained node_modules predates that dev dependency;
rerun uses the already documented module/channel overrides, without installing
or changing the shared dependency directory. Local checks cannot prove a hosted
login or clear the historical physical LastPass gate.
