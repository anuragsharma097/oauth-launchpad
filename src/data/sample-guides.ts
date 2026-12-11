export type ComplexityLevel = "Low" | "Medium" | "High";
export type GuideIconKey = "google-drive" | "slack" | "github";
export interface OAuthGuideSummary {
  id: string; name: string; icon: GuideIconKey; description: string;
  complexity: ComplexityLevel; estimatedEffort: string; approvalNote: string;
}
export const popularGuides: OAuthGuideSummary[] = [
  { id: "google-drive", name: "Google Drive", icon: "google-drive", description: "File access, folder listing, and document sync for AI agents and workspace tools.", complexity: "High", estimatedEffort: "1–3 engineering days", approvalNote: "Verification may apply depending on audience, branding and scopes." },
  { id: "slack", name: "Slack", icon: "slack", description: "Channel messaging, workspace events, and bot installation across teams.", complexity: "Medium", estimatedEffort: "4–12 engineering hours", approvalNote: "Admin approval or distribution review may apply." },
  { id: "github", name: "GitHub", icon: "github", description: "Repository access, pull request automation, and user identity for developer workflows.", complexity: "Low", estimatedEffort: "2–6 engineering hours", approvalNote: "Organization policy may restrict third-party OAuth app access." },
];
