"use client";

import {
  ArrowRight,
  CircleDollarSign,
  Code2,
  ExternalLink,
  GitBranch,
  Link2,
  Route,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import Link from "next/link";

import { MarketingTracks } from "@/components/marketing/marketing-tracks";
import type { TranslationKey } from "@/lib/i18n/namespaces";
import { useTypedTranslation } from "@/lib/i18n/use-typed-translation";

const introPoints = [
  {
    icon: Link2,
    titleKey: "onePaytagTitle",
    textKey: "onePaytagText",
  },
  {
    icon: Route,
    titleKey: "mvpRouteSelectionTitle",
    textKey: "mvpRouteSelectionText",
  },
  {
    icon: ShieldCheck,
    titleKey: "cubidIdentityTitle",
    textKey: "cubidIdentityText",
  },
] as const satisfies ReadonlyArray<{
  icon: typeof Link2;
  titleKey: TranslationKey<"marketing">;
  textKey: TranslationKey<"marketing">;
}>;

const ecosystemStepKeys = [
  "ecosystemStepPayingDapp",
  "ecosystemStepRoute",
  "ecosystemStepPayToDapp",
  "ecosystemStepInstructions",
] as const satisfies readonly TranslationKey<"onboarding">[];

const solverCards = [
  {
    name: "NEAR Intents / 1Click",
    phase: "phaseOneAdapter",
    bestFor: "nearAdapterBestFor",
    text: "nearAdapterDescription",
  },
  {
    name: "LI.FI",
    phase: "phaseTwoAdapter",
    bestFor: "lifiAdapterBestFor",
    text: "lifiAdapterDescription",
  },
  {
    name: "Squid",
    phase: "phaseTwoAdapter",
    bestFor: "squidAdapterBestFor",
    text: "squidAdapterDescription",
  },
  {
    name: "0x Cross-Chain API",
    phase: "phaseTwoAdapter",
    bestFor: "zeroXAdapterBestFor",
    text: "zeroXAdapterDescription",
  },
  {
    name: "Across",
    phase: "phaseTwoAdapter",
    bestFor: "acrossAdapterBestFor",
    text: "acrossAdapterDescription",
  },
  {
    name: "LayerZero / Stargate",
    phase: "phaseTwoAdapter",
    bestFor: "layerZeroAdapterBestFor",
    text: "layerZeroAdapterDescription",
  },
] as const;

const cubidPassportUrl = "https://passport.cubid.me";

const cubidIdentityTasks = [
  "identityElevateStamp",
  "identityOpaquePaytag",
  "identityRawExposure",
  "identityConsent",
] as const;

const registeredPayToWallets = [
  {
    marketingName: "SmarTrust Wallet",
    appUrl: "https://smartrust.example",
    environment: "mainnet",
    registeredUsersWithWallets: 128,
  },
  {
    marketingName: "ChainCrew Test Wallet",
    appUrl: "https://chaincrew.example",
    environment: "testnet",
    registeredUsersWithWallets: 42,
  },
  {
    marketingName: "Example Wallet",
    appUrl: "https://wallet.example",
    environment: "mainnet",
    registeredUsersWithWallets: 0,
  },
];

const visiblePayToWallets = registeredPayToWallets.filter((wallet) => {
  return wallet.environment === "mainnet" && wallet.registeredUsersWithWallets > 0;
});

export function HomePage() {
  const { t: tCommon } = useTypedTranslation("common");
  const { t: tButton } = useTypedTranslation("buttons");
  const { t: tMarketing } = useTypedTranslation("marketing");
  const { t: tOnboarding } = useTypedTranslation("onboarding");
  const { t: tPay } = useTypedTranslation("pay");

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-[#121612]">
      <section className="relative overflow-hidden border-b border-[#d9dfd1] bg-[#0f1712] text-white">
        <div className="absolute inset-0 opacity-55">
          <div className="h-full w-full bg-[radial-gradient(circle_at_18%_28%,rgba(63,167,111,0.42),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(87,134,192,0.36),transparent_24%),linear-gradient(135deg,#0f1712_0%,#17251b_48%,#0d1511_100%)]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#97c39d] to-transparent" />

        <div className="relative mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl content-center gap-12 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="animate-[fadeUp_650ms_ease-out_both]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9fd3a5]">
              {tOnboarding("heroEyebrow")}
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal sm:text-7xl">
              {tOnboarding("heroTitle")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d6dfd1]">
              {tOnboarding("heroDescription")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#9fd3a5] px-5 text-sm font-semibold text-[#101710] transition hover:bg-[#b8e3ba]"
                href="#tracks"
              >
                {tButton("chooseTrack")}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link
                className="inline-flex h-11 items-center justify-center rounded-md border border-[#6f806f] px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                href="/api-docs"
              >
                {tButton("readApiDocs")}
              </Link>
            </div>
          </div>

          <div className="animate-[fadeUp_800ms_160ms_ease-out_both]">
            <div className="relative mx-auto aspect-square max-w-[34rem]">
              <div className="absolute inset-8 rounded-full border border-[#d6e5d0]/20" />
              <div className="absolute inset-20 rounded-full border border-[#d6e5d0]/25" />
              <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#9fd3a5]/40 bg-[#f6f7f2] text-[#121612] shadow-2xl">
                <span className="text-center text-sm font-bold leading-5">
                  {tOnboarding("paytagId")}
                </span>
              </div>
              {ecosystemStepKeys.map((stepKey, index) => (
                <div
                  className={`absolute max-w-40 rounded-md border border-white/15 bg-white/10 p-3 text-sm leading-5 text-[#eef4ea] backdrop-blur transition duration-200 hover:-translate-y-1 hover:bg-white/15 ${
                    index === 0
                      ? "left-0 top-16"
                      : index === 1
                        ? "right-0 top-24"
                        : index === 2
                          ? "bottom-20 left-3"
                          : "bottom-10 right-4"
                  }`}
                  key={stepKey}
                >
                  {tOnboarding(stepKey)}
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 h-[78%] w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gradient-to-b from-transparent via-[#9fd3a5]/70 to-transparent" />
              <div className="absolute left-1/2 top-1/2 h-[78%] w-px -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-gradient-to-b from-transparent via-[#8cb0d8]/70 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#d9dfd1] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#176b46]">
              {tOnboarding("networkEyebrow")}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              {tOnboarding("networkTitle")}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {introPoints.map((item) => {
              const Icon = item.icon;

              return (
                <div className="border-l border-[#d9dfd1] pl-5" key={item.titleKey}>
                  <Icon className="text-[#245c8d]" size={22} aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">
                    {tMarketing(item.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#586250]">
                    {tMarketing(item.textKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#d9dfd1] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#176b46]">
              {tPay("registeredWalletsEyebrow")}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              {tPay("registeredWalletsTitle")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#586250]">
              {tPay("registeredWalletsDescription")}
            </p>
          </div>
          <div className="grid gap-3">
            {visiblePayToWallets.length > 0 ? (
              visiblePayToWallets.map((wallet) => (
                <article
                  className="flex flex-col gap-3 rounded-md border border-[#d9dfd1] bg-[#fbfcf8] p-4 sm:flex-row sm:items-center sm:justify-between"
                  key={wallet.appUrl}
                >
                  <div>
                    <a
                      className="inline-flex items-center gap-2 text-base font-semibold text-[#176b46] hover:underline"
                      href={wallet.appUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {wallet.marketingName}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-sm leading-6 text-[#586250]">
                      {tPay("mainnetWalletDescription")}
                    </p>
                  </div>
                  <span className="rounded-md border border-[#c8d4bf] bg-white px-3 py-2 text-sm font-semibold text-[#33402f]">
                    {tCommon("users", {
                      count: wallet.registeredUsersWithWallets,
                    })}
                  </span>
                </article>
              ))
            ) : (
              <p className="rounded-md border border-[#d9dfd1] bg-[#fbfcf8] p-4 text-sm leading-6 text-[#586250]">
                {tPay("emptyWalletDirectory")}
              </p>
            )}
          </div>
        </div>
      </section>

      <MarketingTracks />

      <section
        className="border-t border-[#d9dfd1] bg-[#101710] text-white"
        id="solver-adapters"
        data-testid="solver-adapters"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9fd3a5]">
                {tMarketing("solverPhaseEyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                {tMarketing("solverMvpTitle")}
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#c9d7c4]">
                {tMarketing("solverMvpDescription")}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {solverCards.map((solver) => (
                <article
                  className="rounded-md border border-white/12 bg-white/[0.06] p-5 transition duration-200 hover:-translate-y-1 hover:bg-white/[0.09]"
                  key={solver.name}
                >
                  <p className="text-xs font-semibold uppercase tracking-normal text-[#9fd3a5]">
                    {tMarketing(solver.phase)}
                  </p>
                  <h3 className="text-lg font-semibold">{solver.name}</h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-[#9fd3a5]">
                    {tMarketing(solver.bestFor)}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#d7e1d2]">{tMarketing(solver.text)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f7f2]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#176b46]">
              {tMarketing("integrationEyebrow")}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              {tMarketing("integrationTitle")}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {([
              {
                icon: Code2,
                title: "resolveCardTitle",
                text: "resolveCardDescription",
              },
              {
                icon: WalletCards,
                title: "intentCardTitle",
                text: "intentCardDescription",
              },
              {
                icon: GitBranch,
                title: "identityCardTitle",
                text: "identityCardDescription",
              },
              {
                icon: CircleDollarSign,
                title: "executionCardTitle",
                text: "executionCardDescription",
              },
            ] as const).map((item) => {
              const Icon = item.icon;

              return (
                <div className="rounded-md border border-[#d9dfd1] bg-white p-5" key={item.title}>
                  <Icon className="text-[#245c8d]" size={22} aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold">{tMarketing(item.title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#586250]">{tMarketing(item.text)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#d9dfd1] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 border-b border-[#d9dfd1] px-6 py-14 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#176b46]">
              {tMarketing("passportEyebrow")}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              {tMarketing("passportTitle")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#586250]">
              {tMarketing("passportDescription")}
            </p>
            <a
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#c8d4bf] bg-white px-5 text-sm font-semibold text-[#1e2b1d] transition hover:bg-[#f1f4ec]"
              href={cubidPassportUrl}
              rel="noreferrer"
              target="_blank"
            >
              {tButton("openPassport")}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {cubidIdentityTasks.map((task) => (
              <div className="rounded-md border border-[#d9dfd1] bg-[#fbfcf8] p-4" key={task}>
                <p className="text-sm font-semibold leading-6 text-[#151713]">{tMarketing(task)}</p>
                <p className="mt-2 text-sm leading-6 text-[#586250]">
                  {tMarketing("passportTaskDescription")}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-semibold">{tMarketing("buildTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-[#586250]">
              {tMarketing("buildDescription")}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#176b46] px-5 text-sm font-semibold text-white transition hover:bg-[#12583a]"
              href="/reference"
            >
              {tButton("openApiReference")}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#c8d4bf] bg-white px-5 text-sm font-semibold text-[#1e2b1d] transition hover:bg-[#f1f4ec]"
              href="#tracks"
            >
              {tButton("compareTracks")}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
