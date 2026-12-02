import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { blogPosts } from "../src/lib/blog-posts.ts";

const publicPaths = ["/", "/for/users", "/for/payor-apps", "/for/payee-apps", "/blog", "/api-docs", "/api-playground", "/reference", ...blogPosts.map((p) => `/blog/${p.slug}`)];
const privatePaths = ["/history", "/history/unused", "/settings", "/developer", "/enter-paytag", "/auth/callback", "/actions/route-selection/synthetic-check"];
const origin = "https://mypaytag.com";
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function withServer(mode, check) {
  const socket = createServer();
  await new Promise((ok) => socket.listen(0, "127.0.0.1", ok));
  const port = socket.address().port;
  await new Promise((ok) => socket.close(ok));
  const base = `http://127.0.0.1:${port}`;
  const env = Object.fromEntries(["PATH", "HOME", "TMPDIR", "SYSTEMROOT"].filter((key) => process.env[key]).map((key) => [key, process.env[key]]));
  Object.assign(env, { VERCEL_ENV: mode, NEXT_TELEMETRY_DISABLED: "1" });
  const server = spawn(process.execPath, [createRequire(import.meta.url).resolve("next/dist/bin/next"), "dev", "--webpack", "--hostname", "127.0.0.1", "--port", String(port)], { env, stdio: "ignore" });
  try {
    let ready = false;
    const deadline = Date.now() + 90000;
    while (Date.now() < deadline && server.exitCode === null) {
      try { ready = (await fetch(base, { signal: AbortSignal.timeout(1000) })).ok; } catch { /* startup only */ }
      if (ready) break;
      await sleep(300);
    }
    assert.ok(ready, "Local indexing test server did not start");
    await check(async (path) => {
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(30000), headers: { "User-Agent": "Googlebot" } });
      return { response, html: await response.text() };
    });
  } finally {
    if (server.exitCode === null) {
      server.kill("SIGTERM");
      await Promise.race([new Promise((ok) => server.once("exit", ok)), sleep(5000)]);
      if (server.exitCode === null) server.kill("SIGKILL");
    }
  }
}

function canonicalLinks(html) {
  return [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)].map((m) => /href="([^"]+)"/.exec(m[0])?.[1]);
}

await withServer("production", async (get) => {
  for (const path of publicPaths) {
    const { response, html } = await get(`${path}?utm_source=synthetic-check`);
    assert.equal(response.status, 200, path);
    assert.ok(!response.headers.get("x-robots-tag")?.includes("noindex"), path);
    assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), path);
    if (path === "/reference") assert.equal(response.headers.get("link"), `<${origin}/reference>; rel="canonical"`);
    else assert.deepEqual(canonicalLinks(html), [`${origin}${path === "/" ? "" : path}`], path);
  }
  for (const path of privatePaths) {
    const { response, html } = await get(`${path}?state=synthetic-check`);
    assert.match(response.headers.get("x-robots-tag") || "", /noindex/, path);
    assert.deepEqual(canonicalLinks(html), [], path);
  }
  const { response: missing, html: missingHtml } = await get("/blog/synthetic-nonexistent");
  assert.equal(missing.status, 404);
  assert.deepEqual(canonicalLinks(missingHtml), []);
  const { html: sitemap } = await get("/sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(urls.sort(), publicPaths.map((p) => `${origin}${p === "/" ? "" : p}`).sort());
  const { html: robots } = await get("/robots.txt");
  assert.match(robots, /Sitemap: https:\/\/mypaytag\.com\/sitemap\.xml/);
  assert.ok(!robots.includes("Disallow: /history"), "Crawlers must be able to see noindex");
  console.log(`production indexing: ${publicPaths.length} public canonicals, ${privatePaths.length} private exclusions, 404, sitemap and robots PASS`);
});

await withServer("preview", async (get) => {
  for (const path of ["/", "/for/users", "/reference", "/history"]) {
    const { response } = await get(path);
    assert.match(response.headers.get("x-robots-tag") || "", /noindex/, path);
  }
  const { html: sitemap } = await get("/sitemap.xml");
  assert.ok(!sitemap.includes("<loc>"));
  const { html: robots } = await get("/robots.txt");
  assert.ok(!robots.includes("Sitemap:"));
  console.log("preview indexing: global noindex and no sitemap discovery PASS");
});
