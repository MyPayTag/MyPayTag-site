# Issue #10 — federated login logout repair and dev-pilot acceptance

Date: 2026-12-01
Ledger: T1184, active sprint S3
Branch: `codex/federated-login-dev-20261201`
Base: `2fb56f036719d43e0a1eb964f8257b292eb4fadf`

Noak authorized the bounded dev implementation and local validation. Cubid's
owner confirmed that the published SDK requires callers to supply `client_id`
through logout `extraParams`, and that the registered post-logout root includes
the trailing `/`. No provider, SDK, issuer verification, production configuration,
resolver or database change is part of this repair.

## Product repair

- `AppAuthProvider` now supplies the canonical root produced by
  `new URL("/", window.location.origin).href`.
- The real `CubidSessionControl` passes the public client ID to the SDK sign-out
  button through `logoutOptions.extraParams.client_id`.
- The developer browser demo had the same duplicate caller defect and now uses
  the same canonical root and public client ID.

## Acceptance harness

- Preserved the original `--approved-staging-run` physical/owned-account mode
  and its independent subject/Paytag digest requirements.
- Preserved all eleven original synthetic cases. Added strict fresh-empty initial
  and reload success, empty-to-nonempty rejection, discovered provider logout and
  app-only logout cases. Logout assertions use the actual SDK UI, require exact
  client/root parameters when an endpoint is advertised, verify cleared session
  across reload, pass anonymous preferences through to the real local Next guard
  for 401, and complete a second fresh login transaction.
- Added `--approved-dev-pilot --config` for the separately authorized temporary
  staging software-WebAuthn pilot. The exact issuer/client/callback/resolver and
  branch origin are fixed. Config pins Ready deployment ID/SHA and a maximum
  15-minute UTC window. Preflight reads back the exact deployment and bindings,
  requires an already-existing Vercel automation grant before cookie acquisition,
  and refuses grant generation. Only a host-only Secure HttpOnly preview cookie
  is accepted in the isolated browser context.
- The pilot uses ordinary hosted signup/login/consent, deselects verified email,
  checks actual callback UI, token/UserInfo-backed app session, exact empty portal
  on initial/reload, UI logout/anonymous401 and a second login to the same in-memory
  software credential. Raw subjects, tokens, cookies, passkeys, callback queries,
  DOM/bodies and errors are not exported. The fixed result distinguishes software
  pilot proof from the historical physical hosted proof field.
- Added pure config/preflight tests with stubbed process calls and a dedicated CI
  auth-regression job using frozen install, pinned Chromium setup, unit guards and
  the complete local browser runner. CI receives no hosted credentials and never
  invokes hosted modes.

## Local evidence

- `pnpm check:staging-sign-in:unit`: 4 passed, 0 failed.
- `MYPAYTAG_PLAYWRIGHT_MODULE=/Users/botmaster/.npm/_npx/5e2e484947874241/node_modules/playwright/index.mjs MYPAYTAG_BROWSER_CHANNEL=chrome pnpm check:staging-sign-in --local`:
  15 passed, 0 failed. The eleven retained cases and four new empty/logout cases
  all passed; `hostedSignInProven=false` and `softwareStagingPilotProven=false`.
- Targeted ESLint for all changed TSX and acceptance scripts: passed.
- `pnpm typecheck`: passed.
- `pnpm check:i18n`: passed.
- `pnpm scan:browser-secrets`: passed.
- `pnpm build`: passed, 33 static/dynamic routes generated; only Node's existing
  `module.register()` deprecation warning was printed.
- `git diff --check`: passed.

No hosted sign-in, Vercel/provider API request, preview grant mutation,
deployment, credential change, Cubid action, database access or production action
was performed by this implementation session. A live software pilot still needs
the orchestrator's exact Ready Preview/config readback and a fresh coordinated
window. It cannot prove physical LastPass/device behavior, verified contact,
owned-Paytag receive-order persistence, history/audit, payments or production.

## Frozen d5221dd validation repair

Risque and Axe failed the frozen initial commit on qualification-tooling findings;
the confirmed product logout fix and all 15 local browser cases were retained.
The repair addresses the complete packet from issue #10 comment 7302997229:

- R10-01: historical physical configs still contain only origin plus independently
  supplied subject/Paytag digests. They no longer inherit a synthetic client ID;
  local and software modes continue to enforce their explicit clients.
- R10-02: the resolver contract now accepts only the credential-free HTTPS origin
  `https://jfokrkxtjbyxhjdtqaku.supabase.co`, with no suffix, port, path, query or
  fragment. Negative guard cases cover those variants.
- R10-03: accepted window timestamps normalize to UTC. The window is rechecked
  before every hosted CLI stage and both authorization phases. A deadline races
  the browser workflow, closes its context and produces a redacted timeout
  non-pass on expiry. Deterministic tests cover pre-cookie expiry and closure.
- R10-04: deployment `env` and `build.env` are correctly treated as name arrays;
  no value or complete environment pull occurs. Exact Ready deployment identity,
  SHA and retained grant remain pre-cookie checks. After the existing host-only
  cookie is acquired, a same-host no-redirect request checks the new no-store
  `/api/dev/auth-contract`. That endpoint is 404 outside the exact `dev` Preview
  and returns only schema, deployed SHA and the exact-resolver-match boolean.
  Ordinary `/authorize` interception proves issuer/client/callback/S256 before
  any passkey action.
- A10-01: removed the session-log Markdown trailing whitespace and checked the
  complete base-to-replacement diff.

Repair validation: pure guard suite 10/10 passed; complete local browser suite
15/15 passed with both hosted-proof flags false; typecheck and targeted ESLint
passed; production/preview indexing checks passed (19 public canonicals, seven
private exclusions, production 404/sitemap/robots, preview global noindex/empty
sitemap). The Node module-type warning is pre-existing test-runner noise. No full
build was repeated because the orchestrator assigned the broader build to Ender.
No hosted request, provider request, environment pull, grant change, deployment,
push or GitHub mutation was performed.

## PR #29 CI runner repair

GitHub Actions run
<https://github.com/MyPayTag/MyPayTag-site/actions/runs/46593223899> failed in
`auth-regression` before tests because `ubuntu-latest` resolved to Ubuntu 26.04,
which pinned Playwright 1.60.0 classifies as unsupported. The installed 1.60.0
`playwright-core` platform registry marks Ubuntu 24.04 as officially supported,
contains the `ubuntu24.04-x64` browser dependency table and has no Ubuntu 26.04
table. Pinned only the auth-regression job to `ubuntu-24.04`; translation and
indexing jobs, dependencies, product source and test commands are unchanged.
The parent owns push and CI recheck; no local browser-suite repeat was needed for
this runner-only repair.

## PR #29 review repair

Codex review finding 4750372981 identified that the physical-mode validator's
input spread could retain `portalExpectation: "empty"`, weakening the historical
owned-Paytag requirement while still allowing the physical hosted-proof field.
The validator now rejects every expectation except omitted/`owned` and writes
`portalExpectation: "owned"` after the input spread. Guard tests cover legacy
omission, explicit owned success, and empty/unknown rejection. Software-pilot and
local fresh-empty paths remain separate and unchanged.
