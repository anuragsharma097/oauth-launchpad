
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">
          ABOUT THE PRODUCT
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          OAuth Launchpad
        </h1>
        <p className="mt-3 text-muted-foreground">
          A developer enablement tool that helps developers and AI agent
          builders understand, plan and navigate third-party OAuth app setup.
        </p>
      </header>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">The problem</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Developers integrating third-party apps into AI agents face
          scattered documentation, unfamiliar provider dashboards,
          uncertain approval dependencies and hidden blockers. They need
          to understand where to start, what to do next, how much
          engineering effort to expect, and which steps depend on external
          review or approval.
        </p>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Product approach</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Provide structured OAuth setup guides for different apps.</li>
          <li>Separate engineering work from external approval and review.</li>
          <li>Highlight prerequisites, scopes, setup steps and common blockers.</li>
          <li>Distinguish what an AI agent can help research from what a human must configure or submit.</li>
          <li>Provide AI-assisted guide generation for apps beyond the curated library.</li>
          <li>Allow users to save guides locally and export them as PDFs.</li>
          <li>Identify official documentation and clearly communicate uncertainties.</li>
        </ul>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">AI usage and transparency</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The Generate Guide feature uses Google Gemini to create a
          structured OAuth setup guide based on the application and
          integration context provided by the user. AI-generated guidance
          is not independently verified and may contain inaccurate,
          incomplete or outdated requirements, scopes, documentation
          links or approval information. Users should confirm all
          provider-specific details against official documentation
          before implementation.
        </p>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Current prototype limitations</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>The curated library currently includes three sample guides.</li>
          <li>AI-generated guides are not independently verified against live provider documentation.</li>
          <li>Effort estimates and approval timelines are indicative and depend on the app, scopes and distribution plan.</li>
          <li>Saved guides are stored locally in the user's browser rather than in a cloud account.</li>
          <li>The prototype does not register OAuth apps, manage provider credentials or submit apps for approval.</li>
        </ul>
      </section>

      <section className="rounded-xl border bg-card p-6">
  <h2 className="text-xl font-semibold">Project & Author</h2>
  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
    OAuth Launchpad is a product prototype designed and developed by
    Anurag Sharma as part of a product management assignment.
  </p>
  <p className="mt-2 text-sm text-muted-foreground">
    Product Strategy · UX · AI-assisted Development
  </p>
</section>
    </div>
  );
}
