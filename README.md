# OAuth Launchpad

**Make OAuth setup predictable.**

OAuth Launchpad is a developer-focused tool that helps developers and AI agent builders understand the effort involved in integrating third-party applications through OAuth.

Instead of piecing together provider documentation, setup requirements, approval processes, and common blockers, developers can explore structured OAuth guides or generate a starting guide for an application they want to integrate.

## Live Demo

- **Live Application:** https://oauth-launchpad-five.vercel.app
- **GitHub Repository:** https://github.com/anuragsharma097/oauth-launchpad

## Problem

Integrating a third-party application through OAuth can involve more than writing authentication code.

Developers may need to:

- Locate the provider's developer portal and OAuth documentation.
- Create and configure an OAuth application.
- Understand required scopes, redirect URIs, and prerequisites.
- Determine whether provider verification or app review is required.
- Estimate engineering effort and external approval wait time.
- Identify common blockers and understand which actions require human involvement.

This information is often spread across multiple documentation pages and setup flows, making planning difficult—especially for developers building AI agents or integrating unfamiliar applications.

## Solution

OAuth Launchpad brings OAuth integration planning into a structured guide experience.

Users can explore example provider guides or generate a guide for an application using AI. Each guide organizes the setup process into actionable sections, helping developers understand what to prepare, what to implement, what may require approval, and where uncertainty remains.

The goal is to make OAuth integration more predictable before implementation begins.

## Features

### Curated Example Guides
Explore structured example guides for:

- Google Drive
- Slack
- GitHub

These guides demonstrate the information and workflow a developer should expect when planning an OAuth integration.

### AI-Powered Guide Generation
Enter an application name, website, and use case to generate a structured OAuth setup guide using Google's Gemini API.

Generated guides can include:

- OAuth type and overview
- Prerequisites
- Setup steps
- Required scopes
- Callback requirements
- Verification requirements
- Engineering effort estimates
- External approval wait estimates
- Common blockers
- Actions an AI agent can perform
- Actions requiring human involvement
- Uncertainties and documentation references

### Save Guides
Save generated guides to a personal library for later reference.

Saved guides are stored in the browser's local storage.

### PDF Export
Download generated and saved OAuth guides as PDF documents for sharing or offline reference.

### Structured Planning
Guides separate technical implementation work from provider-side verification and approval considerations, helping users plan integration work more effectively.

## Tech Stack

- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Google Gemini API using the `@google/genai` SDK
- jsPDF for client-side PDF generation
- Browser local storage for saved guides
- Vercel for deployment

## Getting Started

### Prerequisites

- Node.js and npm
- A Google Gemini API key

### Installation

Clone the repository:

```bash
git clone https://github.com/anuragsharma097/oauth-launchpad.git
cd oauth-launchpad
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and add:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your actual API key.

**Never commit `.env.local` or expose your API key in public source code.**

### Run Locally

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

### Production Build

To verify the application builds successfully:

```bash
npm run build
```

## AI Transparency and Reliability

OAuth Launchpad is a planning and guidance tool, not an official OAuth certification or provider approval service.

- Curated example guides are included to demonstrate structured OAuth integration planning.
- AI-generated guides are starting points and have not been independently verified.
- Generated scopes, documentation links, setup instructions, and approval requirements may be incomplete or inaccurate.
- Engineering effort and external approval timelines are estimates, not guarantees.
- Provider requirements can change over time.
- Users should confirm implementation details and approval requirements against the official provider documentation before proceeding.

The tool aims to make uncertainty visible rather than imply that every integration follows a guaranteed process.

## Current Limitations

- AI-generated guidance is not independently verified against live provider documentation.
- Saved guides use browser local storage and are not synced across devices or browsers.
- Saved guides are not associated with a user account or cloud database.
- The application does not submit OAuth applications for provider approval.
- It does not guarantee provider verification, app review completion, or approval timelines.
- OAuth implementation and production credential management remain the developer's responsibility.

## Future Opportunities

- Expand the curated OAuth guide library.
- Add provider documentation verification and source freshness tracking.
- Introduce guide confidence and evidence indicators.
- Support sharing saved guides through persistent links.
- Add user accounts and cross-device guide synchronization.
- Improve blocker recovery guidance and provider approval tracking.

## Disclaimer

OAuth Launchpad is an independent developer tool. It is not affiliated with or endorsed by Google, Slack, GitHub, or other OAuth providers.

Always validate provider-specific requirements using official documentation before implementation.

---

Built as a developer experience project focused on making OAuth integration planning clearer, more actionable, and more predictable.