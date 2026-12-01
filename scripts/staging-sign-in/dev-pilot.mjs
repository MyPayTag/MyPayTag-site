import assert from 'node:assert/strict';

import { assertLanding, assertSuccessfulSignOut, beginSignIn, sha256 } from './acceptance.mjs';
import { createDevPilotDeadline, devPilotContract } from './dev-pilot-config.mjs';

async function verifyDeployedContract(context, config) {
  const endpoint = `${config.baseUrl}/api/dev/auth-contract`;
  const response = await context.request.get(endpoint, { maxRedirects: 0 });
  assert.equal(response.url(), endpoint, 'PILOT_CONTRACT_REDIRECTED');
  assert.equal(response.status(), 200, 'PILOT_CONTRACT_REJECTED');
  assert.match(response.headers()['cache-control'] ?? '', /no-store/, 'PILOT_CONTRACT_CACHEABLE');
  assert.deepEqual(await response.json(), {
    schema: 'mypaytag.dev-auth-contract.v1',
    gitSha: config.gitSha,
    resolverMatches: true,
  }, 'PILOT_CONTRACT_MISMATCH');
}

async function consentIfShown(page, callback) {
  await page.waitForURL((url) =>
    (url.origin === devPilotContract.loginOrigin && ['/continue', '/allow'].includes(url.pathname)) ||
      url.origin + url.pathname === callback);
  if (new URL(page.url()).pathname === '/continue') {
    await page.getByRole('link', { name: /^(Continue for now|Skip for now)$/ }).first().click();
    await page.waitForURL((url) =>
      (url.origin === devPilotContract.loginOrigin && url.pathname === '/allow') ||
        url.origin + url.pathname === callback);
  }
  assert.equal(new URL(page.url()).pathname, '/allow', 'PILOT_CONSENT_NOT_SHOWN');
  const shareEmail = page.getByRole('checkbox', { name: 'Share a verified email with this app' });
  await shareEmail.waitFor();
  await shareEmail.uncheck();
  assert.equal(await shareEmail.isChecked(), false, 'PILOT_EMAIL_CONSENT_RETAINED');
  await page.getByRole('button', { name: 'Approve and continue', exact: true }).click();
}

async function startHostedAuthorization(page, config) {
  await beginSignIn(page, config.baseUrl);
  await page.waitForURL((url) => url.origin === config.loginOrigin && url.pathname === '/login');
  await page.getByText('MyPayTag dev staging pilot', { exact: true }).first().waitFor();
}

async function createPasskey(page) {
  await page.getByRole('button', { name: "I don't have a passkey", exact: true }).click();
  await page.getByRole('button', { name: "I'm new to Cubid. Create a passkey.", exact: true }).click();
  await page.getByRole('textbox', { name: 'Passkey label' }).fill('MyPayTag dev acceptance fixture');
  await page.getByRole('button', { name: 'Create New Passkey', exact: true }).click();
  await page.getByRole('checkbox', { name: 'Check all boxes' }).check();
  await page.getByRole('button', { name: 'Proceed to Create Passkey', exact: true }).click();
}

async function useExistingPasskey(page) {
  const saved = page.getByRole('button', { name: 'Sign with passkey', exact: true });
  if (await saved.isVisible()) return saved.click();
  await page.getByRole('button', { name: 'Use my passkey on this device', exact: true }).click();
  await page.getByRole('button', { name: 'Open browser options', exact: true }).click();
}

async function completeAuthorization(page, config, authenticate, deadline) {
  const exchange = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/cubid/oidc/token' &&
      response.request().method() === 'POST');
  const userinfo = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/cubid/oidc/userinfo' && response.ok());
  exchange.catch(() => {});
  userinfo.catch(() => {});
  deadline.assertActive();
  await authenticate(page);
  await consentIfShown(page, config.callback);
  deadline.assertActive();
  assert.ok((await exchange).ok(), 'PILOT_CODE_EXCHANGE_REJECTED');
  const { sub } = await (await userinfo).json();
  assert.ok(typeof sub === 'string' && sub.length > 0, 'PILOT_USERINFO_SUBJECT_MISSING');
  await assertLanding(page, {
    ...config,
    portalExpectation: 'empty',
    subjectSha256: sha256(sub),
  });
  deadline.assertActive();
  return sub;
}

export async function runDevPilot(browser, config, previewCookie) {
  const context = await browser.newContext({ locale: 'en-US', serviceWorkers: 'block' });
  const page = await context.newPage();
  page.setDefaultTimeout(config.timeoutMs);
  const cdp = await context.newCDPSession(page);
  let authorizeBindingVerified = false;
  let logoutBindingVerified = false;
  const deadline = createDevPilotDeadline(config, { onExpire: () => context.close() });
  async function run() {
    deadline.assertActive();
    await context.addCookies([previewCookie]);
    await verifyDeployedContract(context, config);
    deadline.assertActive();
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      const allowed = [config.baseUrl, config.issuer, config.loginOrigin].includes(url.origin);
      if (!allowed) return route.abort('blockedbyclient');
      if (url.origin === config.issuer && url.pathname === '/authorize') {
        assert.equal(url.searchParams.get('client_id'), config.clientId, 'PILOT_AUTHORIZE_CLIENT');
        assert.equal(url.searchParams.get('redirect_uri'), config.callback, 'PILOT_AUTHORIZE_CALLBACK');
        assert.equal(url.searchParams.get('response_type'), 'code', 'PILOT_AUTHORIZE_RESPONSE');
        assert.equal(url.searchParams.get('code_challenge_method'), 'S256', 'PILOT_AUTHORIZE_PKCE');
        assert.ok(url.searchParams.get('state') && url.searchParams.get('nonce'), 'PILOT_AUTHORIZE_TRANSACTION');
        authorizeBindingVerified = true;
      }
      if (url.origin === config.issuer && url.pathname === '/logout') {
        assert.equal(url.searchParams.get('client_id'), config.clientId, 'PILOT_LOGOUT_CLIENT');
        assert.equal(url.searchParams.get('post_logout_redirect_uri'), `${config.baseUrl}/`, 'PILOT_LOGOUT_REDIRECT');
        logoutBindingVerified = true;
      }
      if (url.origin === config.baseUrl && url.pathname.startsWith('/api/portal/')) {
        assert.equal(route.request().method(), 'GET', 'PILOT_PORTAL_WRITE_BLOCKED');
      }
      return route.continue();
    });
    await cdp.send('WebAuthn.enable');
    await cdp.send('WebAuthn.addVirtualAuthenticator', { options: {
      protocol: 'ctap2',
      ctap2Version: 'ctap2_1',
      transport: 'internal',
      hasResidentKey: true,
      hasUserVerification: true,
      isUserVerified: true,
      automaticPresenceSimulation: true,
    } });

    deadline.assertActive();
    await startHostedAuthorization(page, config);
    assert.ok(authorizeBindingVerified, 'PILOT_AUTHORIZE_NOT_OBSERVED');
    const firstSubject = await completeAuthorization(page, config, createPasskey, deadline);
    await assertSuccessfulSignOut(page, config, { providerLogoutAdvertised: true });
    deadline.assertActive();
    await context.clearCookies();
    await context.addCookies([previewCookie]);
    authorizeBindingVerified = false;
    await startHostedAuthorization(page, config);
    assert.ok(authorizeBindingVerified, 'PILOT_REPEAT_AUTHORIZE_NOT_OBSERVED');
    deadline.assertActive();
    const secondSubject = await completeAuthorization(page, config, useExistingPasskey, deadline);
    await assertSuccessfulSignOut(page, config, { providerLogoutAdvertised: true });
    deadline.assertActive();
    assert.equal(secondSubject, firstSubject, 'PILOT_REPEAT_ACCOUNT_MISMATCH');
    assert.ok(logoutBindingVerified, 'PILOT_LOGOUT_NOT_OBSERVED');
    return {
      anonymousGuardVerified: true,
      appSessionVerified: true,
      callbackUiVerified: true,
      deployedContractVerified: true,
      emptyPortalReloadVerified: true,
      explicitConsentWithoutEmailVerified: true,
      logoutVerified: true,
      repeatAccountVerified: true,
      softwareWebAuthn: true,
    };
  }
  try {
    return await Promise.race([run(), deadline.promise]);
  } finally {
    deadline.cancel();
    await context.close();
  }
}
