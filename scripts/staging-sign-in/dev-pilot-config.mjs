import assert from 'node:assert/strict';

export const devPilotContract = Object.freeze({
  baseUrl: 'https://my-pay-tag-site-git-dev-cubid-team.vercel.app',
  callback: 'https://my-pay-tag-site-git-dev-cubid-team.vercel.app/auth/callback',
  clientId: 'cubid_9aa1099b85fb69f4c58e18794b2a9a7eff1208d0dab1b1a5',
  issuer: 'https://staging-id.cubid.me',
  loginOrigin: 'https://staging-login.cubid.me',
  resolverProjectRef: 'jfokrkxtjbyxhjdtqaku',
  vercelProjectId: 'prj_EKfyMXIjcgQNUJqAfLLHy5tgSgfn',
});

export function validateDevPilotConfig(input, nowMs = Date.now()) {
  assert.equal(input?.schema, 'mypaytag.dev-pilot.v1', 'PILOT_CONFIG_SCHEMA');
  assert.equal(input.ownerConfirmedDevBackend, true, 'PILOT_BACKEND_NOT_CONFIRMED');
  for (const key of ['baseUrl', 'callback', 'clientId', 'issuer', 'loginOrigin',
    'resolverProjectRef', 'vercelProjectId']) {
    assert.equal(input[key], devPilotContract[key], `PILOT_${key.toUpperCase()}_MISMATCH`);
  }
  assert.match(input.deploymentId, /^dpl_[A-Za-z0-9]+$/, 'PILOT_DEPLOYMENT_ID');
  assert.match(input.gitSha, /^[a-f0-9]{40}$/, 'PILOT_GIT_SHA');
  const start = Date.parse(input.windowStartUtc);
  const end = Date.parse(input.windowEndUtc);
  assert.ok(Number.isFinite(start) && Number.isFinite(end) && end > start, 'PILOT_WINDOW_INVALID');
  assert.ok(end - start <= 15 * 60_000, 'PILOT_WINDOW_TOO_LONG');
  assert.ok(nowMs >= start && nowMs <= end, 'PILOT_OUTSIDE_APPROVED_WINDOW');
  assert.deepEqual(input.publicBindings, {
    clientId: devPilotContract.clientId,
    issuer: devPilotContract.issuer,
    redirectUri: devPilotContract.callback,
    resolverProjectRef: devPilotContract.resolverProjectRef,
  }, 'PILOT_PUBLIC_BINDINGS_MISMATCH');
  return { ...input, timeoutMs: 30_000 };
}
