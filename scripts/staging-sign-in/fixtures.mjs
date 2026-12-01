import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { issuer, sha256 } from './acceptance.mjs';

export const fixtureSubject = 'synthetic-approved-account-A';
export const fixturePaytag = 'synthetic-owned-paytag-A';
export const fixtureConfig = {
  clientId: 'synthetic-client',
  subjectSha256: sha256(fixtureSubject),
  paytagRefSha256: sha256(fixturePaytag),
};

// Ephemeral RSA material never leaves memory. The real SDK verifies this synthetic JWT.
export async function installFixtures(context, baseUrl, initialScenario) {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'synthetic', use: 'sig', alg: 'RS256' };
  let scenario = initialScenario;
  let nonce;
  let previousState;
  const counters = { launches: 0, logoutRequests: 0, tokenRequests: 0, blockedRequests: 0, preferencesRequests: 0 };
  const json = (route, payload, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(payload) });
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === issuer && url.pathname === '/authorize') {
      counters.launches++;
      const state = url.searchParams.get('state');
      assert.ok(state && state !== previousState, 'RECOVERY_MUST_START_FRESH_TRANSACTION');
      previousState = state;
      nonce = url.searchParams.get('nonce');
      assert.equal(url.searchParams.get('redirect_uri'), `${baseUrl}/auth/callback`);
      assert.equal(url.searchParams.get('code_challenge_method'), 'S256');
      assert.ok(url.searchParams.get('code_challenge'));
      if (scenario === 'timeout') return route.fulfill({ contentType: 'text/html', body: '<p>Synthetic provider waiting</p>' });
      const callback = new URL('/auth/callback', baseUrl);
      if (scenario === 'denied') {
        callback.searchParams.set('error', 'access_denied');
        callback.searchParams.set('error_description', 'synthetic-private-error-do-not-retain');
      }
      else callback.searchParams.set('code', 'synthetic-code');
      callback.searchParams.set('state', scenario === 'wrong-state' ? 'synthetic-wrong-state' : state);
      return route.fulfill({ status: 302, headers: { location: callback.href }, body: '' });
    }
    if (url.origin === issuer && url.pathname === '/logout') {
      counters.logoutRequests++;
      assert.equal(url.searchParams.get('client_id'), 'synthetic-client', 'LOGOUT_CLIENT_ID');
      assert.equal(url.searchParams.get('post_logout_redirect_uri'), `${baseUrl}/`, 'LOGOUT_REDIRECT_URI');
      return route.fulfill({ status: 302, headers: { location: `${baseUrl}/` }, body: '' });
    }
    if (url.origin !== baseUrl) {
      counters.blockedRequests++;
      return route.abort('blockedbyclient');
    }
    if (url.pathname.startsWith('/api/cubid/oidc/')) {
      switch (url.pathname.split('/').at(-1)) {
        case 'discovery':
          if (scenario === 'launch-failure') return json(route, { error: 'synthetic_unavailable' }, 503);
          return json(route, {
            issuer,
            authorization_endpoint: `${issuer}/authorize`,
            token_endpoint: `${issuer}/token`,
            userinfo_endpoint: `${issuer}/userinfo`,
            jwks_uri: `${issuer}/jwks`,
            ...(scenario === 'logout-no-endpoint' ? {} : { end_session_endpoint: `${issuer}/logout` }),
            response_types_supported: ['code'],
            subject_types_supported: ['public'],
            id_token_signing_alg_values_supported: ['RS256'],
          });
        case 'token': {
          counters.tokenRequests++;
          if (scenario === 'token-failure') return json(route, { error: 'invalid_grant' }, 400);
          const now = Math.floor(Date.now() / 1000);
          const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
          const claims = { iss: issuer, aud: 'synthetic-client', sub: fixtureSubject, iat: now, exp: now + 600, nonce };
          const unsigned = `${encode({ alg: 'RS256', kid: 'synthetic' })}.${encode(claims)}`;
          return json(route, { access_token: 'synthetic-access-token', token_type: 'Bearer', expires_in: 600, id_token: `${unsigned}.${sign('RSA-SHA256', Buffer.from(unsigned), privateKey).toString('base64url')}` });
        }
        case 'jwks': return json(route, { keys: [jwk] });
        case 'userinfo': return json(route, { sub: scenario === 'wrong-account' ? 'synthetic-unrelated-B' : fixtureSubject });
        default: return route.abort();
      }
    }
    if (url.pathname === '/api/portal/preferences') {
      // Anonymous requests exercise the real Next route guard rather than a fixture-made 401.
      if (request.headers().authorization !== 'Bearer synthetic-access-token') return route.continue();
      const reloaded = ++counters.preferencesRequests >= 2;
      const foreign = scenario === 'wrong-portal-account' || (reloaded && scenario === 'wrong-reload-account');
      const emptyInitially = scenario === 'fresh-empty-success' || scenario === 'empty-to-nonempty';
      const groups = emptyInitially && !(reloaded && scenario === 'empty-to-nonempty')
        ? []
        : [{ paytagRef: foreign || scenario === 'empty-to-nonempty' ? 'synthetic-foreign-paytag' : fixturePaytag, chain: 'base', network: 'testnet', asset: 'TEST', routes: [] }];
      return json(route, {
        schema: reloaded && scenario === 'wrong-reload-schema' ? 'synthetic-invalid-schema' : 'mypaytag.portal.preferences.v1',
        user: {},
        groups: reloaded && scenario === 'empty-reload-groups' ? [] : groups,
      });
    }
    if (url.pathname.startsWith('/api/')) return route.abort();
    return route.continue();
  });
  return { counters, recover: () => { scenario = 'success'; } };
}
