import type { TranslationKey } from "@/lib/i18n/namespaces";

export type PlaygroundOperation =
  | "registerRoutes"
  | "resolvePayment"
  | "hydrateRouteSelection"
  | "completeRouteSelection"
  | "nearOneClickQuote"
  | "nearOneClickSelectedQuote"
  | "simulateQuotes";

type PlaygroundKey = TranslationKey<"playground">;

export interface PlaygroundExample {
  operation: PlaygroundOperation;
  labelKey: PlaygroundKey;
  eyebrowKey: PlaygroundKey;
  descriptionKey: PlaygroundKey;
  method: "GET" | "POST";
  endpoint: string | { labelKey: PlaygroundKey };
  appId?: "chaincrew" | "smartrust-wallet";
  body: unknown;
  noteKeys: PlaygroundKey[];
}

export const receivingExamples: PlaygroundExample[] = [
  {
    operation: "registerRoutes",
    labelKey: "registerLabel",
    eyebrowKey: "registerEyebrow",
    descriptionKey: "registerDescription",
    method: "POST",
    endpoint: "/payto-routes",
    appId: "smartrust-wallet",
    body: {
      recipient: {
        identifierType: "paytag",
        identifier: "abd123@cubid.mypaytag",
      },
      payToDappId: "smartrust-wallet",
      supportedRoutes: [
        {
          chain: "base",
          network: "mainnet",
          asset: "USDC",
        },
        {
          chain: "base",
          network: "mainnet",
          asset: "EURC",
        },
        {
          chain: "solana",
          network: "mainnet-beta",
          asset: "USDC",
        },
      ],
      authorizationToken: "mpt_auth_fixture_primary",
    },
    noteKeys: ["registerNote1", "registerNote2", "registerNote3"],
  },
];

export const sendingExamples: PlaygroundExample[] = [
  {
    operation: "resolvePayment",
    labelKey: "resolveLabel",
    eyebrowKey: "resolveEyebrow",
    descriptionKey: "resolveDescription",
    method: "POST",
    endpoint: "/resolve",
    appId: "chaincrew",
    body: {
      recipient: {
        identifierType: "paytag",
        identifier: "abd123@cubid.mypaytag",
      },
      supportedPaths: [
        {
          chain: "base",
          network: "mainnet",
          asset: "USDC",
        },
      ],
      amount: {
        value: "25.00",
        currency: "USDC",
      },
      purpose: "payout",
      intentMode: "one_time",
      payingDappReference: "chaincrew:payout_playground_001",
    },
    noteKeys: ["resolveNote1", "resolveNote2", "resolveNote3"],
  },
  {
    operation: "hydrateRouteSelection",
    labelKey: "hydrateLabel",
    eyebrowKey: "hydrateEyebrow",
    descriptionKey: "hydrateDescription",
    method: "GET",
    endpoint: "/hosted-actions?actionId=mpt_act_route_demo",
    body: {
      actionId: "mpt_act_route_demo",
    },
    noteKeys: ["hydrateNote1", "hydrateNote2"],
  },
  {
    operation: "completeRouteSelection",
    labelKey: "completeLabel",
    eyebrowKey: "completeEyebrow",
    descriptionKey: "completeDescription",
    method: "POST",
    endpoint: "/route-selection",
    body: {
      actionId: "mpt_act_route_demo",
      kind: "route_selection",
      decision: "select_route",
      selectedRouteId: "smartrust",
    },
    noteKeys: ["completeNote1", "completeNote2"],
  },
  {
    operation: "nearOneClickQuote",
    labelKey: "nearQuoteLabel",
    eyebrowKey: "nearQuoteEyebrow",
    descriptionKey: "nearQuoteDescription",
    method: "POST",
    endpoint: { labelKey: "nearQuoteEndpoint" },
    appId: "smartrust-wallet",
    body: {
      paytag: "abd123@cubid.mypaytag",
      payingDappId: "smartrust-wallet",
      payToDappId: "smartrust-wallet",
      resolverReference: "mpt_req_smartrust_001",
      sourceAsset: "near:mainnet/wrap.near",
      destinationAsset: "eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      amount: {
        value: "25.00",
        currency: "USDC",
      },
      preferredSolverId: "near_intents_1click",
    },
    noteKeys: ["nearQuoteNote1", "nearQuoteNote2", "nearQuoteNote3"],
  },
  {
    operation: "nearOneClickSelectedQuote",
    labelKey: "nearSelectionLabel",
    eyebrowKey: "nearSelectionEyebrow",
    descriptionKey: "nearSelectionDescription",
    method: "POST",
    endpoint: { labelKey: "nearSelectionEndpoint" },
    appId: "smartrust-wallet",
    body: {
      quoteId: "near_1click_quote_mvp_001",
      resolverReference: "mpt_req_smartrust_001",
      payToDappId: "smartrust-wallet",
      payingDappReference: "smartrust:send_001",
    },
    noteKeys: ["nearSelectionNote1", "nearSelectionNote2"],
  },
  {
    operation: "simulateQuotes",
    labelKey: "phaseTwoLabel",
    eyebrowKey: "phaseTwoEyebrow",
    descriptionKey: "phaseTwoDescription",
    method: "POST",
    endpoint: { labelKey: "phaseTwoEndpoint" },
    body: {
      amount: {
        value: "25.00",
        currency: "USDC",
      },
      sourceAsset: "eip155:1/erc20:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      destinationAsset: "eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      recipient: "eip155:8453:0x0000000000000000000000000000000000000001",
      reference: "chaincrew:payout_playground_001",
      preferredSolverId: "near_intents_1click",
    },
    noteKeys: ["phaseTwoNote1", "phaseTwoNote2"],
  },
];

export function prettyJson(value: unknown): string {
  return JSON.stringify(value, null, 2);
}
