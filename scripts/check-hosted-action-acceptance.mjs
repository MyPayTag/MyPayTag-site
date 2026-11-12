import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const client = readFileSync(join(root, "src/components/hosted-action/route-selection-client.tsx"), "utf8");
const loader = readFileSync(join(root, "src/components/hosted-action/protected-route-selection-page.tsx"), "utf8");
const mockActions = readFileSync(join(root, "src/lib/mock-actions.ts"), "utf8");
const hostedActions = readFileSync(join(root, "src/lib/hosted-actions.ts"), "utf8");
const resources = readFileSync(join(root, "src/lib/i18n/resources.ts"), "utf8");

const requiredStates = [
  "ready",
  "denied",
  "selected_route",
  "expired",
  "invalid",
  "completed",
  "restart_required",
];

const requiredMockActions = [
  "mpt_act_route_demo",
  "mpt_act_expired",
  "mpt_act_invalid",
  "mpt_act_completed",
  "mpt_act_denied",
];

const requiredCopy = [
  ["readyTitle", "Choose receive defaults"],
  ["unchangedTitle", "No default changed"],
  ["savedTitle", "Default saved"],
  ["linkExpiredTitle", "This link expired"],
  ["linkInvalidTitle", "This link cannot be used"],
  ["actionCompleteTitle", "This action is complete"],
  ["restartRequiredTitle", "Restart required"],
  ["mockNotice", "Local mock mode is on"],
  ["channelsHidden", "Receive channels are hidden for this action state."],
];

const findings = [];

for (const state of requiredStates) {
  if (!client.includes(`${state}:`)) {
    findings.push(`Route selection copy is missing state: ${state}`);
  }
}

for (const actionId of requiredMockActions) {
  if (!mockActions.includes(`"${actionId}"`)) {
    findings.push(`Mock action fixture is missing ${actionId}`);
  }
}

for (const [key, copy] of requiredCopy) {
  if (!client.includes(`"${key}"`) || !resources.includes(copy)) {
    findings.push(`Route selection UI copy is missing "${copy}"`);
  }
}

for (const decision of ["select_route", "leave_unchanged"]) {
  if (!client.includes(decision) || !hostedActions.includes(decision)) {
    findings.push(`Hosted action decision is not wired end-to-end: ${decision}`);
  }
}

if (!client.includes("selectedRouteId") || !hostedActions.includes("selectedRouteId")) {
  findings.push("Selected route submission is not wired through the client and backend helper.");
}

if (!loader.includes("<SignedInOnly") || !loader.includes('title={t("signInTitle")}')) {
  findings.push("Route-selection loader does not require signed-in user context.");
}

if (!hostedActions.includes('maskedIdentifier: "Hidden"') || !hostedActions.includes("paths: []")) {
  findings.push("Non-ready hosted-action states are not sanitized before rendering.");
}

if (!hostedActions.includes("MYPAYTAG_HOSTED_ACTION_MOCK_MODE")) {
  findings.push("Hosted action mock fallback is not gated by an explicit local mock-mode environment variable.");
}

if (!hostedActions.includes("canUseMockHostedActions") || !hostedActions.includes("restartRequiredAction")) {
  findings.push("Hosted action backend failures must fail closed outside explicit local mock mode.");
}

if (/CUBID_API_KEY|SUPABASE_SERVICE|PROVIDER_CALLBACK|DATABASE_URL/.test(`${client}\n${loader}\n${mockActions}\n${hostedActions}`)) {
  findings.push("Hosted action code references server-only secret names.");
}

if (findings.length > 0) {
  console.error("Hosted action acceptance check failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log("hosted_action_acceptance_ok");
