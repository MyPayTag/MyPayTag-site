export const devAuthContractSchema = "mypaytag.dev-auth-contract.v1";
export const approvedDevResolverOrigin =
  "https://jfokrkxtjbyxhjdtqaku.supabase.co";

export function matchesApprovedDevResolver(value: string | undefined) {
  if (!value) return false;
  if (value !== approvedDevResolverOrigin && value !== `${approvedDevResolverOrigin}/`) {
    return false;
  }
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.username === "" &&
      url.password === "" &&
      url.hostname === "jfokrkxtjbyxhjdtqaku.supabase.co" &&
      url.port === "" &&
      url.pathname === "/" &&
      url.search === "" &&
      url.hash === ""
    );
  } catch {
    return false;
  }
}

interface DevAuthContractEnvironment {
  MYPAYTAG_RESOLVER_BASE_URL?: string;
  VERCEL_ENV?: string;
  VERCEL_GIT_COMMIT_REF?: string;
  VERCEL_GIT_COMMIT_SHA?: string;
}

export function buildDevAuthContract(env: DevAuthContractEnvironment) {
  if (
    env.VERCEL_ENV !== "preview" ||
    env.VERCEL_GIT_COMMIT_REF !== "dev" ||
    !/^[a-f0-9]{40}$/.test(env.VERCEL_GIT_COMMIT_SHA ?? "")
  ) {
    return null;
  }
  return {
    schema: devAuthContractSchema,
    gitSha: env.VERCEL_GIT_COMMIT_SHA as string,
    resolverMatches: matchesApprovedDevResolver(env.MYPAYTAG_RESOLVER_BASE_URL),
  };
}
