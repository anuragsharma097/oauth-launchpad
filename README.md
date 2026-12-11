# OAuth Launchpad

OAuth Launchpad is a developer enablement concept for AI agent builders integrating third-party apps. It helps make OAuth setup more predictable by surfacing prerequisites, engineering effort, approval considerations, setup steps, likely blockers and source documentation.

## Problem

OAuth setup information is often spread across provider docs, dashboards and approval processes. Developers may not know the implementation effort, which permissions to request, whether verification is needed, or what can block launch.

## Current prototype

- Homepage and app guide cards
- Searchable guide library with complexity and approval filters
- Detailed curated guides for Google Drive, Slack and GitHub
- Setup checklist, prerequisites, scopes, blockers, agent/human responsibility split and official source links
- Generate Guide form that prepares a research request and clearly discloses that live research is not currently connected
- About page documenting product decisions and limitations
- Responsive Next.js application

## Product decisions

- Prioritize guide actionability over catalog breadth.
- Separate engineering effort from external provider review time.
- Avoid unsupported approval timelines.
- Label estimates and unknowns.
- Use a shared structure that can later power curated and AI-generated guides.
- Do not collect OAuth secrets or user tokens.

## Tech stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build check

```bash
npm run build
```

## Routes

- `/` — Product homepage
- `/guides` — Guide library, search and filters
- `/guides/google-drive` — Google Drive guide
- `/guides/slack` — Slack guide
- `/guides/github` — GitHub guide
- `/generate` — Research request preparation UI
- `/my-guides` — Saved guides empty state
- `/about` — Product approach and limitations

## Research agent status

The current Generate Guide experience is a prototype request-preparation flow. It does not yet perform live web research or call a language model. A future implementation should retrieve official provider docs, validate source URLs, extract OAuth configuration requirements, create a structured guide, and mark every claim as documented, estimated, observed or unknown.

## Limitations

- Curated content is a planning aid, not a provider approval guarantee.
- Scope and verification requirements vary by integration use case, audience and distribution.
- Effort estimates are indicative and need validation against the implementation.
- No real OAuth connection, credential creation, provider submission or approval monitoring is performed.

## Next steps

1. Add official-doc retrieval and source-grounded guide generation.
2. Validate generated guide claims against sources.
3. Add persistent saved guides and shareable generated guide URLs.
4. Expand the curated catalog after validating each provider's current docs.
5. Conduct usability testing with AI agent developers.

## Proposed success metrics

- Time from app search to first useful setup action
- Guide checklist completion
- Research guide generation success rate
- Percentage of generated claims supported by sources
- Developer confidence in effort and launch readiness

## Assignment note

This repository is a working prototype and explicitly documents what is implemented versus what remains a future enhancement. It does not claim live AI research or provider approvals where those capabilities are not present.
