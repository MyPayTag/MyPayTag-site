import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

export const sha256 = (value) => createHash('sha256').update(value).digest('hex');
export const issuer = 'https://staging-id.cubid.me';

async function assertPreferences(response, expectation, paytagRefSha256, prefix) {
  assert.equal(response.status(), 200, `${prefix}_REJECTED`);
  const payload = await response.json();
  assert.equal(payload.schema, 'mypaytag.portal.preferences.v1', `${prefix}_SCHEMA`);
  assert.ok(Array.isArray(payload.groups), `${prefix}_GROUPS`);
  if (expectation === 'empty') {
    assert.equal(payload.groups.length, 0, `${prefix}_EMPTY_ACCOUNT_MISMATCH`);
    return;
  }
  assert.equal(expectation, 'owned', `${prefix}_UNKNOWN_EXPECTATION`);
  assert.ok(payload.groups.some((group) => typeof group?.paytagRef === 'string' &&
    sha256(group.paytagRef) === paytagRefSha256), `${prefix}_ACCOUNT_MISMATCH`);
}

// Both mocked and live modes exercise these same browser assertions.
export async function beginSignIn(page, baseUrl) {
  await page.goto(`${baseUrl}/settings`);
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().click();
}

export async function assertLanding(page, config) {
  const {
    baseUrl,
    clientId,
    portalExpectation = 'owned',
    subjectSha256,
    paytagRefSha256,
    timeoutMs = 30000,
  } = config;
  await page.waitForURL((url) => url.origin === baseUrl && url.pathname === '/auth/callback', { timeout: timeoutMs });
  assert.ok(!new URL(page.url()).searchParams.has('error'), 'CALLBACK_DENIED');
  try {
    await page.getByText('Cubid sign-in is complete.', { exact: true }).waitFor({ timeout: timeoutMs });
  } catch { assert.fail('CALLBACK_NOT_COMPLETED'); }
  // Keep the raw session and subject inside the browser. Never return tokens or IDs.
  const accountMatches = await page.evaluate(async ({ expected, expectedClient, expectedIssuer }) => {
    const session = JSON.parse(localStorage.getItem('cubid.auth.session') || 'null');
    if (!session?.accessToken || !session.subject || session.issuer !== expectedIssuer ||
        (expectedClient !== undefined && session.clientId !== expectedClient)) return false;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(session.subject));
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('') === expected;
  }, { expected: subjectSha256, expectedClient: clientId, expectedIssuer: issuer });
  assert.ok(accountMatches, 'ACCOUNT_MISMATCH');
  const responsePromise = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/portal/preferences' && response.request().method() === 'GET',
  { timeout: timeoutMs });
  await page.goto(`${baseUrl}/settings`);
  const response = await responsePromise;
  await assertPreferences(response, portalExpectation, paytagRefSha256, 'PORTAL');
  await page.getByRole('heading', { name: 'Prioritize where payments land', exact: true }).waitFor();
  // A second independent page load must use the same account, not callback copy alone.
  const reloadResponse = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/portal/preferences' && r.request().method() === 'GET', { timeout: timeoutMs });
  await page.reload();
  await assertPreferences(await reloadResponse, portalExpectation, paytagRefSha256, 'RELOAD_PORTAL');
  const retained = await page.evaluate(async (expected) => {
    const session = JSON.parse(localStorage.getItem('cubid.auth.session') || 'null');
    if (!session?.subject || !session.accessToken) return false;
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(session.subject));
    return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('') === expected;
  }, subjectSha256);
  assert.ok(retained, 'RELOAD_ACCOUNT_MISMATCH');
}

export async function assertSuccessfulSignOut(page, config, { providerLogoutAdvertised }) {
  const { baseUrl, timeoutMs = 30000 } = config;
  const logoutNavigation = providerLogoutAdvertised
    ? page.waitForURL((url) => url.href === new URL('/', baseUrl).href, { timeout: timeoutMs })
    : null;
  const accountMenu = page.locator('details.mpt-account-dropdown');
  if (!(await accountMenu.getAttribute('open'))) await accountMenu.locator('summary').click();
  await page.getByRole('button', { name: 'Sign out', exact: true }).first().click();
  await logoutNavigation;
  if (!providerLogoutAdvertised) {
    await page.getByRole('button', { name: 'Sign in', exact: true }).first().waitFor({ timeout: timeoutMs });
  }
  const absent = await page.evaluate(() =>
    !JSON.parse(localStorage.getItem('cubid.auth.session') || 'null')?.accessToken);
  assert.ok(absent, 'LOGOUT_RETAINED_SESSION');
  await page.goto(`${baseUrl}/settings`);
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().waitFor({ timeout: timeoutMs });
  const anonymousStatus = await page.evaluate(async () => (await fetch('/api/portal/preferences')).status);
  assert.equal(anonymousStatus, 401, 'ANONYMOUS_ACCESS_ALLOWED');
  await page.reload();
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().waitFor({ timeout: timeoutMs });
  const stillAbsent = await page.evaluate(() =>
    !JSON.parse(localStorage.getItem('cubid.auth.session') || 'null')?.accessToken);
  assert.ok(stillAbsent, 'LOGOUT_RELOAD_RESTORED_SESSION');
}

export async function assertSignedOutRecovery(page, baseUrl) {
  await page.goto(`${baseUrl}/settings`);
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().waitFor();
  const absent = await page.evaluate(() => !JSON.parse(localStorage.getItem('cubid.auth.session') || 'null')?.accessToken);
  assert.ok(absent, 'FAILURE_RETAINED_SESSION');
  const status = await page.evaluate(async () => (await fetch('/api/portal/preferences')).status);
  assert.equal(status, 401, 'ANONYMOUS_ACCESS_ALLOWED');
}
