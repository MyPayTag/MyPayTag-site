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
