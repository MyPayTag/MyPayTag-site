export const canonicalOrigin = "https://mypaytag.com";

export const publicPagePaths = [
  "/", "/for/payor-apps", "/for/payee-apps", "/for/users", "/blog",
  "/api-docs", "/api-playground", "/reference",
];

export const privatePagePaths = [
  "/history", "/actions", "/settings", "/auth", "/developer", "/enter-paytag",
];

/** @param {string} path */
export function canonicalUrl(path) {
  if (!path.startsWith("/") || path.startsWith("//")) throw new Error("Expected a local path");
  const url = new URL(path, canonicalOrigin);
  url.search = "";
  url.hash = "";
  return url.pathname === "/" ? url.origin : url.href;
}
