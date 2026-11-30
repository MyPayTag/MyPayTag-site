# T1036 — automated S3 sign-in preparation, 2026-11-28

Agent codex:01a1b2b4-bbc6-7b90-bebd-f37fd0620f6f; branch
codex/31-staging-auth-acceptance-20261128; base site dev66bb4a2.

M945 requested checklist preparation; M946 superseded it with a runnable automated
acceptance test validated locally with synthetic fixtures. Picked up one linked
preparation taskT1036; T23 remains blocked on verifiedT37. No Cubid action.

Extended existing Node acceptance-script convention and existing launch-readiness
smoke document. Added pinned Playwright1.60.0 dev dependency/lockfile and a local
runner exercising actual settings/callback/Cubid SDK, not a product test-mode
bypass. Synthetic RSA discovery/token/JWKS/userinfo and portal replies are routed
inside isolated browser contexts. Fresh transaction checks and callback/issuer/
account/owned-Paytag/reload assertions are shared with future admitted staging
mode. The latter is explicit opt-in, staging-origin restricted, headed, one
attempt/no retry, and cannot bypass actual passkey/user interaction.

Validation command from this worktree:
MYPAYTAG_PLAYWRIGHT_MODULE=/Users/botmaster/.npm/_npx/5e2e484947874241/node_modules/playwright/index.mjs MYPAYTAG_BROWSER_CHANNEL=chrome pnpm check:staging-sign-in --local

Result:8PASS/0FAIL — success; wrong-account detection; wrong-portal-owner detection;
wrong-state recovery; denial recovery; token-failure recovery; discovery launch
failure recovery; bounded provider-timeout recovery. Initial setup failed because
the cached Playwright browser was absent; used installed Chrome in an isolated
profile without downloading browsers or touching the user's profile. Fixed hidden
account-menu error-copy selection in the test. Targeted discovery recovery then
passed; final complete suite passed. No application or SDK code changed.

ESLint for all three new scripts and whitespace check PASS. Saved diagnostic
allowlist assertions PASS:8 fixed case verdicts, synthetic-local, hosted proof
false; no seeded private error, access token, subject, Paytag, callback query or
Bearer marker retained. Result is ignored output/playwright/staging-sign-in-result.json
(mode0600). Local server/browser stopped after validation. No raw traces,
screenshots, DOM, URLs, headers, storage, or account values saved to evidence.

Retained18 backend tests were not rerun; they remain simulated-DB supporting
evidence, not hosted auth/persistence. Future live command and hardware/timeout
constraints documented in docs/engineering/launch-readiness-smoke.md. No hosted
sign-in/test/deployment, credential changes, database/runtime stack or Cubid work.
Local commit only; no push/PR/deployment. Await verifiedT37 plus exact candidate,
approved actor hashes and bounded live admission before any staging invocation.

Documentation clarification: fresh isolated browser has no inherited LastPass
extension/vault or existing user session. Approved provider availability is a real
live prerequisite; no profile import/unlock workaround is implemented. This docs-
only follow-up does not change the tested runner or require repeating the suite.

## 2026-11-29 — T1089 delivery to dev

Noak requested publishing local work to dev. Include automated acceptance and
reviewed historical release-log addendum, preserving its original worktree.
Translation stays separate under D16Q5/31; no live sign-in or production release.
This PR adds test scripts/dev dependency/docs, not application auth behavior.
Validation before push: browser local fixtures, relevant Node/i18n and static
checks; CI/automatic Codex review/Vercel preview must pass before dev merge.

Delivery validation completed2026-11-29:8/8 synthetic browser cases passed again;
9/9 existing release/waitlist Node regressions passed; i18n, new-script ESLint,
typecheck and diff whitespace passed. No hosted sign-in or product mutation.
Backend planning/evidence is separately reviewed in backendPR48. Translation
remains gated. Site PR's Vercel build will provide independent build evidence.
