export interface NavItem { label: string; href: string; }
export const siteConfig = {
  name: "OAuth Launchpad",
  tagline: "Make OAuth setup predictable.",
  description: "OAuth Launchpad helps developers understand OAuth setup requirements, engineering effort, approval timelines, and blockers before integrating third-party apps.",
  navItems: [
    { label: "Guides", href: "/guides" },
    { label: "Generate Guide", href: "/generate" },
    { label: "My Guides", href: "/my-guides" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
} as const;
