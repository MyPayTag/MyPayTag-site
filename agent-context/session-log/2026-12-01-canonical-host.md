# Canonical host correction — T1181 / site24

Noak authorized fixing the public canonical mismatch to https://mypaytag.com
while keeping private app pages excluded. Baseline Search Console: apex homepage
had no declared canonical and Google chose www; live www redirected to apex.
Three role pages and nine articles appeared indexed in the dated report; noindex
on history was deliberate. Do not claim immediate Google canonical adoption.

Branch codex/canonical-host-20261201, base devc79ba8e, worktree on MiniBot scratch.
Set metadataBase without a root-level inherited canonical; public pages/articles
have their own canonical. Public-only sitemap and robots added; Scalar reference
uses fixed HTTP canonical Link header. Preserved action/history headers and added
explicit private settings/auth/developer/account-entry exclusions. Preview global
noindex and empty sitemap prevent staging discoverability. Existing domain redirect
was not modified; named Vercel domain metadata read was unavailable, not overridden.

Validation: rendered local Next checks pass for19public canonicals,7private route
exclusions, unknown article404, exact sitemap and robots; preview global noindex/
no-sitemap checks pass. Fixed the test's root trailing-slash expectation to match
Next's normalized canonical and aligned sitemap root spelling. Next route typegen,
typecheck, targeted ESLint, i18n,9 existing release/waitlist Node regressions and
whitespace pass. CI now runs the rendered regression with no hosted credentials.
No real sign-in, backend/DB changes, translations or passkey tests are included.

Production release requires normal reviewed main merge and a fresh production
build; do not promote a preview artifact carrying noindex. Source authorizes only
public canonical discovery changes, not removal of private exclusions.
