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

## Separate temporary-stage pilot during review

Under Cubid owner's public contract and relayed Noak pilot authorization, updated
only Vercel Preview(dev) client ID and dedicated MyPayTag jfokrkxtjbyxhjdtqaku
verifier issuer/audience/JWKS. Source verifier and active-userinfo checks remain;
no DB access, migrations or backend deployment. Project readback ACTIVE_HEALTHY;
existing portal deployment Actions45283976452/backend7eeb978 has no Supabase source
diff to current dev. Fresh preview CcDMAG7g41EUBwzupZXSFGwfLEFR on39f38e7 READY,
dev aliases and public client/callback/resolver values read back. Production
settings and protection unchanged. My isolated Chrome reached Vercel Login; I
closed it without Cubid signup. Cubid HBIC used an existing authorized host-only
Secure HttpOnly automation cookie, without transferring the secret or adding
headers to Cubid, and exclusively ran the actual callback twice.

Read the owner's redacted mypaytag-browser-receipt.json and
mypaytag-temporary-issuer-proof.json under
/Volumes/MiniBot/scratch/cubid-staging-real-browser-20261201/. Both real hosted
authorizations completed consent, callback UI, token/UserInfo and authenticated
preferences HTTP200, with matching pairwise subject. Temporary issuer proof:
2consents,2access tokens,2sessions,2UserInfo sessions,1identity,1subject. Software
Chrome WebAuthn only: not physical LastPass/device, expected owned Paytag,
receive-order persistence, history/audit or production acceptance. Filed binding
evidence at backend31 comment7302342992; final owner receipt releases exclusive
test hold, allowing ordinary reviewed dev publication to resume.
