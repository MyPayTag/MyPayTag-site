import type { MetadataRoute } from "next";
import { canonicalOrigin } from "@/lib/indexing.mjs";

export default function robots(): MetadataRoute.Robots {
  // Let crawlers read private-page noindex headers; do not hide those directives
  // behind a robots disallow. Authentication remains the access boundary.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(process.env.VERCEL_ENV === "preview" ? {} : { sitemap: `${canonicalOrigin}/sitemap.xml` }),
  };
}
