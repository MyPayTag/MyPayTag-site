"use client";

import {
  BadgeCheck,
  BanknoteArrowDown,
  Check,
  Code2,
  Gift,
  Landmark,
  Network,
  PlugZap,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Tags,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import type { TranslationKey } from "@/lib/i18n/namespaces";
import { useTypedTranslation } from "@/lib/i18n/use-typed-translation";

type MarketingKey = TranslationKey<"marketing">;

type TrackId = "sending" | "receiving" | "users";

const tracks: Record<
  TrackId,
  {
    accent: string;
    audience: MarketingKey;
    benefits: Array<{ icon: typeof Code2; title: MarketingKey; text: MarketingKey }>;
    eyebrow: MarketingKey;
    features: MarketingKey[];
    intro: MarketingKey;
    title: MarketingKey;
  }
> = {
  sending: {
    accent: "#176b46",
    audience: "sendingAudience",
    eyebrow: "sendingEyebrow",
    title: "sendingTitle",
    intro: "sendingIntro",
    benefits: [
      {
        icon: Code2,
        title: "sendingResolverTitle",
        text: "sendingResolverText",
      },
      {
        icon: Network,
        title: "sendingBoundariesTitle",
        text: "sendingBoundariesText",
      },
      {
        icon: Repeat2,
        title: "sendingOptimizationTitle",
        text: "sendingOptimizationText",
      },
      {
        icon: BanknoteArrowDown,
        title: "sendingFeesTitle",
        text: "sendingFeesText",
      },
    ],
    features: [
      "sendingFeatureWallets",
      "sendingFeatureCompatibility",
      "sendingFeatureControl",
      "sendingFeatureSupport",
    ],
  },
  receiving: {
    accent: "#245c8d",
    audience: "receivingAudience",
    eyebrow: "receivingEyebrow",
    title: "receivingTitle",
    intro: "receivingIntro",
    benefits: [
      {
        icon: Gift,
        title: "receivingGrowthTitle",
        text: "receivingGrowthText",
      },
      {
        icon: WalletCards,
        title: "receivingTopUpTitle",
        text: "receivingTopUpText",
      },
      {
        icon: PlugZap,
        title: "receivingAbstractionTitle",
        text: "receivingAbstractionText",
      },
      {
        icon: Landmark,
        title: "receivingFeesTitle",
        text: "receivingFeesText",
      },
    ],
    features: [
      "receivingFeatureRegister",
      "receivingFeatureCompatibility",
      "receivingFeatureControl",
      "receivingFeatureEngagement",
    ],
  },
  users: {
    accent: "#6a5c1f",
    audience: "usersAudience",
    eyebrow: "usersEyebrow",
    title: "usersTitle",
    intro: "usersIntro",
    benefits: [
      {
        icon: Tags,
        title: "usersOneTagTitle",
        text: "usersOneTagText",
      },
      {
        icon: ShieldCheck,
        title: "usersApprovedTitle",
        text: "usersApprovedText",
      },
      {
        icon: Sparkles,
        title: "usersRoutingTitle",
        text: "usersRoutingText",
      },
      {
        icon: BadgeCheck,
        title: "usersFeesTitle",
        text: "usersFeesText",
      },
    ],
    features: [
      "usersFeatureIdentity",
      "usersFeatureSharing",
      "usersFeatureRoutes",
      "usersFeatureRouting",
    ],
  },
};

const trackOrder: TrackId[] = ["sending", "receiving", "users"];

export function MarketingTracks() {
  const { t } = useTypedTranslation("marketing");
  const [selectedTrack, setSelectedTrack] = useState<TrackId | null>(null);
  const visibleTracks = selectedTrack ? [selectedTrack] : trackOrder;

  return (
    <section className="border-b border-[#d9dfd1] bg-[#fbfcf8]" id="tracks">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#176b46]">
            {t("tracksEyebrow")}
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight">
            {t("tracksTitle")}
          </h2>
          <p className="mt-4 text-base leading-7 text-[#586250]">
            {t("tracksDescription")}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {trackOrder.map((trackId) => {
            const option = tracks[trackId];
            const active = selectedTrack === trackId;

            return (
              <button
                className={`inline-flex h-11 items-center gap-3 rounded-md border px-4 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 ${
                  active
                    ? "border-[#121612] bg-white text-[#121612] shadow-sm"
                    : "border-[#d9dfd1] bg-[#f6f7f2] hover:border-[#b9c7ad]"
                }`}
                key={trackId}
                onClick={() => setSelectedTrack(active ? null : trackId)}
                type="button"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: option.accent }}
                />
                <span>{t(option.audience)}</span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-sm border ${
                    active
                      ? "border-[#121612] bg-[#121612] text-white"
                      : "border-[#b9c7ad] bg-white text-transparent"
                  }`}
                >
                  <Check size={14} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-10 border-t border-[#d9dfd1] pt-10">
          {visibleTracks.map((trackId) => {
            const track = tracks[trackId];

            return (
              <section
                className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]"
                key={trackId}
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#586250]">
                    {t(track.eyebrow)}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight text-[#121612] sm:text-4xl">
                    {t(track.title)}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#586250]">
                    {t(track.intro)}
                  </p>
                  <ul className="mt-8 grid gap-3">
                    {track.features.map((feature) => (
                      <li className="flex gap-3 text-sm leading-6 text-[#3f493a]" key={feature}>
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: track.accent }}
                        />
                        {t(feature)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {track.benefits.map((benefit) => {
                    const Icon = benefit.icon;

                    return (
                      <div className="rounded-md border border-[#d9dfd1] bg-white p-5" key={benefit.title}>
                        <Icon style={{ color: track.accent }} size={22} aria-hidden="true" />
                        <h4 className="mt-4 text-lg font-semibold text-[#121612]">
                          {t(benefit.title)}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-[#586250]">{t(benefit.text)}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
