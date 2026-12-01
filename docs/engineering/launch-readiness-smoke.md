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
The local cases also reject invalid state without token
exchange, remain anonymous after denial/token/discovery failure or bounded
provider timeout, then recover through a fresh sign-in transaction. The shortened
synthetic timeout tests the runner's recovery path, not LastPass or real provider
timeout behavior. The original eleven cases remain unchanged. Four additional
regressions require an explicitly empty fresh account to have exactly zero groups
on both initial load and reload, reject a later nonempty group, and exercise the
real SDK sign-out control both with and without a discovered logout endpoint.
Endpoint logout must contain the public client ID and the exact canonical root
ending in `/`. Both variants clear the app session, survive reload, reach the real
local Next preferences guard without a bearer token and receive 401, then sign in
again through a fresh transaction. This slice does not reorder routes, prove
database durability, read audits or satisfy the rest of #31/#35.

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
The historical config intentionally has no client-ID field. Its issuer, subject
and Paytag checks remain unchanged; explicit client-ID checks belong to synthetic
local and the separate software pilot modes.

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

### Separate temporary-stage software pilot

Noak separately authorized a dev-only software-WebAuthn pilot against the
temporary Cubid staging issuer. This is a distinct mode; it never changes or
satisfies the historical physical-account gate above:

```sh
MYPAYTAG_PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs \
MYPAYTAG_BROWSER_CHANNEL=chrome \
pnpm check:staging-sign-in --approved-dev-pilot --config /private/dev-pilot.json
```

The private config is non-secret but operationally short-lived. It must use this
exact schema and contract, substituting only a current Ready Preview deployment,
its 40-character Git SHA, and a pre-coordinated UTC window no longer than 15
minutes:

```json
{
  "schema": "mypaytag.dev-pilot.v1",
  "ownerConfirmedDevBackend": true,
  "baseUrl": "https://my-pay-tag-site-git-dev-cubid-team.vercel.app",
  "callback": "https://my-pay-tag-site-git-dev-cubid-team.vercel.app/auth/callback",
  "clientId": "cubid_9aa1099b85fb69f4c58e18794b2a9a7eff1208d0dab1b1a5",
  "issuer": "https://staging-id.cubid.me",
  "loginOrigin": "https://staging-login.cubid.me",
  "resolverBaseUrl": "https://jfokrkxtjbyxhjdtqaku.supabase.co",
  "vercelProjectId": "prj_EKfyMXIjcgQNUJqAfLLHy5tgSgfn",
  "deploymentId": "dpl_REPLACE_WITH_READY_PREVIEW",
  "gitSha": "REPLACE_WITH_EXACT_40_CHARACTER_SHA",
  "windowStartUtc": "2026-12-01T06:30:00.000Z",
  "windowEndUtc": "2026-12-01T06:45:00.000Z",
  "publicBindings": {
    "clientId": "cubid_9aa1099b85fb69f4c58e18794b2a9a7eff1208d0dab1b1a5",
    "issuer": "https://staging-id.cubid.me",
    "redirectUri": "https://my-pay-tag-site-git-dev-cubid-team.vercel.app/auth/callback",
    "resolverBaseUrl": "https://jfokrkxtjbyxhjdtqaku.supabase.co"
  }
}
```

Before asking the official Vercel CLI for a cookie, the runner reads back the
exact alias deployment/project/SHA/Ready state and requires an already-existing
project automation-bypass grant. It does not infer values from Vercel's deployment
`env`/`build.env` name arrays and never pulls the complete deployment environment.
It stops if the CLI reports grant generation. The only accepted cookie is a
host-only Secure HttpOnly `_vercel_jwt`, held in the isolated browser context and
never sent to Cubid or written to the report. The runner does not change Preview
protection or provider configuration.

After cookie acquisition but before signup, the isolated context requests the
same exact host's no-store `/api/dev/auth-contract` with redirects disabled. That
endpoint returns 404 unless the deployed runtime is a `dev` Preview with a valid
deployed Git SHA. Its only success payload is a fixed schema, that SHA and a
boolean comparing the actual resolver setting with the exact credential-free
`https://jfokrkxtjbyxhjdtqaku.supabase.co` origin; no environment value, account
data or action is exposed. The runner requires the configured SHA and `true`.
The first ordinary `/authorize` request separately proves the compiled issuer,
client, callback and PKCE S256 before any passkey interaction.

The headed Chrome run creates one ordinary non-admin identity through the hosted
staging UI using an in-memory virtual WebAuthn authenticator. It explicitly
deselects verified-email sharing, completes consent and the actual callback UI,
checks the code exchange/UserInfo-backed app session, requires exactly empty
preferences initially and after reload, clicks the actual UI sign-out, verifies
anonymous 401, and performs a second authorization to the same in-memory identity.
It repeats sign-out after the second login. Credential material, cookies, raw
subjects, tokens, callback queries, DOM, bodies and errors are never exported.
The UTC window is normalized in diagnostics, rechecked before each hosted CLI
operation and each authorization phase, and enforced by a deadline that closes
the isolated context. Expiry is a redacted non-pass, never permission to finish
outside the coordinated window.

The fixed report labels `approved-dev-pilot-software-web-authn`, records the exact
deployment/SHA, authorized and actual UTC intervals, and only whitelisted boolean
assertions. `softwareStagingPilotProven` can become true in this mode;
`hostedSignInProven` remains false because that field is reserved for the older
approved physical-account run. This software result cannot establish verified
email/contact, an independently pre-approved operator identity, physical
LastPass/device behavior, owned-Paytag receive-order persistence, production,
history/audit or payment acceptance. Only the orchestrator may run this hosted
mode inside the coordinated window.

CI runs the pure pilot contract/preflight tests with stubbed process calls, then
the complete local browser suite after a frozen install and pinned Chromium
setup. CI never invokes either hosted mode and receives no hosted credentials.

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
