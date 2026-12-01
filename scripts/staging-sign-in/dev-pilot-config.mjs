import assert from 'node:assert/strict';

export const devPilotContract = Object.freeze({
  baseUrl: 'https://my-pay-tag-site-git-dev-cubid-team.vercel.app',
  callback: 'https://my-pay-tag-site-git-dev-cubid-team.vercel.app/auth/callback',
  clientId: 'cubid_9aa1099b85fb69f4c58e18794b2a9a7eff1208d0dab1b1a5',
  issuer: 'https://staging-id.cubid.me',
  loginOrigin: 'https://staging-login.cubid.me',
  resolverBaseUrl: 'https://jfokrkxtjbyxhjdtqaku.supabase.co',
  vercelProjectId: 'prj_EKfyMXIjcgQNUJqAfLLHy5tgSgfn',
});

export function assertDevPilotWindow(config, nowMs = Date.now()) {
  const start = Date.parse(config.windowStartUtc);
  const end = Date.parse(config.windowEndUtc);
  assert.ok(Number.isFinite(start) && Number.isFinite(end) && end > start, 'PILOT_WINDOW_INVALID');
  assert.ok(end - start <= 15 * 60_000, 'PILOT_WINDOW_TOO_LONG');
  assert.ok(nowMs >= start && nowMs <= end, 'PILOT_OUTSIDE_APPROVED_WINDOW');
  return { start, end };
}

export function createDevPilotDeadline(config, {
  clearTimer = clearTimeout,
  now = Date.now,
  onExpire,
  setTimer = setTimeout,
} = {}) {
  const { end } = assertDevPilotWindow(config, now());
  let expired = false;
  let rejectDeadline;
  const promise = new Promise((_, reject) => { rejectDeadline = reject; });
  const timer = setTimer(async () => {
    expired = true;
    try { await onExpire?.(); } finally {
      const error = new Error('PILOT_WINDOW_EXPIRED');
      error.name = 'TimeoutError';
      rejectDeadline(error);
    }
  }, Math.max(0, end - now()));
  return {
    assertActive(nowMs = now()) {
      assert.equal(expired, false, 'PILOT_WINDOW_EXPIRED');
      assertDevPilotWindow(config, nowMs);
    },
    cancel() { clearTimer(timer); },
    promise,
  };
}

export function validateApprovedStagingConfig(input) {
  assert.ok(['https://dev.mypaytag.com', devPilotContract.baseUrl].includes(input?.baseUrl),
    'DEDICATED_STAGING_ONLY');
  for (const key of ['subjectSha256', 'paytagRefSha256']) assert.match(input[key], /^[a-f0-9]{64}$/);
  if (input.clientId !== undefined) assert.ok(typeof input.clientId === 'string' && input.clientId.length > 0,
    'STAGING_CLIENT_ID');
  assert.ok(input.portalExpectation === undefined || input.portalExpectation === 'owned',
    'STAGING_PORTAL_EXPECTATION');
  return { ...input, timeoutMs: 120_000, portalExpectation: 'owned' };
}

export function validateDevPilotConfig(input, nowMs = Date.now()) {
  assert.equal(input?.schema, 'mypaytag.dev-pilot.v1', 'PILOT_CONFIG_SCHEMA');
  assert.equal(input.ownerConfirmedDevBackend, true, 'PILOT_BACKEND_NOT_CONFIRMED');
  for (const key of ['baseUrl', 'callback', 'clientId', 'issuer', 'loginOrigin',
    'resolverBaseUrl', 'vercelProjectId']) {
    assert.equal(input[key], devPilotContract[key], `PILOT_${key.toUpperCase()}_MISMATCH`);
  }
  assert.match(input.deploymentId, /^dpl_[A-Za-z0-9]+$/, 'PILOT_DEPLOYMENT_ID');
  assert.match(input.gitSha, /^[a-f0-9]{40}$/, 'PILOT_GIT_SHA');
  const { start, end } = assertDevPilotWindow(input, nowMs);
  assert.deepEqual(input.publicBindings, {
    clientId: devPilotContract.clientId,
    issuer: devPilotContract.issuer,
    redirectUri: devPilotContract.callback,
    resolverBaseUrl: devPilotContract.resolverBaseUrl,
  }, 'PILOT_PUBLIC_BINDINGS_MISMATCH');
  return {
    ...input,
    timeoutMs: 30_000,
    windowStartUtc: new Date(start).toISOString(),
    windowEndUtc: new Date(end).toISOString(),
  };
}
