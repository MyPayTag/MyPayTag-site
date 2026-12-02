import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

export const sha256 = (value) => createHash('sha256').update(value).digest('hex');
export const issuer = 'https://staging-id.cubid.me';

async function assertPreferences(response, paytagRefSha256, prefix) {
  assert.equal(response.status(), 200, `${prefix}_REJECTED`);
  const payload = await response.json();
  assert.equal(payload.schema, 'mypaytag.portal.preferences.v1', `${prefix}_SCHEMA`);
  assert.ok(Array.isArray(payload.groups) && payload.groups.some((group) =>
    typeof group?.paytagRef === 'string' && sha256(group.paytagRef) === paytagRefSha256), `${prefix}_ACCOUNT_MISMATCH`);
}

// Both mocked and live modes exercise these same browser assertions.
export async function beginSignIn(page, baseUrl) {
  await page.goto(`${baseUrl}/settings`);
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().click();
}

export async function assertLanding(page, config) {
  const { baseUrl, subjectSha256, paytagRefSha256, timeoutMs = 30000 } = config;
  await page.waitForURL((url) => url.origin === baseUrl && url.pathname === '/auth/callback', { timeout: timeoutMs });
  assert.ok(!new URL(page.url()).searchParams.has('error'), 'CALLBACK_DENIED');
  try {
    await page.getByText('Cubid sign-in is complete.', { exact: true }).waitFor({ timeout: timeoutMs });
  } catch { assert.fail('CALLBACK_NOT_COMPLETED'); }
  // Keep the raw session and subject inside the browser. Never return tokens or IDs.
  const accountMatches = await page.evaluate(async ({ expected, expectedIssuer }) => {
    const session = JSON.parse(localStorage.getItem('cubid.auth.session') || 'null');
    if (!session?.accessToken || !session.subject || session.issuer !== expectedIssuer) return false;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(session.subject));
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('') === expected;
  }, { expected: subjectSha256, expectedIssuer: issuer });
  assert.ok(accountMatches, 'ACCOUNT_MISMATCH');
  const responsePromise = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/portal/preferences' && response.request().method() === 'GET',
  { timeout: timeoutMs });
  await page.goto(`${baseUrl}/settings`);
  const response = await responsePromise;
  await assertPreferences(response, paytagRefSha256, 'PORTAL');
  await page.getByRole('heading', { name: 'Prioritize where payments land', exact: true }).waitFor();
  // A second independent page load must use the same account, not callback copy alone.
  const reloadResponse = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/portal/preferences' && r.request().method() === 'GET', { timeout: timeoutMs });
  await page.reload();
  await assertPreferences(await reloadResponse, paytagRefSha256, 'RELOAD_PORTAL');
  const retained = await page.evaluate(async (expected) => {
    const session = JSON.parse(localStorage.getItem('cubid.auth.session') || 'null');
    if (!session?.subject || !session.accessToken) return false;
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(session.subject));
    return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('') === expected;
  }, subjectSha256);
  assert.ok(retained, 'RELOAD_ACCOUNT_MISMATCH');
}

export async function assertSignedOutRecovery(page, baseUrl) {
  await page.goto(`${baseUrl}/settings`);
  await page.getByRole('button', { name: 'Sign in', exact: true }).first().waitFor();
  const absent = await page.evaluate(() => !JSON.parse(localStorage.getItem('cubid.auth.session') || 'null')?.accessToken);
  assert.ok(absent, 'FAILURE_RETAINED_SESSION');
  const status = await page.evaluate(async () => (await fetch('/api/portal/preferences')).status);
  assert.equal(status, 401, 'ANONYMOUS_ACCESS_ALLOWED');
}
