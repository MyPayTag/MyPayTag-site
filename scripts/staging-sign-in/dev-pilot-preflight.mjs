import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import { assertDevPilotWindow, devPilotContract } from './dev-pilot-config.mjs';

const execFileAsync = promisify(execFile);

async function defaultRun(command, args) {
  return execFileAsync(command, args, { encoding: 'utf8', maxBuffer: 2 * 1024 * 1024, timeout: 30_000 });
}

async function vercelJson(runCommand, path) {
  const result = await runCommand('vercel', [
    'api', path, '--scope', 'cubid-team', '--method', 'GET', '--raw', '--non-interactive',
  ]);
  return JSON.parse(result.stdout);
}

function parsePreviewCookie(headers) {
  const setCookie = headers.split(/\r?\n/).find((line) =>
    /^set-cookie:\s*_vercel_jwt=/i.test(line));
  assert.ok(setCookie, 'PREFLIGHT_PREVIEW_COOKIE_MISSING');
  assert.match(setCookie, /;\s*Secure(?:;|$)/i, 'PREFLIGHT_PREVIEW_COOKIE_NOT_SECURE');
  assert.match(setCookie, /;\s*HttpOnly(?:;|$)/i, 'PREFLIGHT_PREVIEW_COOKIE_NOT_HTTPONLY');
  assert.ok(!/;\s*Domain=/i.test(setCookie), 'PREFLIGHT_PREVIEW_COOKIE_NOT_HOST_ONLY');
  const value = setCookie.match(/^set-cookie:\s*_vercel_jwt=([^;]+)/i)?.[1];
  assert.ok(value, 'PREFLIGHT_PREVIEW_COOKIE_EMPTY');
  return {
    name: '_vercel_jwt',
    value,
    url: devPilotContract.baseUrl,
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
  };
}

export async function preflightDevPilot(config, { now = Date.now, runCommand = defaultRun } = {}) {
  // Recheck immediately before every hosted CLI operation. Config parsing alone
  // is not sufficient because deployment/grant checks can outlive the window.
  assertDevPilotWindow(config, now());
  const hostname = new URL(config.baseUrl).hostname;
  const deployment = await vercelJson(runCommand, `/v13/deployments/${hostname}`);
  assert.deepEqual({
    gitSha: deployment.gitSource?.sha,
    id: deployment.id,
    projectId: deployment.projectId,
    readyState: deployment.readyState,
    target: deployment.target ?? null,
  }, {
    gitSha: config.gitSha,
    id: config.deploymentId,
    projectId: config.vercelProjectId,
    readyState: 'READY',
    target: null,
  }, 'PREFLIGHT_DEPLOYMENT_MISMATCH');

  // The grant must already exist before the official CLI is asked for its host cookie.
  assertDevPilotWindow(config, now());
  const project = await vercelJson(runCommand, `/v9/projects/${config.vercelProjectId}`);
  assert.ok(Object.values(project.protectionBypass ?? {}).some((entry) =>
    entry && typeof entry === 'object' && entry.scope === 'automation-bypass'),
  'PREFLIGHT_AUTOMATION_GRANT_MISSING');

  assertDevPilotWindow(config, now());
  const result = await runCommand('vercel', [
    'curl', `${config.baseUrl}/settings`, '--scope', 'cubid-team', '--', '--silent',
    '--show-error', '--max-time', '15', '--header', 'x-vercel-set-bypass-cookie: true',
    '--output', '/dev/null', '--dump-header', '-',
  ]);
  assert.ok(!`${result.stdout}${result.stderr ?? ''}`.includes('Generating one now'),
    'PREFLIGHT_GRANT_STATE_CHANGED');
  assertDevPilotWindow(config, now());
  return { previewCookie: parsePreviewCookie(result.stdout) };
}
