export type Complexity = "Low" | "Medium" | "High";
export type Evidence = "Official docs" | "Estimate" | "Needs validation";

export interface GuideStep {
  title: string;
  description: string;
  effort: string;
  evidence: Evidence;
  link?: string;
}
export interface OAuthGuide {
  id: string;
  name: string;
  website: string;
  developerPortal: string;
  docs: string;
  summary: string;
  icon: "google-drive" | "slack" | "github";
  complexity: Complexity;
  effort: string;
  approval: string;
  approvalTiming: string;
  confidence: string;
  prerequisites: string[];
  scopes: string[];
  steps: GuideStep[];
  blockers: { title: string; detail: string; resolution: string }[];
  agentCan: string[];
  humanMust: string[];
  sources: { title: string; url: string }[];
  caveat: string;
}

export const guides: OAuthGuide[] = [
  {
    id: "google-drive", name: "Google Drive", website: "https://drive.google.com",
    developerPortal: "https://console.cloud.google.com/", docs: "https://developers.google.com/identity/protocols/oauth2",
    summary: "Connect an AI agent to files, folders and documents in a Google Drive account.",
    icon: "google-drive", complexity: "High", effort: "1–3 engineering days (estimate)",
    approval: "OAuth consent screen configuration and verification may be required depending on audience, branding and scopes.",
    approvalTiming: "External review time is variable and cannot be reliably estimated here.",
    confidence: "Official documentation reviewed; effort is an estimate",
    prerequisites: ["Google account with access to Google Cloud Console", "A project with the Drive API enabled", "App homepage, privacy policy and authorized domains if publishing broadly"],
    scopes: ["Choose the narrowest Drive scopes that support the use case", "Sensitive or restricted scopes can trigger additional verification requirements"],
    steps: [
      { title: "Create or select a Google Cloud project", description: "Open Google Cloud Console and create a project for the integration.", effort: "15–30 min", evidence: "Official docs", link: "https://console.cloud.google.com/" },
      { title: "Enable the Google Drive API", description: "Enable Drive API for the project and confirm the intended API access.", effort: "10–20 min", evidence: "Official docs", link: "https://developers.google.com/drive/api/guides/api-specific-auth" },
      { title: "Configure OAuth consent screen", description: "Set app name, support email, audience, contact details and required branding information.", effort: "30–90 min", evidence: "Official docs", link: "https://developers.google.com/identity/protocols/oauth2" },
      { title: "Choose scopes and test users", description: "Select minimum required scopes. For an external app in testing mode, add test users as applicable.", effort: "30–60 min", evidence: "Official docs", link: "https://developers.google.com/drive/api/guides/api-specific-auth" },
      { title: "Create OAuth client credentials", description: "Create a client for the correct application type and register exact redirect URI(s). Keep the client secret server-side.", effort: "20–45 min", evidence: "Official docs", link: "https://developers.google.com/identity/protocols/oauth2" },
      { title: "Assess verification requirements", description: "Review publishing status, scope sensitivity, branding and verification requirements before external launch.", effort: "1–3 hours", evidence: "Needs validation", link: "https://developers.google.com/identity/protocols/oauth2/production-readiness" }
    ],
    blockers: [
      { title: "Sensitive or restricted scopes", detail: "Broad file access can require additional verification or security assessment.", resolution: "Reduce scopes where possible and review the current Google verification guidance before launch." },
      { title: "Redirect URI mismatch", detail: "The callback URL used by the app must match the registered URI.", resolution: "Register the exact environment-specific callback URI and verify protocol, hostname and path." },
      { title: "App remains in testing mode", detail: "Testing mode can limit who is able to authorize the app.", resolution: "Confirm audience settings and complete any applicable verification before public distribution." }
    ],
    agentCan: ["Find and summarize official docs", "Draft a setup checklist", "Explain scope and verification tradeoffs"],
    humanMust: ["Sign in to Cloud Console", "Create/configure the project and credentials", "Submit verification materials and respond to provider review"],
    sources: [
      { title: "Google OAuth 2.0 overview", url: "https://developers.google.com/identity/protocols/oauth2" },
      { title: "Google Drive API authorization scopes", url: "https://developers.google.com/drive/api/guides/api-specific-auth" },
      { title: "OAuth production readiness", url: "https://developers.google.com/identity/protocols/oauth2/production-readiness" }
    ],
    caveat: "Exact review requirements depend on app audience, scopes and current provider policy. Validate these details against Google's live console and documentation."
  },
  {
    id: "slack", name: "Slack", website: "https://slack.com",
    developerPortal: "https://api.slack.com/apps", docs: "https://api.slack.com/authentication/oauth-v2",
    summary: "Authorize a Slack app to access workspace data, send messages or support agent workflows.",
    icon: "slack", complexity: "Medium", effort: "4–12 engineering hours (estimate)",
    approval: "Workspace admin approval and distribution review may apply depending on scopes, workspace policies and whether you list in the Slack App Directory.",
    approvalTiming: "External review time is variable; App Directory review is separate from engineering setup.",
    confidence: "Official documentation reviewed; effort is an estimate",
    prerequisites: ["Slack account and a workspace for testing", "Defined use case and required permissions", "A reachable HTTPS redirect URL for deployed OAuth flow"],
    scopes: ["Select bot scopes and/or user scopes based on the product behavior", "Request only permissions needed for the integration"],
    steps: [
      { title: "Create a Slack app", description: "Create an app from the Slack API dashboard and select a development workspace.", effort: "10–20 min", evidence: "Official docs", link: "https://api.slack.com/apps" },
      { title: "Configure OAuth & Permissions", description: "Set redirect URLs and choose the minimum bot or user scopes required.", effort: "30–60 min", evidence: "Official docs", link: "https://api.slack.com/authentication/oauth-v2" },
      { title: "Implement the OAuth flow", description: "Use Slack's OAuth v2 flow, handle the callback and securely store tokens.", effort: "2–6 hours", evidence: "Estimate", link: "https://api.slack.com/authentication/oauth-v2" },
      { title: "Install and test in a workspace", description: "Install the app, validate requested scopes and test the integration behavior.", effort: "1–2 hours", evidence: "Estimate", link: "https://api.slack.com/scopes" },
      { title: "Prepare distribution", description: "If distributing broadly or listing publicly, review Slack's distribution and app directory requirements.", effort: "1–3 hours", evidence: "Needs validation", link: "https://api.slack.com/docs/distribution" }
    ],
    blockers: [
      { title: "Missing scopes", detail: "A feature may fail if the app hasn't requested the needed permission.", resolution: "Map each product action to a documented scope and re-authorize after scope changes." },
      { title: "Workspace policy or admin restrictions", detail: "Some workspaces restrict app installation or authorization.", resolution: "Test with an admin-enabled workspace and explain required permissions to the workspace admin." },
      { title: "Callback URL mismatch", detail: "Slack redirects must match the configured redirect URLs.", resolution: "Register exact callback URLs for local, staging and production environments." }
    ],
    agentCan: ["Map product actions to candidate scopes", "Summarize OAuth and distribution docs", "Prepare a testing checklist"],
    humanMust: ["Create the app in Slack dashboard", "Authorize/install it in a workspace", "Submit public listing or distribution review if desired"],
    sources: [
      { title: "Slack OAuth v2", url: "https://api.slack.com/authentication/oauth-v2" },
      { title: "Slack scopes", url: "https://api.slack.com/scopes" },
      { title: "Slack distribution", url: "https://api.slack.com/docs/distribution" }
    ],
    caveat: "Admin restrictions and public distribution requirements vary by workspace and launch model. Confirm them for the target app."
  },
  {
    id: "github", name: "GitHub", website: "https://github.com",
    developerPortal: "https://github.com/settings/developers", docs: "https://docs.github.com/en/apps/oauth-apps",
    summary: "Enable repository-aware agents and developer workflows with GitHub account authorization.",
    icon: "github", complexity: "Low", effort: "2–6 engineering hours (estimate)",
    approval: "OAuth App creation generally does not involve a central provider verification process, but organization policies and user consent can affect access.",
    approvalTiming: "No standard provider review wait is assumed; organization approval may be outside your control.",
    confidence: "Official documentation reviewed; effort is an estimate",
    prerequisites: ["GitHub account", "Application homepage and callback URL", "A clear list of required repository or user permissions"],
    scopes: ["Choose minimum scopes for the intended use case", "Consider GitHub Apps if finer-grained permissions, installation or webhook behavior is needed"],
    steps: [
      { title: "Open Developer settings", description: "Navigate to your GitHub account settings and open Developer settings.", effort: "5–10 min", evidence: "Official docs", link: "https://github.com/settings/developers" },
      { title: "Register an OAuth App", description: "Enter application name, homepage URL, description and authorization callback URL.", effort: "10–20 min", evidence: "Official docs", link: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app" },
      { title: "Configure authorization flow", description: "Implement the authorization redirect, callback handling and token exchange securely.", effort: "1–4 hours", evidence: "Estimate", link: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps" },
      { title: "Request and validate access", description: "Request appropriate scopes, test with a development account and confirm access boundaries.", effort: "30–90 min", evidence: "Official docs", link: "https://docs.github.com/en/apps/oauth-apps" },
      { title: "Check whether GitHub App is a better fit", description: "Compare OAuth Apps with GitHub Apps if you need repository-level permissions, installation flow or webhooks.", effort: "30–60 min", evidence: "Official docs", link: "https://docs.github.com/en/apps/creating-github-apps" }
    ],
    blockers: [
      { title: "Organization access restrictions", detail: "An organization may restrict third-party OAuth app access.", resolution: "Check organization policy and request approval from an owner if needed." },
      { title: "Overbroad scopes", detail: "Users may hesitate to authorize an app that asks for more access than it needs.", resolution: "Reduce requested scopes and explain the permissions in the product." },
      { title: "Wrong app type for the use case", detail: "OAuth Apps and GitHub Apps have different permission and installation models.", resolution: "Review GitHub's app-type guidance before committing to an implementation." }
    ],
    agentCan: ["Compare OAuth App and GitHub App approaches", "Draft callback and authorization steps", "Summarize scope implications"],
    humanMust: ["Register app and credentials", "Configure production callback URL", "Obtain organization approval when policy requires it"],
    sources: [
      { title: "GitHub OAuth Apps", url: "https://docs.github.com/en/apps/oauth-apps" },
      { title: "Create an OAuth App", url: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app" },
      { title: "Authorize OAuth Apps", url: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps" },
      { title: "GitHub Apps overview", url: "https://docs.github.com/en/apps/creating-github-apps" }
    ],
    caveat: "Effort depends on the integration features, token handling, and whether OAuth App or GitHub App is the right model."
  }
];

export function getGuide(id: string) {
  return guides.find((guide) => guide.id === id);
}
