# Launch Readiness Smoke Checklist

Date: 2026-06-28
Status: staging smoke required before launch readiness is claimed

This checklist documents the validation gate for the MyPayTag public site. Do
not mark the site launch-ready until both local checks and hosted staging smoke
are complete against Cubid, MyPayTag, one test PayingDapp, and one test
PayToDapp. For the MVP smoke, SmarTrust is the first PayingDapp and PayToDapp,
and NEAR Intents / 1Click is the Phase 1 swap and bridge execution adapter.

## Local Checks

Run from `/Users/botmaster/src/myPayTag/mypaytag-site`:

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm scan:browser-secrets
pnpm check:openapi-sync
pnpm api:validate
pnpm check:hosted-actions
pnpm check:hosted-action-a11y
pnpm privacy:route-selection
pnpm scan:public-docs
pnpm check:solver-content
pnpm check:i18n
```

This repo currently has no `pnpm test` script. If a test script is added, it
must be included in this local gate before launch readiness is claimed.

## Hosted Staging Smoke

Use staging environments only:

1. Cubid Passport can create or complete a Cubid-owned Paytag hosted action for
   stamp elevation, opaque Paytag creation or selection, explicit raw-stamp
   exposure, and Paytag grant/revoke.
2. MyPayTag can validate an authorized Paytag through Cubid without sending
   wallet, route, provider, payment intent, settlement, solver, bridge, or swap
   details to Cubid.
3. SmarTrust can act as the first PayToDapp and register supported route
   capabilities through
   `/payto-routes` without submitting wallet addresses, memos, account ids,
   payment links, or payment instructions.
4. SmarTrust can act as the first PayingDapp and call `/resolve` with a Paytag,
   supported paths, amount, purpose, and reference, then receive either a
   one-time provider intent, a safe public status, or an opaque route-selection
   action URL.
5. A hosted MyPayTag route-selection URL requires sign-in before details
   hydrate, shows only eligible PayToDapps for the current action/user, and
   strips route details for expired, invalid, denied, completed, or already-used
   states.
6. SmarTrust can request a NEAR 1Click swap or bridge quote after MyPayTag has
   resolved the Paytag and selected route.
7. SmarTrust can select the NEAR 1Click quote and receive a payable instruction
   inside the MyPayTag provider-json envelope without exposing raw wallet,
   bridge, swap, or quote details to Cubid.
8. Same-chain same-token transfer handling is a PayingDapp decision. MyPayTag
   should not force that path through NEAR 1Click or through a local transfer.
9. The playground demonstrates real MyPayTag MVP API calls for route
   registration, resolve, hosted action hydration, route-selection completion,
   NEAR 1Click MVP quote, and selected-quote payable-instruction examples.
   Broad solver quote fanout remains visibly labeled as Phase 2 simulation.
10. Notification copy says `payment_intent_created` only and does not claim
   payment receipt or settlement.

Record the staging environment URLs, test dapp ids, action ids, and command
outputs in the session log before claiming launch readiness.

## S3 / backend #31 automated sign-in acceptance

Preparation added 2026-11-28 under ledger T1036/M946. The site had source-contract
check scripts but no browser auth harness; `check:staging-sign-in` extends that
script-based gate and reuses the real settings page, callback, Cubid SDK and
portal proxy. It does not add a product auth bypass or a second checklist.

After a normal frozen-lockfile install and Playwright browser setup, run:

```sh
pnpm check:staging-sign-in --local
```

This starts an isolated Next development server on a free loopback port with
synthetic public configuration and a fresh ephemeral browser context per case.
OIDC discovery, authorization, token exchange, RSA-signed ID token/JWKS, userinfo
and portal replies are intercepted. Unexpected browser origins are blocked;
no hosted provider or Supabase request is forwarded. No environment file or
operator credentials are copied. Server environment uses only basic process
paths plus synthetic configuration. The browser profile and server are closed
when the run ends. `MYPAYTAG_BROWSER_CHANNEL=chrome` may select installed Chrome;
otherwise use `pnpm exec playwright install chromium` for the pinned version.
`MYPAYTAG_PLAYWRIGHT_MODULE` is an optional absolute module path for an already
installed copy of the same pinned Playwright version, avoiding another install.

The same landing assertions run in synthetic and later approved staging modes:
exact same-origin `/auth/callback`, SDK completion, session issuer and expected
account subject digest, authenticated portal response containing the expected
owned Paytag digest, protected settings heading, and retained account/portal
access after a full reload. Completion copy alone cannot pass. Negative fixtures
must detect the wrong subject/portal owner, and reject a reload that returns a
foreign Paytag, empty groups, or an invalid schema even when its HTTP status is
200 and the local session still matches. Both settings responses must carry the
expected preferences schema and independently supplied owned-Paytag digest.
The eleven local cases also reject invalid state without token
exchange, remain anonymous after denial/token/discovery failure or bounded
provider timeout, then recover through a fresh sign-in transaction. The shortened
synthetic timeout tests the runner's recovery path, not LastPass or real provider
timeout behavior. This slice does not reorder routes, prove database durability,
read audits, sign out a real session or satisfy the rest of #31/#35.

A future staged run requires explicit admission and Cubid's verified safe-to-retry
signal. It is **not authorized by this preparation**. Its invocation is:

```sh
pnpm check:staging-sign-in --approved-staging-run --config /private/account-hashes.json
```

That private JSON contains `baseUrl` (only the dev branch alias or
`https://dev.mypaytag.com`), `subjectSha256` and `paytagRefSha256`, supplied by the
approved-account operator. Use digests of the independently established exact
Cubid subject and owned opaque Paytag reference; do not obtain them by trusting
the account returned by the test. No passwords, passkeys, email, codes, tokens,
cookies or service-role keys belong in that file. An approved account must
already own the controlled Paytag, or ownership cannot pass. The configured
public redirect must match the chosen origin's `/auth/callback`; the historical
accepted callback was the dev branch alias, not an acceptance of the custom domain.

Staging uses a headed fresh browser and exactly one real attempt, with no route
mocks or virtual WebAuthn authenticator. The human may need to choose/unlock their
passkey provider and complete the hardware/device prompt. The test cannot automate
that consent or manufacture a credential. A fresh profile does not inherit the
user’s LastPass extension, unlocked vault or saved browser session. If the approved
credential requires an extension unavailable in that test browser, the live case
is blocked until the operator supplies a separately approved browser/provider
setup; this runner does not import or unlock the user’s normal profile.
Failure to return within 120 seconds
is BLOCKED/nonzero; callback completion/account/portal mismatches are FAIL/nonzero.
There is no automatic live retry. Obtain separate retry admission after diagnosing
failure. Synthetic recovery retries occur only inside the local fixture suite.

The only saved diagnostic is `output/playwright/staging-sign-in-result.json`
(mode0600, ignored by Git): mode, fixed case/phase label, PASS/FAIL/BLOCKED and
whitelisted error category. It intentionally omits raw exceptions, URLs/query
strings, DOM, screenshots, traces, network bodies/headers, storage and account
identifiers. `hostedSignInProven` stays false for every local result. A successful
future staged result proves this sign-in slice only, not all S3 acceptance.

Retained supporting evidence: 18 mocked backend preferences/history/scope tests
passed on 2026-11-25 against the pinned backend product files. They were not rerun
for this preparation and do not prove live authentication or hosted persistence.
Current delivery and Cubid gates must be rechecked before any live invocation;
T23 remains blocked on verified T37 (via T8/T7/T835, currently D84).

## Canonical host and indexing

Public pages declare their own canonical under `https://mypaytag.com`; the root
layout only establishes metadataBase and does not give every page the homepage
canonical. Public sitemap.xml contains marketing/docs and known blog articles,
never history, settings, auth callbacks, actions or account-entry/developer screens.
Scalar `/reference` declares its canonical using an HTTP Link header.
Private routes retain noindex/noarchive headers (and page metadata where available).
Robots allows crawling so Google can see these exclusions; auth gates remain the
access boundary. Vercel previews have global noindex and no sitemap discovery.

Run `pnpm check:indexing` for rendered local checks in production/preview modes:
public self-canonicals with tracking-query removal, private exclusions, unknown
article404 without a misleading canonical, sitemap contents and robots behavior.
This uses loopback Next servers without hosted auth/backend credentials.

Production must be rebuilt from the reviewed main release with VERCEL_ENV=production;
do not promote the noindex preview build artifact directly to production. Existing
www→apex redirects are retained. After deployment check production canonicals and
private exclusions before asking Google to recrawl. Search Console may retain old
canonical selections until its next crawl; correct output is not an indexing guarantee.
