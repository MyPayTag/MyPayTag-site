import { buildDevAuthContract } from "@/lib/cubid/dev-auth-contract";

const noStoreHeaders = {
  "Cache-Control": "no-store, max-age=0",
};

export async function GET() {
  const contract = buildDevAuthContract({
    MYPAYTAG_RESOLVER_BASE_URL: process.env.MYPAYTAG_RESOLVER_BASE_URL,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_GIT_COMMIT_REF: process.env.VERCEL_GIT_COMMIT_REF,
    VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA,
  });
  if (!contract) {
    return new Response(null, { headers: noStoreHeaders, status: 404 });
  }
  return Response.json(contract, { headers: noStoreHeaders });
}
