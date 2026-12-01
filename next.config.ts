import type { NextConfig } from "next";
import path from "node:path";
import { canonicalOrigin, privatePagePaths } from "./src/lib/indexing.mjs";

const nextConfig: NextConfig = {
  async headers() {
    return [
      ...(process.env.VERCEL_ENV === "preview" ? [{
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, noarchive" }],
      }] : []),
      { source: "/reference", headers: [{ key: "Link", value: `<${canonicalOrigin}/reference>; rel="canonical"` }] },
      ...privatePagePaths.flatMap((path) => [path, `${path}/:path*`]).map((source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value: "no-store",
          },
          {
            key: "Referrer-Policy",
            value: "no-referrer",
          },
          {
            key: "X-Robots-Tag",
            value: "noindex, noarchive",
          },
        ],
      })),
    ];
  },
  turbopack: {
    root: path.resolve(process.cwd(), "../.."),
  },
};

export default nextConfig;
