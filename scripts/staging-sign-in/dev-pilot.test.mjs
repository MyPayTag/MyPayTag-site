import assert from 'node:assert/strict';
import test from 'node:test';

import {
  approvedDevResolverOrigin,
  buildDevAuthContract,
  matchesApprovedDevResolver,
} from '../../src/lib/cubid/dev-auth-contract.ts';
import {
  createDevPilotDeadline,
  devPilotContract,
  validateApprovedStagingConfig,
  validateDevPilotConfig,
} from './dev-pilot-config.mjs';
import { preflightDevPilot } from './dev-pilot-preflight.mjs';

const start = '2026-12-01T06:30:00.000Z';
const end = '2026-12-01T06:45:00.000Z';
const inside = Date.parse('2026-12-01T06:37:00.000Z');
const deploymentId = 'dpl_TestReadyPreview123';
const gitSha = 'a'.repeat(40);

function validConfig() {
  return {
    schema: 'mypaytag.dev-pilot.v1',
    ownerConfirmedDevBackend: true,
    ...devPilotContract,
    deploymentId,
    gitSha,
    windowStartUtc: start,
    windowEndUtc: end,
    publicBindings: {
      clientId: devPilotContract.clientId,
      issuer: devPilotContract.issuer,
      redirectUri: devPilotContract.callback,
      resolverBaseUrl: devPilotContract.resolverBaseUrl,
    },
  };
}

function deploymentReadback() {
  return {
    id: deploymentId,
    projectId: devPilotContract.vercelProjectId,
    readyState: 'READY',
    target: null,
    gitSource: { sha: gitSha },
    // Live Vercel readback exposes names, not selected values. The preflight
    // deliberately does not infer bindings from either array.
    env: ['NEXT_PUBLIC_CUBID_ISSUER_URL', 'MYPAYTAG_RESOLVER_BASE_URL'],
    build: { env: ['NEXT_PUBLIC_CUBID_OIDC_CLIENT_ID', 'NEXT_PUBLIC_CUBID_REDIRECT_URI'] },
  };
}

test('accepts only the exact public pilot contract in a bounded active window', () => {
  const config = validateDevPilotConfig(validConfig(), inside);
  assert.equal(config.deploymentId, deploymentId);
  assert.equal(config.timeoutMs, 30_000);
  assert.equal(config.windowStartUtc, start);
  assert.equal(config.windowEndUtc, end);
});

test('normalizes accepted UTC offsets for deterministic diagnostics', () => {
  const input = validConfig();
  input.windowStartUtc = '2026-12-01T01:30:00-05:00';
  input.windowEndUtc = '2026-12-01T01:45:00-05:00';
  const config = validateDevPilotConfig(input, inside);
  assert.equal(config.windowStartUtc, start);
  assert.equal(config.windowEndUtc, end);
});

test('rejects a pilot window longer than fifteen minutes', () => {
  const config = validConfig();
  config.windowEndUtc = '2026-12-01T06:45:00.001Z';
  assert.throws(() => validateDevPilotConfig(config, Date.parse(start)), /PILOT_WINDOW_TOO_LONG/);
});

test('preserves the historical physical config without inventing a client ID', () => {
  const config = validateApprovedStagingConfig({
    baseUrl: devPilotContract.baseUrl,
    subjectSha256: 'a'.repeat(64),
    paytagRefSha256: 'b'.repeat(64),
  });
  assert.equal(config.clientId, undefined);
  assert.equal(config.portalExpectation, 'owned');
  assert.equal(config.timeoutMs, 120_000);
});

test('physical mode permits only an owned portal expectation and forces it closed', () => {
  const base = {
    baseUrl: devPilotContract.baseUrl,
    subjectSha256: 'a'.repeat(64),
    paytagRefSha256: 'b'.repeat(64),
  };
  assert.equal(validateApprovedStagingConfig({ ...base, portalExpectation: 'owned' }).portalExpectation,
    'owned');
  for (const portalExpectation of ['empty', 'unknown']) {
    assert.throws(() => validateApprovedStagingConfig({ ...base, portalExpectation }),
      /STAGING_PORTAL_EXPECTATION/);
  }
});

test('accepts only the exact credential-free resolver origin', () => {
  assert.equal(devPilotContract.resolverBaseUrl, approvedDevResolverOrigin);
  assert.equal(matchesApprovedDevResolver(approvedDevResolverOrigin), true);
  assert.equal(matchesApprovedDevResolver(`${approvedDevResolverOrigin}/`), true);
  for (const value of [
    'http://jfokrkxtjbyxhjdtqaku.supabase.co',
    'https://jfokrkxtjbyxhjdtqaku.supabase.co.invalid.example',
    'https://jfokrkxtjbyxhjdtqaku.supabase.co:444',
    'https://jfokrkxtjbyxhjdtqaku.supabase.co:443',
    'https://jfokrkxtjbyxhjdtqaku.supabase.co/functions/v1',
    'https://jfokrkxtjbyxhjdtqaku.supabase.co?mode=test',
    'https://user@jfokrkxtjbyxhjdtqaku.supabase.co',
  ]) assert.equal(matchesApprovedDevResolver(value), false, value);
});

test('dev contract is hidden outside exact preview dev and returns only fixed proof', () => {
  const base = {
    MYPAYTAG_RESOLVER_BASE_URL: approvedDevResolverOrigin,
    VERCEL_GIT_COMMIT_SHA: gitSha,
  };
  assert.equal(buildDevAuthContract({ ...base, VERCEL_ENV: 'production', VERCEL_GIT_COMMIT_REF: 'dev' }), null);
  assert.equal(buildDevAuthContract({ ...base, VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'feature' }), null);
  assert.equal(buildDevAuthContract({ ...base, VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'dev', VERCEL_GIT_COMMIT_SHA: 'short' }), null);
  assert.deepEqual(buildDevAuthContract({ ...base, VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'dev' }), {
    schema: 'mypaytag.dev-auth-contract.v1',
    gitSha,
    resolverMatches: true,
  });
  assert.deepEqual(buildDevAuthContract({
    ...base,
    MYPAYTAG_RESOLVER_BASE_URL: `${approvedDevResolverOrigin}.invalid.example`,
    VERCEL_ENV: 'preview',
    VERCEL_GIT_COMMIT_REF: 'dev',
  }), { schema: 'mypaytag.dev-auth-contract.v1', gitSha, resolverMatches: false });
});

test('verifies Ready deployment arrays and an existing grant before cookie acquisition', async () => {
  const calls = [];
  const config = validateDevPilotConfig(validConfig(), inside);
  const runCommand = async (command, args) => {
    calls.push([command, ...args]);
    const path = args[1];
    if (args[0] === 'api' && path.startsWith('/v13/deployments/')) {
      return { stdout: JSON.stringify(deploymentReadback()) };
    }
    if (args[0] === 'api' && path.startsWith('/v9/projects/')) {
      return { stdout: JSON.stringify({ protectionBypass: { retained: { scope: 'automation-bypass' } } }) };
    }
    assert.equal(args[0], 'curl');
    return { stdout: 'set-cookie: _vercel_jwt=private-test-value; Path=/; Secure; HttpOnly; SameSite=Lax\r\n', stderr: '' };
  };
  const { previewCookie } = await preflightDevPilot(config, { now: () => inside, runCommand });
  assert.equal(previewCookie.name, '_vercel_jwt');
  assert.equal(previewCookie.url, devPilotContract.baseUrl);
  assert.deepEqual(calls.map((call) => call[1]), ['api', 'api', 'curl']);
});

test('does not request a preview cookie when the retained grant is absent', async () => {
  const config = validateDevPilotConfig(validConfig(), inside);
  let cookieRequested = false;
  const runCommand = async (_command, args) => {
    if (args[0] === 'curl') cookieRequested = true;
    if (args[1]?.startsWith('/v13/deployments/')) {
      return { stdout: JSON.stringify(deploymentReadback()) };
    }
    return { stdout: JSON.stringify({ protectionBypass: {} }) };
  };
  await assert.rejects(preflightDevPilot(config, { now: () => inside, runCommand }),
    /PREFLIGHT_AUTOMATION_GRANT_MISSING/);
  assert.equal(cookieRequested, false);
});

test('window expiry before cookie acquisition stops the hosted CLI flow', async () => {
  const config = validateDevPilotConfig(validConfig(), inside);
  const times = [inside, inside, Date.parse(end) + 1];
  let cookieRequested = false;
  const runCommand = async (_command, args) => {
    if (args[0] === 'curl') cookieRequested = true;
    if (args[1]?.startsWith('/v13/deployments/')) {
      return { stdout: JSON.stringify(deploymentReadback()) };
    }
    return { stdout: JSON.stringify({ protectionBypass: { retained: { scope: 'automation-bypass' } } }) };
  };
  await assert.rejects(preflightDevPilot(config, { now: () => times.shift(), runCommand }),
    /PILOT_OUTSIDE_APPROVED_WINDOW/);
  assert.equal(cookieRequested, false);
});

test('deadline expiry invokes context closure and rejects as a timeout', async () => {
  const config = validateDevPilotConfig(validConfig(), inside);
  let scheduled;
  let closed = false;
  const deadline = createDevPilotDeadline(config, {
    now: () => inside,
    setTimer: (callback, delay) => { scheduled = callback; assert.equal(delay, 8 * 60_000); return 7; },
    clearTimer: () => {},
    onExpire: async () => { closed = true; },
  });
  deadline.assertActive();
  await scheduled();
  await assert.rejects(deadline.promise, { name: 'TimeoutError' });
  assert.equal(closed, true);
  assert.throws(() => deadline.assertActive(), /PILOT_WINDOW_EXPIRED/);
});
