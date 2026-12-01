import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { assertLanding, assertSignedOutRecovery, assertSuccessfulSignOut, beginSignIn } from './staging-sign-in/acceptance.mjs';
import { validateDevPilotConfig } from './staging-sign-in/dev-pilot-config.mjs';
import { preflightDevPilot } from './staging-sign-in/dev-pilot-preflight.mjs';
import { runDevPilot } from './staging-sign-in/dev-pilot.mjs';
import { fixtureConfig, installFixtures } from './staging-sign-in/fixtures.mjs';

const args = process.argv.slice(2);
const local = args[0] === '--local' && (args.length === 1 || (args.length === 3 && args[1] === '--case'));
const staging = args.length === 3 && args[0] === '--approved-staging-run' && args[1] === '--config';
const devPilot = args.length === 3 && args[0] === '--approved-dev-pilot' && args[1] === '--config';
if (!local && !staging && !devPilot) {
  console.error('Usage: node scripts/check-staging-sign-in.mjs --local [--case NAME] | --approved-staging-run --config /private/account-hashes.json | --approved-dev-pilot --config /private/dev-pilot.json');
  process.exit(2);
}
let server;
let browser;
const results = [];
let config;
let phase = 'setup';
let pilotStartedAt;
let pilotEndedAt;
try {
  const moduleName = process.env.MYPAYTAG_PLAYWRIGHT_MODULE;
  const { chromium } = await import(moduleName ? pathToFileURL(resolve(moduleName)).href : 'playwright');
  if (local) {
    const listener = createServer();
    await new Promise((ok) => listener.listen(0, '127.0.0.1', ok));
    const port = listener.address().port;
    await new Promise((ok) => listener.close(ok));
    const baseUrl = `http://127.0.0.1:${port}`;
    phase = 'local-server-start';
    config = { ...fixtureConfig, baseUrl, timeoutMs: 30000 };
    const env = Object.fromEntries(['PATH', 'HOME', 'TMPDIR', 'SYSTEMROOT'].filter((key) => process.env[key]).map((key) => [key, process.env[key]]));
    Object.assign(env, { NEXT_TELEMETRY_DISABLED: '1', NEXT_PUBLIC_CUBID_ISSUER_URL: 'https://staging-id.cubid.me', NEXT_PUBLIC_CUBID_OIDC_CLIENT_ID: 'synthetic-client', NEXT_PUBLIC_CUBID_REDIRECT_URI: `${baseUrl}/auth/callback` });
    server = spawn(process.execPath, [createRequire(import.meta.url).resolve('next/dist/bin/next'), 'dev', '--webpack', '--hostname', '127.0.0.1', '--port', String(port)], { env, stdio: 'ignore' });
    const deadline = Date.now() + 90000;
    let ready = false;
    while (Date.now() < deadline && server.exitCode === null) {
      try { ready = (await fetch(`${baseUrl}/settings`, { signal: AbortSignal.timeout(1000) })).ok; } catch { /* bounded startup */ }
      if (ready) break;
      await new Promise((ok) => setTimeout(ok, 300));
    }
    assert.ok(ready, 'LOCAL_SERVER_NOT_READY');
  } else if (staging) {
    config = JSON.parse(await readFile(args[2], 'utf8'));
    assert.ok(['https://dev.mypaytag.com', 'https://my-pay-tag-site-git-dev-cubid-team.vercel.app'].includes(config.baseUrl), 'DEDICATED_STAGING_ONLY');
    for (const key of ['subjectSha256', 'paytagRefSha256']) assert.match(config[key], /^[a-f0-9]{64}$/);
    // One real attempt only. A timeout/failure ends this run; no automatic retry.
    config.timeoutMs = 120000;
  } else {
    config = validateDevPilotConfig(JSON.parse(await readFile(args[2], 'utf8')));
  }
  phase = 'browser-launch';
  browser = await chromium.launch({ headless: local, channel: process.env.MYPAYTAG_BROWSER_CHANNEL || undefined });
  if (devPilot) {
    phase = 'dev-pilot-preflight';
    const { previewCookie } = await preflightDevPilot(config);
    phase = 'dev-pilot-browser';
    pilotStartedAt = new Date().toISOString();
    const assertions = await runDevPilot(browser, config, previewCookie);
    pilotEndedAt = new Date().toISOString();
    results.push({ case: 'software-web-authn-dev-pilot', verdict: 'PASS', assertions });
  }
  async function contextFor(scenario) {
    const context = await browser.newContext({ locale: 'en-US', serviceWorkers: 'block' });
    await context.addCookies([{ name: 'mypaytag.locale', value: 'en', url: config.baseUrl }]);
    const fixture = local ? await installFixtures(context, config.baseUrl, scenario) : null;
    if (!local) {
      const allowed = [config.baseUrl, 'https://staging-id.cubid.me', 'https://staging-login.cubid.me'];
      await context.route('**/*', (route) => allowed.includes(new URL(route.request().url()).origin) ? route.continue() : route.abort('blockedbyclient'));
    }
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    return { context, fixture, page };
  }
  let cases = local ? [
    'success',
    'wrong-account',
    'wrong-portal-account',
    'wrong-reload-account',
    'wrong-reload-schema',
    'empty-reload-groups',
    'fresh-empty-success',
    'empty-to-nonempty',
    'logout-success',
    'logout-no-endpoint',
    'wrong-state',
    'denied',
    'token-failure',
    'launch-failure',
    'timeout',
  ] : staging ? ['approved-account-sign-in'] : [];
  if (local && args[2]) { assert.ok(cases.includes(args[2]), 'UNKNOWN_CASE'); cases = [args[2]]; }
  for (const name of cases) {
    phase = name;
    const { context, fixture, page } = await contextFor(name);
    try {
      const caseConfig = {
        ...config,
        ...(name === 'fresh-empty-success' || name === 'empty-to-nonempty'
          ? { portalExpectation: 'empty' }
          : {}),
      };
      phase = `${name}:launch`;
      await beginSignIn(page, caseConfig.baseUrl);
      const expectedRejection = {
        'wrong-account': 'ACCOUNT_MISMATCH',
        'wrong-portal-account': 'PORTAL_ACCOUNT_MISMATCH',
        'wrong-reload-account': 'RELOAD_PORTAL_ACCOUNT_MISMATCH',
        'wrong-reload-schema': 'RELOAD_PORTAL_SCHEMA',
        'empty-reload-groups': 'RELOAD_PORTAL_ACCOUNT_MISMATCH',
        'empty-to-nonempty': 'RELOAD_PORTAL_EMPTY_ACCOUNT_MISMATCH',
      }[name];
      if (expectedRejection) {
        await assert.rejects(assertLanding(page, caseConfig), new RegExp(expectedRejection));
      } else if (['wrong-state', 'denied', 'token-failure', 'launch-failure', 'timeout'].includes(name)) {
        phase = `${name}:observe-failure`;
        if (name === 'launch-failure') {
          await page.locator('p:visible').filter({ hasText: 'Cubid sign-in could not start.' }).first().waitFor();
        } else if (name === 'timeout') {
          await page.getByText('Synthetic provider waiting', { exact: true }).waitFor();
          await assert.rejects(page.waitForURL((url) => url.origin === config.baseUrl && url.pathname === '/auth/callback', { timeout: 500 }), { name: 'TimeoutError' });
        } else {
          await page.waitForURL((url) => url.origin === config.baseUrl && url.pathname === '/auth/callback');
          // Wait for the SDK's failed callback to finish (session stays absent).
          await page.waitForFunction(() => !document.body.textContent.includes('Reading the Cubid callback...'));
        }
        phase = `${name}:recover-signed-out`;
        await assertSignedOutRecovery(page, caseConfig.baseUrl);
        if (name === 'wrong-state' || name === 'denied') assert.equal(fixture.counters.tokenRequests, 0, 'FAILED_CALLBACK_EXCHANGED_CODE');
        phase = `${name}:retry`;
        fixture.recover();
        await beginSignIn(page, caseConfig.baseUrl);
        phase = `${name}:recovered-landing`;
        await assertLanding(page, caseConfig);
      } else {
        await assertLanding(page, caseConfig);
        if (name === 'logout-success' || name === 'logout-no-endpoint') {
          phase = `${name}:sign-out`;
          const providerLogoutAdvertised = name === 'logout-success';
          await assertSuccessfulSignOut(page, caseConfig, { providerLogoutAdvertised });
          assert.equal(fixture.counters.logoutRequests, providerLogoutAdvertised ? 1 : 0,
            'LOGOUT_ENDPOINT_BEHAVIOR');
          phase = `${name}:repeat-login`;
          await beginSignIn(page, caseConfig.baseUrl);
          await assertLanding(page, caseConfig);
        }
      }
      // Never serialize errors, URLs, body text, storage, headers, tokens or account IDs.
      results.push({ case: name, verdict: 'PASS' });
    } finally { await context.close(); }
  }
} catch (error) {
  results.push({ case: phase, verdict: (staging || devPilot) && error.name === 'TimeoutError' ? 'BLOCKED' : 'FAIL', category: ['AssertionError', 'TimeoutError', 'Error'].includes(error.name) ? error.name : 'OTHER' });
  process.exitCode = 1;
} finally {
  await browser?.close();
  if (server && server.exitCode === null) {
    server.kill('SIGTERM');
    await Promise.race([new Promise((ok) => server.once('exit', ok)), new Promise((ok) => setTimeout(ok, 5000))]);
    if (server.exitCode === null) server.kill('SIGKILL');
  }
  const mode = local ? 'synthetic-local' : devPilot ? 'approved-dev-pilot-software-web-authn' : 'approved-staging-physical';
  const report = {
    schema: 'mypaytag.sign-in-acceptance.v1',
    mode,
    build: devPilot ? { deploymentId: config?.deploymentId, gitSha: config?.gitSha } : undefined,
    authorizedWindowUtc: devPilot ? { start: config?.windowStartUtc, end: config?.windowEndUtc } : undefined,
    intervalUtc: devPilot ? { start: pilotStartedAt, end: pilotEndedAt ?? new Date().toISOString() } : undefined,
    hostedSignInProven: staging && process.exitCode !== 1,
    softwareStagingPilotProven: devPilot && process.exitCode !== 1,
    results,
  };
  await mkdir('output/playwright', { recursive: true });
  await writeFile('output/playwright/staging-sign-in-result.json', JSON.stringify(report, null, 2), { mode: 0o600 });
  console.log(JSON.stringify(report));
}
