import assert from 'node:assert/strict';
import test from 'node:test';

import { devPilotContract, validateDevPilotConfig } from './dev-pilot-config.mjs';
import { preflightDevPilot } from './dev-pilot-preflight.mjs';

const start = '2026-12-01T06:30:00.000Z';
const end = '2026-12-01T06:45:00.000Z';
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
      resolverProjectRef: devPilotContract.resolverProjectRef,
    },
  };
}

test('accepts only the exact public pilot contract in a bounded active window', () => {
  const config = validateDevPilotConfig(validConfig(), Date.parse('2026-12-01T06:37:00.000Z'));
  assert.equal(config.deploymentId, deploymentId);
  assert.equal(config.timeoutMs, 30_000);
});

test('rejects a pilot window longer than fifteen minutes', () => {
  const config = validConfig();
  config.windowEndUtc = '2026-12-01T06:45:00.001Z';
  assert.throws(() => validateDevPilotConfig(config, Date.parse(start)), /PILOT_WINDOW_TOO_LONG/);
});

test('verifies deployment, public bindings, and an existing grant before cookie acquisition', async () => {
  const calls = [];
  const config = validateDevPilotConfig(validConfig(), Date.parse('2026-12-01T06:37:00.000Z'));
  const runCommand = async (command, args) => {
    calls.push([command, ...args]);
    const path = args[1];
    if (args[0] === 'api' && path.startsWith('/v13/deployments/')) {
      return { stdout: JSON.stringify({
        id: deploymentId,
        projectId: devPilotContract.vercelProjectId,
        readyState: 'READY',
        target: null,
        gitSource: { sha: gitSha },
        env: {
          NEXT_PUBLIC_CUBID_ISSUER_URL: devPilotContract.issuer,
          NEXT_PUBLIC_CUBID_OIDC_CLIENT_ID: devPilotContract.clientId,
          NEXT_PUBLIC_CUBID_REDIRECT_URI: devPilotContract.callback,
          MYPAYTAG_RESOLVER_BASE_URL: `https://${devPilotContract.resolverProjectRef}.supabase.co`,
        },
      }) };
    }
    if (args[0] === 'api' && path.startsWith('/v9/projects/')) {
      return { stdout: JSON.stringify({ protectionBypass: { retained: { scope: 'automation-bypass' } } }) };
    }
    assert.equal(args[0], 'curl');
    return { stdout: 'set-cookie: _vercel_jwt=private-test-value; Path=/; Secure; HttpOnly; SameSite=Lax\r\n', stderr: '' };
  };
  const { previewCookie } = await preflightDevPilot(config, { runCommand });
  assert.equal(previewCookie.name, '_vercel_jwt');
  assert.equal(previewCookie.url, devPilotContract.baseUrl);
  assert.deepEqual(calls.map((call) => call[1]), ['api', 'api', 'curl']);
});

test('does not request a preview cookie when the retained grant is absent', async () => {
  const config = validateDevPilotConfig(validConfig(), Date.parse('2026-12-01T06:37:00.000Z'));
  let cookieRequested = false;
  const runCommand = async (_command, args) => {
    if (args[0] === 'curl') cookieRequested = true;
    if (args[1]?.startsWith('/v13/deployments/')) {
      return { stdout: JSON.stringify({
        id: deploymentId,
        projectId: devPilotContract.vercelProjectId,
        readyState: 'READY',
        target: null,
        gitSource: { sha: gitSha },
        env: {
          NEXT_PUBLIC_CUBID_ISSUER_URL: devPilotContract.issuer,
          NEXT_PUBLIC_CUBID_OIDC_CLIENT_ID: devPilotContract.clientId,
          NEXT_PUBLIC_CUBID_REDIRECT_URI: devPilotContract.callback,
          MYPAYTAG_RESOLVER_BASE_URL: `https://${devPilotContract.resolverProjectRef}.supabase.co`,
        },
      }) };
    }
    return { stdout: JSON.stringify({ protectionBypass: {} }) };
  };
  await assert.rejects(preflightDevPilot(config, { runCommand }), /PREFLIGHT_AUTOMATION_GRANT_MISSING/);
  assert.equal(cookieRequested, false);
});
