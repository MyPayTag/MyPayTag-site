import type {
  TranslationKey,
  TranslationNamespace,
} from "@/lib/i18n/namespaces";
import { translationKeys, translationNamespaces } from "@/lib/i18n/namespaces";

export type NamespaceResource<N extends TranslationNamespace> = Record<
  TranslationKey<N>,
  string
>;

export type TranslationResources = {
  [N in TranslationNamespace]: NamespaceResource<N>;
};

const en = {
  common: {
    brandName: "MyPayTag",
    loading: "Loading",
    mockMode: "Development fixture",
    users: "{{count}} users",
    mainnet: "Mainnet",
    testnet: "Testnet",
    notAvailableYet: "Not available yet",
  },
  navigation: {
    tracks: "Tracks",
    blog: "Blog",
    enterPaytag: "Enter Paytag",
    apiDocs: "API Docs",
    playground: "Playground",
    reference: "Reference",
    history: "History",
    settings: "Settings",
    github: "GitHub",
    developer: "Developer",
    signedInAs: "Signed in as {{credential}}",
    loginUser: "Log in as user",
    loginDeveloper: "Log in as developer",
    loginUserDescription: "Access route choices and incoming history.",
    loginDeveloperDescription: "Manage API access, team invites, and app history.",
  },
  buttons: {
    back: "Back",
    cancel: "Cancel",
    chooseTrack: "Choose your track",
    connect: "Connect",
    continue: "Continue",
    copy: "Copy",
    disconnect: "Disconnect",
    readApiDocs: "Read API docs",
    retry: "Retry",
    rotate: "Rotate",
    save: "Save",
    signIn: "Sign in",
    signOut: "Sign out",
    submit: "Submit",
    openPassport: "Open Cubid Passport",
    openApiReference: "Open API reference",
    compareTracks: "Compare tracks",
  },
  auth: {
    checkingTitle: "Checking sign-in",
    checkingDescription: "Checking your Cubid session before showing this page.",
    missingConfigTitle: "Cubid sign-in is not configured",
    missingConfigDescription:
      "Protected MyPayTag surfaces require browser-safe Cubid OIDC configuration.",
    missingConfigDetail: "Missing browser-safe config: {{values}}",
    signInDetail: "Use the Cubid sign-in control to continue.",
    signedInWithCubid: "Signed in with Cubid",
    sessionMissingConfig: "Sign in with Cubid needs browser-safe config.",
    sessionChecking: "Checking Cubid session",
    sessionLaunchError:
      "Cubid sign-in could not start. Check the browser-safe Cubid OIDC configuration and try again.",
    callbackTitle: "Cubid callback",
    callbackMissingDescription:
      "Add the browser-safe OIDC values from `.env.example` before using the callback route.",
    callbackCompleteTitle: "Completing Cubid sign-in",
    callbackLoading: "Reading the Cubid callback...",
    callbackSuccess: "Cubid sign-in is complete.",
    callbackReturn: "Return to MyPayTag",
  },
  settings: {
    localeLabel: "Locale",
    localeEnglish: "English",
    localeSwedish: "Swedish",
    localePseudo: "Pseudo-locale",
    localeDetectedSweden: "Swedish selected for Sweden.",
    localeDefaultEnglish: "English is used globally by default.",
    receivePathsEyebrow: "Receive paths",
    receivePathsTitle: "Prioritize where payments land",
    receivePathsDescription:
      "Reorder active PayToDapps for each Paytag, asset, network, and PayingDapp context.",
    receivePathsSignInTitle: "Sign in to manage receive paths",
    receivePathsSignInDescription:
      "Receive-path priorities are available after Cubid sign-in.",
    savePriority: "Save priority",
    saveSuccess: "Receive-path priority saved.",
    loadingTitle: "Loading receive paths",
    loadingDescription: "Reading backend-backed receive path preferences.",
    savingTitle: "Saving receive paths",
    emptyTitle: "No registered receive paths",
    emptyDescription:
      "Register receive paths from a PayToDapp before setting priorities.",
    errorTitle: "Receive paths unavailable",
    payingDappLabel: "PayingDapp: {{name}}",
    anyPayingApp: "Any paying app",
    defaultRoute: "default",
    moveUp: "Move {{name}} up",
    moveDown: "Move {{name}} down",
    errorUnauthorized: "Sign in again before managing receive paths.",
    errorUnavailable: "Backend preferences API is not configured for this environment.",
    errorGeneric: "Receive-path preferences could not be loaded.",
  },
  history: {
    title: "Incoming transaction history",
    description:
      "Review questions, answers, exact quotes, selected quotes, payment intents, and receipts returned by MyPayTag.",
    signInTitle: "Sign in to view incoming history",
    signInDescription: "Incoming transaction history is available after Cubid sign-in.",
    groupByLabel: "History group by",
    typeLabel: "History type",
    groupPayingApp: "Paying app",
    groupPayToApp: "PayToDapp",
    groupToken: "Token",
    groupChain: "Chain",
    typeQuestions: "Questions",
    typeAnswers: "Answers",
    typeQuotes: "Quotes",
    typeIntents: "Intents",
    typeReceipts: "Receipts",
    typeAll: "All",
    loadingTitle: "Loading history",
    loadingDescription: "Reading backend-backed transaction history.",
    emptyTitle: "No history yet",
    emptyDescription:
      "MyPayTag has not recorded matching questions, answers, quotes, intents, or receipts for this account yet.",
    errorTitle: "History unavailable",
    errorUnauthorized: "Sign in again before viewing history.",
    errorUnavailable: "Backend history API is not configured for this environment.",
    errorGeneric: "Incoming transaction history could not be loaded.",
    kindQuestion: "Question",
    kindAnswer: "Answer",
    kindQuote: "Quote",
    kindSelectedQuote: "Selected quote",
    kindPaymentIntent: "Payment intent",
    kindReceipt: "Receipt",
    questionFallback: "Question asked",
    answerFor: "Answer for",
    selectedQuoteFor: "Selected quote for",
    receiptFallback: "Receipt summary",
    payingDapp: "PayingDapp",
    payToDapp: "PayToDapp",
    paytag: "Paytag",
    amount: "Amount",
    purpose: "Purpose",
    reference: "Reference",
    requestedPaths: "Requested paths",
    questionId: "Question ID",
    answerStatus: "Answer status",
    provider: "Provider",
    from: "From",
    to: "To",
    expiresAt: "Expires",
    fees: "Fees",
    noFees: "No fees",
    routeSteps: "Route steps",
    quoteId: "Quote ID",
    selectedAt: "Selected",
    payableInstruction: "Payable instruction",
    paymentIntentId: "Payment intent ID",
    selectedQuoteId: "Selected quote ID",
    transactionHash: "Transaction hash",
    pendingReceipt: "Pending receipt",
    chain: "Chain",
    explorer: "Explorer",
    notProvided: "Not provided",
  },
  onboarding: {
    heroEyebrow: "Pay users, not wallet addresses",
    heroTitle: "A Paytag layer for crypto apps.",
    heroDescription:
      "MyPayTag lets PayingDapps reach any user through a Paytag while PayToDapps stay in control of the provider intent they create.",
    networkEyebrow: "The network layer",
    networkTitle: "Three audiences. One MVP payment path.",
    paytagId: "Paytag ID",
    ecosystemStepPayingDapp: "PayingDapp submits a Paytag",
    ecosystemStepRoute: "MyPayTag selects a route",
    ecosystemStepPayToDapp: "PayToDapp creates the intent",
    ecosystemStepInstructions: "PayingDapp receives one-time instructions",
  },
  developer: {
    metadataTitle: "Register your app",
    metadataDescription:
      "Add app metadata before issuing a browser-visible API key.",
    appNameLabel: "Marketing name",
    appUrlLabel: "App URL",
    environmentLabel: "Environment",
    apiKeyTitle: "API key",
    apiKeyIssued: "API key issued",
    localeFixtureTitle: "Locale fixture",
    localeFixtureDescription:
      "Switch UI language locally to inspect translations and layout.",
    historyResolveTitle: "Resolve request",
    historyResolveDescription: "Base USDC route returned two receive options",
    historyIntentTitle: "Intent created",
    historyIntentDescription: "TreasuryDesk created a 125.00 USDT intent",
    historyRouteTitle: "Route selected",
    historyRouteDescription: "SmarTrust Wallet set as default for Base USDC",
    metadataNameError: "Enter the app marketing name developers and users will recognize.",
    metadataUrlError: "Enter a valid http or https app URL.",
    signInDescription: "Developer tools are available after Cubid sign-in.",
    signInTitle: "Sign in with Cubid",
    consoleEyebrow: "Developer console",
    consoleTitle: "API access for PayingDapps and PayToDapps",
    consoleDescription:
      "Developer account controls for app metadata, API provisioning, key rotation, team access, and recent app history.",
    provisionedApiTitle: "Provisioned API",
    provisionedApiDescription:
      "Register the app identity that will appear in developer and policy surfaces before a key is issued. Mainnet selection records intent; backend policy still controls activation.",
    provisionAccess: "Provision API access",
    registeredApp: "Registered app",
    oneTimeKey: "One-time key reveal",
    rotateKey: "Rotate key",
    copyKey: "Copy key",
    teamTitle: "Developer team",
    teamDescription: "Invite other developers to the same app account.",
    invite: "Invite",
    recentHistory: "Recent app history",
    activeForTestnet: "Active for testnet use",
    mainnetReviewPending: "Mainnet review pending",
    hiddenKey: "Hidden after initial issuance or rotation",
    developerEmail: "Developer email",
  },
  playground: {
    title: "API playground",
    description: "Try resolver payloads against mock or configured backend flows.",
    localMockLabel: "Local mock response",
    realBackendLabel: "Real backend response",
    quoteTitle: "NEAR 1Click quote",
    selectedQuoteTitle: "Selected quote",
    registerLabel: "Register the Paytag receive paths",
    registerEyebrow: "MyPayTag route registration",
    registerDescription:
      "A PayToDapp registers supported chain/token paths for the user. It must not submit wallet addresses, memos, account ids, or payment instructions.",
    registerNote1: "The server signs this request as the local SmarTrust Wallet demo app.",
    registerNote2: "Add an address-like field to see the backend reject unsafe route registration.",
    registerNote3:
      "Stamp elevation, opaque Paytag creation, raw-stamp exposure, and grant/revoke ceremonies belong in Cubid Passport hosted actions.",
    resolveLabel: "Resolve routes for a Paytag",
    resolveEyebrow: "MyPayTag resolve",
    resolveDescription:
      "A PayingDapp asks MyPayTag for a user-approved receive path. The current local resolver returns a normalized one-time provider intent or a safe public status.",
    resolveNote1:
      "Change the identifier to include no-route or overlap to see safe no-route or route-selection behavior.",
    resolveNote2: "The response must not expose unrelated PayToDapps or a wallet graph.",
    resolveNote3:
      "PayingDapps call MyPayTag resolve; they should not call Cubid directly for Paytag state.",
    hydrateLabel: "Hydrate a route-selection action",
    hydrateEyebrow: "Hosted action",
    hydrateDescription:
      "When multiple receive apps can handle a route, the site hydrates an opaque route-selection action without putting route details in the URL.",
    hydrateNote1: "This call is browser-safe and does not require a paying-app signature.",
    hydrateNote2: "Try mpt_act_expired, mpt_act_completed, or mpt_act_invalid to see safe action states.",
    completeLabel: "Select a default receive app",
    completeEyebrow: "Hosted action completion",
    completeDescription:
      "The user chooses a default PayToDapp for a chain/token channel. This is the current API shape closest to setting the pay-to route preference.",
    completeNote1: "This is not a NEAR call; it is the MyPayTag route preference action.",
    completeNote2:
      "If the selected payment requires a swap or bridge, the MVP execution quote step is shown below through NEAR 1Click.",
    nearQuoteLabel: "Request a NEAR 1Click MVP quote",
    nearQuoteEyebrow: "MVP execution adapter",
    nearQuoteDescription:
      "SmarTrust can request a NEAR 1Click quote after MyPayTag resolves the Paytag and selected route. This models the Phase 1 swap or bridge path without sending wallet routing details to Cubid.",
    nearQuoteNote1: "NEAR 1Click is the only MVP swap and bridge execution adapter.",
    nearQuoteNote2: "SmarTrust is modeled as both the initial PayingDapp and PayToDapp.",
    nearQuoteNote3:
      "Cubid receives identity and consent context only, not quote, bridge, swap, wallet, or payment details.",
    nearSelectionLabel: "Select NEAR quote for payable instructions",
    nearSelectionEyebrow: "MVP payable instruction",
    nearSelectionDescription:
      "After a NEAR 1Click quote is selected, MyPayTag can return payable instructions inside the corrected provider_json intent shape.",
    nearSelectionNote1:
      "The response is shaped as a MyPayTag provider_json instruction, not a Cubid wallet-routing response.",
    nearSelectionNote2:
      "Same-chain same-token transfers remain a PayingDapp decision: use MyPayTag or execute locally.",
    phaseTwoLabel: "Simulate Phase 2 quote fanout",
    phaseTwoEyebrow: "Phase 2 SDK simulation",
    phaseTwoDescription:
      "Broad solver fanout is Phase 2. This panel simulates a future execution-adapter helper across the broader adapter set after the MVP NEAR 1Click path.",
    phaseTwoNote1:
      "This local fixture requires MYPAYTAG_PLAYGROUND_PHASE2_DEMO_MODE=true and is not part of the MVP backend path.",
    phaseTwoNote2:
      "Phase 2 fanout happens after MyPayTag route selection and provider-intent creation; remove preferredSolverId only for future adapter exploration.",
    nearQuoteEndpoint: "NEAR 1Click quote request",
    nearSelectionEndpoint: "NEAR selected quote",
    phaseTwoEndpoint: "SDK quote simulation",
    receivingTab: "Pay-to apps",
    sendingTab: "Paying apps",
    invalidJson: "Enter valid JSON in the request body.",
    callFailed: "Unable to run the playground call.",
    heroTitle: "Try the local MyPayTag API with real signed demo calls.",
    heroDescription:
      "Edit seed-compatible payloads, send them through the server-side demo proxy, and inspect the request shape a production integration should build. Demo secrets stay server-only.",
    requestBody: "Request body",
    reset: "Reset",
    runCall: "Run call",
    requestResponse: "Request and response",
    modeLabel: "Playground mode",
    registerBoundary: "PayToDapps call /payto-routes with supported paths, never wallet addresses.",
    resolveBoundary:
      "PayingDapps call /resolve with a Paytag and receive a safe status or one-time provider intent.",
    executionBoundary:
      "NEAR 1Click is the MVP swap and bridge adapter; broad solver fanout is Phase 2 simulation.",
    responsePlaceholder:
      "Run the call to see the server-signed request preview and local Supabase response.",
  },
  hostedAction: {
    routeSelectionTitle: "Choose a receive route",
    routeSelectionDescription:
      "Select which PayToDapp should receive this payment route.",
    expiredTitle: "This action link has expired",
    invalidTitle: "This action link cannot be used",
    completedTitle: "Route selection complete",
    deniedTitle: "Route selection declined",
    selectDefaultRoute: "Select as default route",
    signInDescription: "Receive-route selection is available after Cubid sign-in.",
    signInTitle: "Sign in to choose receive routes",
    loadingTitle: "Loading route selection",
    unavailableTitle: "Route selection unavailable",
    restartFromApp: "Restart from the app that sent you here.",
    readyTitle: "Choose receive defaults",
    readyDescription:
      "Review each chain and token channel. Channels with one PayToDapp are ready; channels with multiple PayToDapps need a default.",
    unchangedTitle: "No default changed",
    unchangedDescription: "Your existing receive preferences were not changed.",
    savedTitle: "Default saved",
    savedDescription: "This receive channel can now use the selected PayToDapp by default.",
    linkExpiredTitle: "This link expired",
    linkInvalidTitle: "This link cannot be used",
    actionCompleteTitle: "This action is complete",
    actionCompleteDescription: "There is nothing else to do here.",
    restartRequiredTitle: "Restart required",
    restartRequiredDescription: "Open a fresh route-selection link.",
    mockNotice:
      "Local mock mode is on. This route-selection data is a development fixture, not hosted staging data.",
    channelsHidden: "Receive channels are hidden for this action state.",
    detailsUnavailable: "Receive channel details are unavailable for this action state.",
    saveDefault: "Save default",
    leaveUnchanged: "Leave unchanged",
    added: "Added",
    visibleScope: "Visible scope",
    scopeDescription: "Eligible only for this action's chain, token, Paytag, and signed-in user context.",
    chooseDefaultTitle: "Select the default PayToDapp",
    chooseDefaultDescription:
      "More than one PayToDapp can receive this channel. Choose the default MyPayTag should use.",
    singleAppDescription: "This channel has one active PayToDapp. No default selection is needed.",
    singleOption: "Single option",
    oneChannel: "{{count}} channel",
    channelCount: "{{count}} channels",
    oneAppOption: "{{count}} PayToDapp option",
    appOptionCount: "{{count}} PayToDapp options",
    optionCount: "{{count}} options",
  },
  pay: {
    enterPaytagTitle: "Enter a Paytag",
    enterPaytagDescription:
      "Connect a wallet, enter a destination Paytag, and compare direct or quoted payment options.",
    paytagLabel: "Destination Paytag",
    amountLabel: "Amount",
    tokenLabel: "Token",
    directOptionsTitle: "Direct payment options",
    quoteOptionsTitle: "Quote options",
    registeredWalletsEyebrow: "Registered PayTo wallets",
    registeredWalletsTitle: "Wallets with active mainnet receive registrations.",
    registeredWalletsDescription:
      "This directory shows public app metadata only. It does not expose users, wallet addresses, balances, route preferences, provider internals, or testnet-only registrations.",
    mainnetWalletDescription:
      "Mainnet PayTo wallet with active registered users.",
    emptyWalletDirectory:
      "No public mainnet PayTo wallet entries are available yet.",
  },
  marketing: {
    onePaytagTitle: "One Paytag",
    onePaytagText:
      "A MyPayTag-branded payment identity gives paying apps one user-approved handle to start from.",
    mvpRouteSelectionTitle: "MVP route selection",
    mvpRouteSelectionText:
      "MyPayTag selects an approved PayToDapp route for the current paytag, asset, network, and paying app.",
    cubidIdentityTitle: "Cubid stays identity-only",
    cubidIdentityText:
      "Cubid powers verified identity, consent, and aliases without receiving wallet, route, or payment details.",
    solverEyebrow: "Execution adapter",
    solverTitle: "NEAR 1Click first, broader solver fanout later.",
    phaseOneAdapter: "Phase 1 MVP adapter",
    phaseTwoAdapter: "Phase 2 adapter",
    sendingAudience: "For PayingDapp devs",
    sendingEyebrow: "Expand what your app can send",
    sendingTitle: "Send to any user by Paytag.",
    sendingIntro:
      "PayingDapps call MyPayTag with a user-approved Paytag, amount, and supported paths instead of collecting wallet details.",
    sendingResolverTitle: "MVP resolver path",
    sendingResolverText:
      "Resolve a Paytag through MyPayTag, then use the selected PayToDapp provider intent.",
    sendingBoundariesTitle: "Clear boundaries",
    sendingBoundariesText:
      "Cubid handles identity and consent; MyPayTag handles route preference and provider intent orchestration.",
    sendingOptimizationTitle: "Future optimization",
    sendingOptimizationText:
      "Solver fanout, bridging, and exchanging are execution-adapter extensions, not MVP requirements.",
    sendingFeesTitle: "Fee control",
    sendingFeesText:
      "You set your own fees. If you use our exchange service, MyPayTag takes a percentage of your fees.",
    sendingFeatureWallets: "Reach users without storing their wallets",
    sendingFeatureCompatibility: "Play nicely with every PayToDapp in the ecosystem",
    sendingFeatureControl: "Keep control over fees and user experience",
    sendingFeatureSupport: "Reduce support caused by wrong-chain and wrong-address sends",
    receivingAudience: "For PayToDapps and wallets",
    receivingEyebrow: "Turn users into distribution",
    receivingTitle: "Let your users market your wallet for you.",
    receivingIntro:
      "Users share one globally recognized Paytag, and your app creates provider intents only when MyPayTag selects your route.",
    receivingGrowthTitle: "Inbound growth",
    receivingGrowthText:
      "Every Paytag your users share can bring eligible payments back to your app-managed receive experience.",
    receivingTopUpTitle: "Less top-up friction",
    receivingTopUpText:
      "Reduce reliance on on-ramps by letting other apps send value directly to your users.",
    receivingAbstractionTitle: "Account abstraction",
    receivingAbstractionText:
      "Give users a simpler receive experience without asking every sender to understand your wallet stack.",
    receivingFeesTitle: "Zero inbound fees",
    receivingFeesText:
      "Pay nothing to set up and nothing for inbound transfers. Watch balances grow for your users.",
    receivingFeatureRegister: "Register supported routes from inside your wallet flow",
    receivingFeatureCompatibility: "Stay compatible with PayingDapps across the ecosystem",
    receivingFeatureControl: "Own the receive experience and route registration",
    receivingFeatureEngagement: "Keep users engaged without forcing manual address sharing",
    usersAudience: "For users",
    usersEyebrow: "A simpler way to get paid",
    usersTitle: "Connect your apps and wallets with one Paytag.",
    usersIntro:
      "Set up the tag from your favorite wallet, then tell other apps this is how you want to get paid.",
    usersOneTagTitle: "One tag",
    usersOneTagText: "Use a globally recognized Paytag instead of copying addresses across every app.",
    usersApprovedTitle: "Pre-approved receives",
    usersApprovedText:
      "Apps can send any token, but you only receive tokens and routes you have approved.",
    usersRoutingTitle: "No routing hassle",
    usersRoutingText:
      "MyPayTag handles approved route selection, with NEAR 1Click covering MVP swap and bridge execution for the first SmarTrust path.",
    usersFeesTitle: "Free to receive",
    usersFeesText: "You pay nothing to receive funds. Sender apps set their fees and pay the fees.",
    usersFeatureIdentity: "Create identity and consent in Cubid-owned flows",
    usersFeatureSharing: "Share the same tag across apps",
    usersFeatureRoutes: "Receive only through routes you approve",
    usersFeatureRouting: "Let optimized routing handle the messy parts",
    tracksEyebrow: "Choose a track",
    tracksTitle: "What role do you play?",
    tracksDescription:
      "MyPayTag connects three groups. All benefits are visible until you pick the role that matches your product.",
    nearAdapterBestFor:
      "Crypto-to-crypto swaps, cross-chain stablecoin delivery, and distribution-channel fees.",
    nearAdapterDescription:
      "NEAR 1Click is the MVP swap and bridge execution adapter for the first SmarTrust launch path. MyPayTag resolves the Paytag and route first; SmarTrust can then use NEAR 1Click when the selected payment requires swap or bridge execution.",
    lifiAdapterBestFor:
      "EVM and Solana routing, bridge/DEX aggregation, and wallet-controlled execution.",
    lifiAdapterDescription:
      "LI.FI is an aggregator/router with a practical developer surface for fetching quotes, executing cross-chain transfers, and tracking status. Its quote model can return an estimated result plus a transaction request that a wallet can sign, which fits payor-wallet UX well.",
    squidAdapterBestFor:
      "Broad chain coverage, cross-chain swaps, bridges, contract calls, and Cosmos/Axelar-style routes.",
    squidAdapterDescription:
      "Squid is useful when MyPayTag needs breadth across ecosystems. It covers swaps, bridges, and contract calls across many chains, and its Boost model points toward fast optimistic settlement for eligible routes.",
    zeroXAdapterBestFor:
      "Cross-chain payments, EVM/Solana routing, stablecoin settlement, fallback paths, and progress tracking.",
    zeroXAdapterDescription:
      "0x is especially relevant because cross-chain payments are part of its positioning. It can become a high-quality execution adapter for stablecoin payment flows where quote speed, fallback behavior, and execution tracking matter.",
    acrossAdapterBestFor: "Fast EVM/L2 stablecoin bridging with lower route complexity where supported.",
    acrossAdapterDescription:
      "Across is narrower than broad solver networks, but that can be a strength. For supported EVM and L2 stablecoin transfers, it offers a simpler bridge-focused path that can be easier to evaluate and present to PayingDapps.",
    layerZeroAdapterBestFor:
      "Cross-chain token transfers, OFT assets, LayerZero ecosystem routes, and Stargate-supported stablecoins.",
    layerZeroAdapterDescription:
      "LayerZero Value Transfer and Stargate matter where token transfer infrastructure is already strong. MyPayTag should treat them as execution adapters that need careful asset canonicalization, not as recipient-resolution systems.",
    identityElevateStamp: "Elevate a verified stamp into a Paytag",
    identityOpaquePaytag: "Create or select an opaque Cubid-backed Paytag",
    identityRawExposure: "Choose explicit raw-stamp Paytag exposure",
    identityConsent: "Grant or revoke MyPayTag paytag validation consent",
    resolveCardTitle: "MVP resolve API",
    resolveCardDescription:
      "PayingDapps ask MyPayTag to resolve a Paytag into a safe status or provider intent.",
    intentCardTitle: "Provider-built intents",
    intentCardDescription:
      "PayToDapps register receive capabilities, then build the provider intent only when selected.",
    identityCardTitle: "Cubid-owned identity",
    identityCardDescription:
      "Cubid owns verified stamps, consent, and aliases; MyPayTag owns route preference and intent orchestration.",
    executionCardTitle: "MVP NEAR execution",
    executionCardDescription:
      "SmarTrust swap and bridge paths use NEAR 1Click first; broad solver fanout remains Phase 2.",
    solverPhaseEyebrow: "Phase 1 execution adapter",
    solverMvpTitle: "NEAR 1Click is the MVP swap and bridge path for SmarTrust.",
    solverMvpDescription:
      "Phase 1 is paytag to MyPayTag route selection to SmarTrust as the first PayingDapp and PayToDapp. Same-chain same-token transfers can go through MyPayTag or be handled locally by the PayingDapp, while swap and bridge paths use NEAR 1Click as the MVP execution adapter. Broader fanout and generic adapters stay Phase 2.",
    integrationEyebrow: "Developer-led, user-safe",
    integrationTitle:
      "Built to reduce integration surface area while keeping identity, routing, and execution boundaries clear.",
    passportEyebrow: "Cubid-owned identity",
    passportTitle: "Paytag identity work starts in Cubid Passport.",
    passportDescription:
      "MyPayTag owns payment route preference and provider intent orchestration. Cubid Passport owns verified stamps, opaque aliases, raw-stamp exposure choices, and Paytag validation consent.",
    passportTaskDescription: "Cubid issues a short-lived hosted action link for this task.",
    buildTitle: "Ready to build on Paytags?",
    buildDescription:
      "Start with the track that matches your app, then wire the SDK contracts into your product flow.",
  },
} satisfies TranslationResources;

const sv = {
  common: {
    brandName: "MyPayTag",
    loading: "Laddar",
    mockMode: "Utvecklingsfixtur",
    users: "{{count}} användare",
    mainnet: "Mainnet",
    testnet: "Testnet",
    notAvailableYet: "Inte tillgängligt än",
  },
  navigation: {
    tracks: "Spår",
    blog: "Blogg",
    enterPaytag: "Ange Paytag",
    apiDocs: "API-dokumentation",
    playground: "Testyta",
    reference: "Referens",
    history: "Historik",
    settings: "Inställningar",
    github: "GitHub",
    developer: "Utvecklare",
    signedInAs: "Inloggad som {{credential}}",
    loginUser: "Logga in som användare",
    loginDeveloper: "Logga in som utvecklare",
    loginUserDescription: "Öppna ruttval och inkommande historik.",
    loginDeveloperDescription:
      "Hantera API-åtkomst, teaminbjudningar och apphistorik.",
  },
  buttons: {
    back: "Tillbaka",
    cancel: "Avbryt",
    chooseTrack: "Välj spår",
    connect: "Anslut",
    continue: "Fortsätt",
    copy: "Kopiera",
    disconnect: "Koppla från",
    readApiDocs: "Läs API-dokumentation",
    retry: "Försök igen",
    rotate: "Rotera",
    save: "Spara",
    signIn: "Logga in",
    signOut: "Logga ut",
    submit: "Skicka",
    openPassport: "Öppna Cubid Passport",
    openApiReference: "Öppna API-referensen",
    compareTracks: "Jämför spår",
  },
  auth: {
    checkingTitle: "Kontrollerar inloggning",
    checkingDescription: "Kontrollerar din Cubid-session innan sidan visas.",
    missingConfigTitle: "Cubid-inloggning är inte konfigurerad",
    missingConfigDescription:
      "Skyddade MyPayTag-ytor kräver webbläsarsäker Cubid OIDC-konfiguration.",
    missingConfigDetail: "Saknar webbläsarsäker konfiguration: {{values}}",
    signInDetail: "Använd Cubid-inloggningen för att fortsätta.",
    signedInWithCubid: "Inloggad med Cubid",
    sessionMissingConfig:
      "Inloggning med Cubid behöver webbläsarsäker konfiguration.",
    sessionChecking: "Kontrollerar Cubid-session",
    sessionLaunchError:
      "Cubid-inloggningen kunde inte starta. Kontrollera den webbläsarsäkra Cubid OIDC-konfigurationen och försök igen.",
    callbackTitle: "Cubid-callback",
    callbackMissingDescription:
      "Lägg till webbläsarsäkra OIDC-värden från `.env.example` innan callback-rutten används.",
    callbackCompleteTitle: "Slutför Cubid-inloggning",
    callbackLoading: "Läser Cubid-callback...",
    callbackSuccess: "Cubid-inloggningen är klar.",
    callbackReturn: "Tillbaka till MyPayTag",
  },
  settings: {
    localeLabel: "Språk",
    localeEnglish: "Engelska",
    localeSwedish: "Svenska",
    localePseudo: "Pseudospråk",
    localeDetectedSweden: "Svenska valdes för Sverige.",
    localeDefaultEnglish: "Engelska används globalt som standard.",
    receivePathsEyebrow: "Mottagningsvägar",
    receivePathsTitle: "Prioritera var betalningar landar",
    receivePathsDescription:
      "Ändra ordning på aktiva PayToDapps för varje Paytag, tillgång, nätverk och PayingDapp-kontext.",
    receivePathsSignInTitle: "Logga in för att hantera mottagningsvägar",
    receivePathsSignInDescription:
      "Prioritering av mottagningsvägar är tillgänglig efter Cubid-inloggning.",
    savePriority: "Spara prioritet",
    saveSuccess: "Prioriteten för mottagningsvägar sparades.",
    loadingTitle: "Laddar mottagningsvägar",
    loadingDescription: "Läser backendbaserade inställningar för mottagningsvägar.",
    savingTitle: "Sparar mottagningsvägar",
    emptyTitle: "Inga registrerade mottagningsvägar",
    emptyDescription:
      "Registrera mottagningsvägar från en PayToDapp innan prioriteringar anges.",
    errorTitle: "Mottagningsvägar är inte tillgängliga",
    payingDappLabel: "PayingDapp: {{name}}",
    anyPayingApp: "Alla betalappar",
    defaultRoute: "standard",
    moveUp: "Flytta {{name}} upp",
    moveDown: "Flytta {{name}} ned",
    errorUnauthorized: "Logga in igen innan du hanterar mottagningsvägar.",
    errorUnavailable:
      "Backend-API:t för inställningar är inte konfigurerat för den här miljön.",
    errorGeneric: "Inställningar för mottagningsvägar kunde inte laddas.",
  },
  history: {
    title: "Inkommande transaktionshistorik",
    description:
      "Granska frågor, svar, exakta offerter, valda offerter, betalningsintenter och kvitton som MyPayTag har returnerat.",
    signInTitle: "Logga in för att se inkommande historik",
    signInDescription:
      "Inkommande transaktionshistorik är tillgänglig efter Cubid-inloggning.",
    groupByLabel: "Gruppera historik efter",
    typeLabel: "Historiktyp",
    groupPayingApp: "Betalapp",
    groupPayToApp: "PayToDapp",
    groupToken: "Token",
    groupChain: "Kedja",
    typeQuestions: "Frågor",
    typeAnswers: "Svar",
    typeQuotes: "Offerter",
    typeIntents: "Intenter",
    typeReceipts: "Kvitton",
    typeAll: "Alla",
    loadingTitle: "Laddar historik",
    loadingDescription: "Läser backendbaserad transaktionshistorik.",
    emptyTitle: "Ingen historik än",
    emptyDescription:
      "MyPayTag har inte registrerat matchande frågor, svar, offerter, intenter eller kvitton för det här kontot än.",
    errorTitle: "Historik är inte tillgänglig",
    errorUnauthorized: "Logga in igen innan du visar historik.",
    errorUnavailable:
      "Backend-API:t för historik är inte konfigurerat för den här miljön.",
    errorGeneric: "Inkommande transaktionshistorik kunde inte laddas.",
    kindQuestion: "Fråga",
    kindAnswer: "Svar",
    kindQuote: "Offert",
    kindSelectedQuote: "Vald offert",
    kindPaymentIntent: "Betalningsintent",
    kindReceipt: "Kvitto",
    questionFallback: "Fråga skickad",
    answerFor: "Svar för",
    selectedQuoteFor: "Vald offert för",
    receiptFallback: "Kvittosammanfattning",
    payingDapp: "PayingDapp",
    payToDapp: "PayToDapp",
    paytag: "Paytag",
    amount: "Belopp",
    purpose: "Syfte",
    reference: "Referens",
    requestedPaths: "Efterfrågade vägar",
    questionId: "Fråge-ID",
    answerStatus: "Svarstatus",
    provider: "Provider",
    from: "Från",
    to: "Till",
    expiresAt: "Går ut",
    fees: "Avgifter",
    noFees: "Inga avgifter",
    routeSteps: "Ruttsteg",
    quoteId: "Offert-ID",
    selectedAt: "Vald",
    payableInstruction: "Betalningsinstruktion",
    paymentIntentId: "Betalningsintent-ID",
    selectedQuoteId: "Vald offert-ID",
    transactionHash: "Transaktionshash",
    pendingReceipt: "Väntar på kvitto",
    chain: "Kedja",
    explorer: "Explorer",
    notProvided: "Inte angivet",
  },
  onboarding: {
    heroEyebrow: "Betala användare, inte plånboksadresser",
    heroTitle: "Ett Paytag-lager för kryptoappar.",
    heroDescription:
      "MyPayTag låter PayingDapps nå en användare via en Paytag medan PayToDapps behåller kontrollen över den provider-intent de skapar.",
    networkEyebrow: "Nätverkslagret",
    networkTitle: "Tre målgrupper. En MVP-betalningsväg.",
    paytagId: "Paytag-ID",
    ecosystemStepPayingDapp: "PayingDapp skickar en Paytag",
    ecosystemStepRoute: "MyPayTag väljer en rutt",
    ecosystemStepPayToDapp: "PayToDapp skapar intenten",
    ecosystemStepInstructions: "PayingDapp får engångsinstruktioner",
  },
  developer: {
    metadataTitle: "Registrera din app",
    metadataDescription:
      "Lägg till appmetadata innan en API-nyckel som syns i webbläsaren skapas.",
    appNameLabel: "Marknadsnamn",
    appUrlLabel: "App-URL",
    environmentLabel: "Miljö",
    apiKeyTitle: "API-nyckel",
    apiKeyIssued: "API-nyckel skapad",
    localeFixtureTitle: "Språkfixtur",
    localeFixtureDescription:
      "Byt språk lokalt för att granska översättningar och layout.",
    historyResolveTitle: "Uppslagsbegäran",
    historyResolveDescription: "Rutten för USDC på Base gav två mottagningsalternativ",
    historyIntentTitle: "Betalningsavsikt skapad",
    historyIntentDescription: "TreasuryDesk skapade en betalningsavsikt på 125,00 USDT",
    historyRouteTitle: "Rutt vald",
    historyRouteDescription: "SmarTrust Wallet valdes som standard för USDC på Base",
    metadataNameError: "Ange namnet som utvecklare och användare känner igen appen under.",
    metadataUrlError: "Ange en giltig appadress med http eller https.",
    signInDescription: "Utvecklarverktygen är tillgängliga när du har loggat in med Cubid.",
    signInTitle: "Logga in med Cubid",
    consoleEyebrow: "Utvecklarkonsol",
    consoleTitle: "API-åtkomst för PayingDapps och PayToDapps",
    consoleDescription:
      "Hantera appuppgifter, API-åtkomst, nyckelrotation, teamåtkomst och senaste apphändelser.",
    provisionedApiTitle: "Konfigurerat API",
    provisionedApiDescription:
      "Registrera appens identitet innan en nyckel utfärdas. Identiteten visas för utvecklare och används i policyer. Val av mainnet registrerar din avsikt. Serverns policy styr fortfarande aktiveringen.",
    provisionAccess: "Skapa API-åtkomst",
    registeredApp: "Registrerad app",
    oneTimeKey: "Nyckel visas en gång",
    rotateKey: "Rotera nyckel",
    copyKey: "Kopiera nyckel",
    teamTitle: "Utvecklarteam",
    teamDescription: "Bjud in andra utvecklare till samma appkonto.",
    invite: "Bjud in",
    recentHistory: "Senaste apphändelser",
    activeForTestnet: "Aktiv för användning på testnet",
    mainnetReviewPending: "Granskning för mainnet pågår",
    hiddenKey: "Döljs efter att nyckeln skapats eller roterats",
    developerEmail: "Utvecklarens e-postadress",
  },
  playground: {
    title: "API-testyta",
    description:
      "Prova resolver-payloads mot mockade eller konfigurerade backendflöden.",
    localMockLabel: "Lokalt mockat svar",
    realBackendLabel: "Riktigt backendsvar",
    quoteTitle: "NEAR 1Click-offert",
    selectedQuoteTitle: "Vald offert",
    registerLabel: "Registrera mottagningsvägar för din Paytag",
    registerEyebrow: "Registrering av rutter i MyPayTag",
    registerDescription:
      "En PayToDapp registrerar de kedjor och token som användaren kan ta emot. Den får inte skicka plånboksadresser, memon, konto-ID:n eller betalningsinstruktioner.",
    registerNote1: "Servern signerar den här begäran som den lokala demoappen SmarTrust Wallet.",
    registerNote2:
      "Lägg till ett adressliknande fält för att se hur servern avvisar en osäker ruttregistrering.",
    registerNote3:
      "Uppgradering av stämplar, skapande av ogenomskinliga Paytags, visning av ursprungliga stämplar samt beviljande och återkallande hör till åtgärder i Cubid Passport.",
    resolveLabel: "Slå upp rutter för en Paytag",
    resolveEyebrow: "Paytag-uppslagning i MyPayTag",
    resolveDescription:
      "En PayingDapp frågar MyPayTag efter en mottagningsväg som användaren har godkänt. Den lokala tjänsten returnerar en normaliserad betalningsinstruktion för engångsbruk eller en säker offentlig status.",
    resolveNote1:
      "Lägg till no-route eller overlap i identifieraren för att se hur tjänsten hanterar saknade rutter eller ruttval.",
    resolveNote2: "Svaret får inte visa andra PayToDapps eller kopplingar mellan plånböcker.",
    resolveNote3:
      "PayingDapps anropar MyPayTag för uppslagning av Paytag. De ska inte fråga Cubid direkt om Paytag-status.",
    hydrateLabel: "Läs in en åtgärd för ruttval",
    hydrateEyebrow: "Extern åtgärd",
    hydrateDescription:
      "När flera appar kan ta emot betalningar längs en rutt läser webbplatsen in en ogenomskinlig åtgärd för ruttval utan att lägga ruttuppgifterna i webbadressen.",
    hydrateNote1: "Anropet kan göras säkert från webbläsaren utan signatur från den betalande appen.",
    hydrateNote2:
      "Prova mpt_act_expired, mpt_act_completed eller mpt_act_invalid för att se säkra åtgärdsstatusar.",
    completeLabel: "Välj standardapp för mottagning",
    completeEyebrow: "Slutför extern åtgärd",
    completeDescription:
      "Användaren väljer standardapp för en viss kedja och token. Det här API-anropet motsvarar närmast ett val av föredragen mottagningsrutt.",
    completeNote1: "Det här är MyPayTags åtgärd för ruttpreferens och gör inget NEAR-anrop.",
    completeNote2:
      "Om betalningen kräver växling eller bryggning visas offertsteget för första versionen nedan via NEAR 1Click.",
    nearQuoteLabel: "Begär en NEAR 1Click-offert för första versionen",
    nearQuoteEyebrow: "Exekveringsadapter i första versionen",
    nearQuoteDescription:
      "SmarTrust kan begära en NEAR 1Click-offert när MyPayTag har slagit upp Paytag och valt rutt. Det visar hur växling eller bryggning fungerar i fas 1 utan att skicka ruttuppgifter om plånböcker till Cubid.",
    nearQuoteNote1:
      "NEAR 1Click är den enda exekveringsadaptern för växling och bryggning i första versionen.",
    nearQuoteNote2: "SmarTrust används som både första PayingDapp och första PayToDapp.",
    nearQuoteNote3:
      "Cubid får bara uppgifter om identitet och samtycke. Det omfattar inga detaljer om offerter, bryggning, växling, plånböcker eller betalningar.",
    nearSelectionLabel: "Välj NEAR-offert för betalningsinstruktioner",
    nearSelectionEyebrow: "Betalningsinstruktion i första versionen",
    nearSelectionDescription:
      "När en NEAR 1Click-offert har valts kan MyPayTag returnera betalningsinstruktioner i det korrigerade formatet provider_json.",
    nearSelectionNote1:
      "Svaret har formatet provider_json från MyPayTag och innehåller inga uppgifter från Cubid om plånboksrutter.",
    nearSelectionNote2:
      "PayingDapp väljer om överföringar av samma token på samma kedja ska hanteras lokalt eller via MyPayTag.",
    phaseTwoLabel: "Simulera offertförfrågningar i fas 2",
    phaseTwoEyebrow: "SDK-simulering för fas 2",
    phaseTwoDescription:
      "Förfrågningar till flera solvers hör till fas 2. Här simuleras ett framtida verktyg för fler exekveringsadaptrar efter den första versionens NEAR 1Click-flöde.",
    phaseTwoNote1:
      "Den lokala fixturen kräver MYPAYTAG_PLAYGROUND_PHASE2_DEMO_MODE=true och ingår inte i serverflödet för första versionen.",
    phaseTwoNote2:
      "Förfrågningar i fas 2 sker efter MyPayTags ruttval och skapandet av en betalningsinstruktion. Ta bara bort preferredSolverId för att utforska framtida adaptrar.",
    nearQuoteEndpoint: "Offertbegäran till NEAR 1Click",
    nearSelectionEndpoint: "Vald NEAR-offert",
    phaseTwoEndpoint: "Offertsimulering via SDK",
    receivingTab: "Mottagarappar",
    sendingTab: "Betalande appar",
    invalidJson: "Ange giltig JSON i begäran.",
    callFailed: "Det gick inte att köra anropet på API-testytan.",
    heroTitle: "Prova det lokala MyPayTag-API:t med signerade demoanrop.",
    heroDescription:
      "Redigera anrop som passar testdatan, skicka dem via demoproxyn på servern och granska formatet som en produktionsintegration ska använda. Demohemligheterna stannar på servern.",
    requestBody: "Begärans innehåll",
    reset: "Återställ",
    runCall: "Kör anrop",
    requestResponse: "Begäran och svar",
    modeLabel: "Läge för API-testytan",
    registerBoundary:
      "PayToDapps anropar /payto-routes med stödda vägar utan att skicka plånboksadresser.",
    resolveBoundary:
      "PayingDapps skickar en Paytag till /resolve och får en säker status eller en betalningsinstruktion för engångsbruk.",
    executionBoundary:
      "NEAR 1Click är adaptern för växling och bryggning i första versionen. Förfrågningar till flera solvers simuleras i fas 2.",
    responsePlaceholder:
      "Kör anropet för att se en förhandsvisning av den serversignerade begäran och svaret från lokala Supabase.",
  },
  hostedAction: {
    routeSelectionTitle: "Välj mottagningsrutt",
    routeSelectionDescription:
      "Välj vilken PayToDapp som ska ta emot den här betalningsrutten.",
    expiredTitle: "Den här åtgärdslänken har löpt ut",
    invalidTitle: "Den här åtgärdslänken kan inte användas",
    completedTitle: "Ruttvalet är klart",
    deniedTitle: "Ruttvalet avböjdes",
    selectDefaultRoute: "Välj som standardrutt",
    signInDescription: "Du kan välja mottagningsrutter när du har loggat in med Cubid.",
    signInTitle: "Logga in för att välja mottagningsrutter",
    loadingTitle: "Läser in ruttval",
    unavailableTitle: "Ruttvalet är inte tillgängligt",
    restartFromApp: "Börja om i appen som skickade dig hit.",
    readyTitle: "Välj standardrutter för mottagning",
    readyDescription:
      "Granska varje kombination av kedja och token. Om det finns en enda PayToDapp är rutten klar. Om det finns flera behöver du välja en standardapp.",
    unchangedTitle: "Ingen standardrutt ändrades",
    unchangedDescription: "Dina mottagningspreferenser är oförändrade.",
    savedTitle: "Standardrutten har sparats",
    savedDescription: "Den här mottagningsvägen kan nu använda vald PayToDapp som standard.",
    linkExpiredTitle: "Länken har löpt ut",
    linkInvalidTitle: "Länken kan inte användas",
    actionCompleteTitle: "Åtgärden är slutförd",
    actionCompleteDescription: "Du behöver inte göra något mer här.",
    restartRequiredTitle: "Du behöver börja om",
    restartRequiredDescription: "Öppna en ny länk för ruttval.",
    mockNotice:
      "Lokalt testläge är aktiverat. Ruttvalet använder lokala testdata i stället för data från stagingmiljön.",
    channelsHidden: "Mottagningsvägar visas inte i det här åtgärdsläget.",
    detailsUnavailable: "Detaljer om mottagningsvägar är inte tillgängliga i det här åtgärdsläget.",
    saveDefault: "Spara standardrutt",
    leaveUnchanged: "Behåll befintlig rutt",
    added: "Tillagd",
    visibleScope: "Vad som visas",
    scopeDescription: "Gäller bara den här åtgärdens kedja, token, Paytag och inloggade användare.",
    chooseDefaultTitle: "Välj PayToDapp som standard",
    chooseDefaultDescription:
      "Flera PayToDapps kan ta emot på den här vägen. Välj vilken app MyPayTag ska använda som standard.",
    singleAppDescription:
      "Den här vägen har en aktiv PayToDapp. Du behöver inte välja någon standardapp.",
    singleOption: "Ett alternativ",
    oneChannel: "{{count}} mottagningsväg",
    channelCount: "{{count}} mottagningsvägar",
    oneAppOption: "{{count}} PayToDapp-alternativ",
    appOptionCount: "{{count}} PayToDapp-alternativ",
    optionCount: "{{count}} alternativ",
  },
  pay: {
    enterPaytagTitle: "Ange en Paytag",
    enterPaytagDescription:
      "Anslut en plånbok, ange en mottagande Paytag och jämför direkta eller offererade betalningsalternativ.",
    paytagLabel: "Mottagande Paytag",
    amountLabel: "Belopp",
    tokenLabel: "Token",
    directOptionsTitle: "Direkta betalningsalternativ",
    quoteOptionsTitle: "Offertalternativ",
    registeredWalletsEyebrow: "Registrerade PayTo-plånböcker",
    registeredWalletsTitle:
      "Plånböcker med aktiva mottagningsregistreringar på mainnet.",
    registeredWalletsDescription:
      "Den här katalogen visar bara offentlig appmetadata. Den exponerar inte användare, plånboksadresser, saldon, ruttpreferenser, provider-internals eller testnet-only-registreringar.",
    mainnetWalletDescription:
      "Mainnet PayTo-plånbok med aktiva registrerade användare.",
    emptyWalletDirectory:
      "Det finns inga offentliga mainnet-poster för PayTo-plånböcker än.",
  },
  marketing: {
    onePaytagTitle: "En Paytag",
    onePaytagText:
      "En MyPayTag-märkt betalningsidentitet ger betalande appar ett användargodkänt handtag att börja från.",
    mvpRouteSelectionTitle: "MVP-ruttval",
    mvpRouteSelectionText:
      "MyPayTag väljer en godkänd PayToDapp-rutt för aktuell paytag, tillgång, nätverk och betalande app.",
    cubidIdentityTitle: "Cubid är bara identitet",
    cubidIdentityText:
      "Cubid hanterar verifierad identitet, samtycke och alias utan att ta emot plånboks-, rutt- eller betalningsdetaljer.",
    solverEyebrow: "Exekveringsadapter",
    solverTitle: "NEAR 1Click först, bredare solver-fanout senare.",
    phaseOneAdapter: "Fas 1 MVP-adapter",
    phaseTwoAdapter: "Fas 2-adapter",
    sendingAudience: "För PayingDapp-utvecklare",
    sendingEyebrow: "Utöka vad din app kan skicka",
    sendingTitle: "Skicka till valfri användare via Paytag.",
    sendingIntro:
      "PayingDapps anropar MyPayTag med en Paytag som användaren har godkänt, ett belopp och stödda betalningsvägar i stället för att samla in plånboksuppgifter.",
    sendingResolverTitle: "Uppslagning i den första versionen",
    sendingResolverText:
      "Slå upp en Paytag via MyPayTag och använd sedan betalningsinstruktionen från den valda PayToDapp.",
    sendingBoundariesTitle: "Tydliga ansvarsområden",
    sendingBoundariesText:
      "Cubid hanterar identitet och samtycke. MyPayTag hanterar ruttpreferenser och samordnar leverantörernas betalningsinstruktioner.",
    sendingOptimizationTitle: "Framtida optimering",
    sendingOptimizationText:
      "Förfrågningar till flera solvers, bryggning och växling är tillägg till exekveringsadaptrarna utanför den första versionens krav.",
    sendingFeesTitle: "Kontroll över avgifter",
    sendingFeesText:
      "Du sätter dina egna avgifter. Om du använder vår växlingstjänst tar MyPayTag en andel av avgifterna.",
    sendingFeatureWallets: "Nå användare utan att lagra deras plånboksuppgifter",
    sendingFeatureCompatibility: "Samverka med alla PayToDapps i ekosystemet",
    sendingFeatureControl: "Behåll kontrollen över avgifterna och användarupplevelsen",
    sendingFeatureSupport: "Minska supportärenden som beror på överföringar till fel kedja eller adress",
    receivingAudience: "För PayToDapps och plånböcker",
    receivingEyebrow: "Nå fler genom dina användare",
    receivingTitle: "Låt dina användare sprida din plånbok.",
    receivingIntro:
      "Användarna delar en Paytag som känns igen globalt. Din app skapar betalningsinstruktioner först när MyPayTag väljer din rutt.",
    receivingGrowthTitle: "Fler inkommande betalningar",
    receivingGrowthText:
      "Varje Paytag som dina användare delar kan leda kvalificerade betalningar till din apps mottagningsflöde.",
    receivingTopUpTitle: "Enklare påfyllning",
    receivingTopUpText:
      "Minska beroendet av tjänster för köp av krypto genom att låta andra appar skicka värde direkt till dina användare.",
    receivingAbstractionTitle: "Kontoabstraktion",
    receivingAbstractionText:
      "Gör det enklare att ta emot betalningar utan att varje avsändare behöver förstå tekniken bakom din plånbok.",
    receivingFeesTitle: "Inga avgifter för mottagning",
    receivingFeesText:
      "Betala inget för att komma igång eller för inkommande överföringar. Se dina användares saldon växa.",
    receivingFeatureRegister: "Registrera stödda rutter direkt i plånboksflödet",
    receivingFeatureCompatibility: "Behåll kompatibiliteten med PayingDapps i hela ekosystemet",
    receivingFeatureControl: "Styr mottagningsflödet och registreringen av rutter",
    receivingFeatureEngagement: "Behåll användarnas engagemang utan att kräva manuell adressdelning",
    usersAudience: "För användare",
    usersEyebrow: "Ett enklare sätt att få betalt",
    usersTitle: "Anslut dina appar och plånböcker med en enda Paytag.",
    usersIntro:
      "Skapa din Paytag från din favoritplånbok och tala sedan om för andra appar hur du vill få betalt.",
    usersOneTagTitle: "En enda Paytag",
    usersOneTagText:
      "Använd en Paytag som känns igen globalt i stället för att kopiera adresser mellan appar.",
    usersApprovedTitle: "Godkända betalningsvägar",
    usersApprovedText:
      "Appar kan skicka valfria token. Du tar bara emot de token och via de rutter som du har godkänt.",
    usersRoutingTitle: "Smidigare ruttval",
    usersRoutingText:
      "MyPayTag väljer bland godkända rutter. I den första versionen hanterar NEAR 1Click växling och bryggning för den första SmarTrust-rutten.",
    usersFeesTitle: "Gratis att ta emot",
    usersFeesText:
      "Du betalar inget för att ta emot pengar. Avsändarapparna sätter och betalar avgifterna.",
    usersFeatureIdentity: "Skapa identitet och ge samtycke i Cubids flöden",
    usersFeatureSharing: "Dela samma Paytag i flera appar",
    usersFeatureRoutes: "Ta bara emot via rutter som du godkänner",
    usersFeatureRouting: "Låt det optimerade ruttvalet sköta detaljerna",
    tracksEyebrow: "Välj ett spår",
    tracksTitle: "Vilken roll har du?",
    tracksDescription:
      "MyPayTag kopplar samman tre grupper. Alla fördelar visas tills du väljer rollen som passar din produkt.",
    nearAdapterBestFor:
      "Crypto-till-krypto-växling, leverans av stablecoins mellan kedjor och avgifter för distributionskanaler.",
    nearAdapterDescription:
      "NEAR 1Click är exekveringsadaptern för växling och bryggning i den första versionen av SmarTrust-flödet. MyPayTag slår först upp Paytag och rutt. SmarTrust kan sedan använda NEAR 1Click när betalningen kräver växling eller bryggning.",
    lifiAdapterBestFor:
      "Ruttval på EVM och Solana, aggregering av bryggor och DEX:ar samt exekvering från plånboken.",
    lifiAdapterDescription:
      "LI.FI är en aggregator och router med verktyg för att hämta offerter, genomföra överföringar mellan kedjor och följa status. En offert kan innehålla ett uppskattat resultat och en transaktion att signera i plånboken, vilket passar betalarens plånboksflöde.",
    squidAdapterBestFor:
      "Brett kedjestöd, växling mellan kedjor, bryggor, kontraktsanrop och rutter via Cosmos och Axelar.",
    squidAdapterDescription:
      "Squid passar när MyPayTag behöver stöd för många ekosystem. Tjänsten stöder växling, bryggning och kontraktsanrop på många kedjor. Boost kan ge snabb optimistisk avveckling för vissa rutter.",
    zeroXAdapterBestFor:
      "Betalningar mellan kedjor, ruttval på EVM och Solana, avveckling med stablecoins, reservrutter och statusuppföljning.",
    zeroXAdapterDescription:
      "0x är särskilt relevant eftersom tjänsten fokuserar på betalningar mellan kedjor. Den kan bli en exekveringsadapter för betalningar med stablecoins där snabba offerter, reservrutter och statusuppföljning är viktiga.",
    acrossAdapterBestFor:
      "Snabb bryggning av stablecoins på EVM och L2 med enklare rutter där stöd finns.",
    acrossAdapterDescription:
      "Across har ett smalare fokus än breda solver-nätverk. För överföringar av stablecoins på EVM och L2 som stöds ger det en enklare bryggrutt att utvärdera och presentera för PayingDapps.",
    layerZeroAdapterBestFor:
      "Tokenöverföringar mellan kedjor, OFT-tillgångar, rutter i LayerZero-ekosystemet och stablecoins som Stargate stöder.",
    layerZeroAdapterDescription:
      "LayerZero Value Transfer och Stargate är relevanta där infrastrukturen för tokenöverföringar redan är väl etablerad. MyPayTag bör använda dem som exekveringsadaptrar med noggrann standardisering av tillgångar. Mottagaruppslagning hör till ett annat lager.",
    identityElevateStamp: "Gör en verifierad stämpel till en Paytag",
    identityOpaquePaytag: "Skapa eller välj en ogenomskinlig Paytag som stöds av Cubid",
    identityRawExposure: "Välj uttryckligen att visa den ursprungliga stämpeln som Paytag",
    identityConsent: "Ge eller återkalla samtycke till att MyPayTag validerar din Paytag",
    resolveCardTitle: "API för Paytag-uppslagning",
    resolveCardDescription:
      "PayingDapps ber MyPayTag slå upp en Paytag och får en säker status eller betalningsinstruktion från leverantören.",
    intentCardTitle: "Betalningsinstruktioner från leverantören",
    intentCardDescription:
      "PayToDapps registrerar vad de kan ta emot och skapar en betalningsinstruktion först när de har valts.",
    identityCardTitle: "Identitet hos Cubid",
    identityCardDescription:
      "Cubid ansvarar för verifierade stämplar, samtycke och alias. MyPayTag hanterar ruttpreferenser och samordnar betalningsinstruktioner.",
    executionCardTitle: "Exekvering med NEAR i första versionen",
    executionCardDescription:
      "SmarTrust använder först NEAR 1Click för växling och bryggning. Förfrågningar till flera solvers hör till fas 2.",
    solverPhaseEyebrow: "Exekveringsadapter i fas 1",
    solverMvpTitle: "NEAR 1Click hanterar växling och bryggning för SmarTrust i första versionen.",
    solverMvpDescription:
      "I fas 1 går flödet från Paytag via MyPayTags ruttval till SmarTrust som första PayingDapp och PayToDapp. Överföringar av samma token på samma kedja kan gå via MyPayTag eller hanteras lokalt av PayingDapp. Växling och bryggning går via NEAR 1Click i första versionen. Förfrågningar till flera solvers och generella adaptrar hör till fas 2.",
    integrationEyebrow: "För utvecklare, med användarens säkerhet i fokus",
    integrationTitle:
      "Utformat för enklare integration med tydliga gränser mellan identitet, ruttval och exekvering.",
    passportEyebrow: "Identitet hos Cubid",
    passportTitle: "Din Paytag-identitet börjar i Cubid Passport.",
    passportDescription:
      "MyPayTag hanterar betalningsrutter och samordnar leverantörernas betalningsinstruktioner. Cubid Passport hanterar verifierade stämplar, ogenomskinliga alias, val för visning av ursprungliga stämplar och samtycke till Paytag-validering.",
    passportTaskDescription: "Cubid skapar en tillfällig åtgärdslänk för den här uppgiften.",
    buildTitle: "Redo att bygga med Paytags?",
    buildDescription:
      "Börja med spåret som passar din app och integrera sedan SDK-kontrakten i ditt produktflöde.",
  },
} satisfies TranslationResources;

const pseudoCharacters: Record<string, string> = {
  A: "Ȧ",
  a: "ȧ",
  E: "Ḗ",
  e: "ḗ",
  I: "Ī",
  i: "ī",
  O: "Ǿ",
  o: "ǿ",
  U: "Ū",
  u: "ū",
};

function pseudoLocalize(value: string) {
  const parts = value.split(/({{\s*[\w.]+\s*}})/g);
  const accent = (part: string) =>
    part.replace(/[AEIOUaeiou]/g, (character) => pseudoCharacters[character]);

  const localized = parts.map((part, index) => index % 2 ? part : accent(part)).join("");
  const padding = parts.filter((_, index) => index % 2 === 0).map(accent).join("");
  return `[!! ${localized} ${padding} !!]`;
}

function createPseudoResources(source: TranslationResources): TranslationResources {
  const nextResources = {} as TranslationResources;

  for (const namespace of translationNamespaces) {
    const namespaceResources = {} as NamespaceResource<typeof namespace>;
    const sourceNamespace = source[namespace] as NamespaceResource<typeof namespace>;
    const keys = translationKeys[namespace] as readonly TranslationKey<
      typeof namespace
    >[];

    for (const key of keys) {
      namespaceResources[key] = pseudoLocalize(sourceNamespace[key]);
    }

    nextResources[namespace] = namespaceResources;
  }

  return nextResources;
}

const enXA = createPseudoResources(en);

export const resources = {
  en,
  sv,
  "en-XA": enXA,
} as const satisfies Record<string, TranslationResources>;
