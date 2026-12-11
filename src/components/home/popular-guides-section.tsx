import { GuideCard } from "@/components/guides/guide-card";
import { popularGuides } from "@/data/sample-guides";

export function PopularGuidesSection() {
  return (
    <section
      id="popular-guides"
      aria-labelledby="popular-guides-heading"
      className="space-y-6"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h2
            id="popular-guides-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Popular OAuth Guides
          </h2>
          <p className="text-sm text-muted-foreground">
            Preview typical complexity, engineering effort, and approval considerations for common integrations.
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          Sample previews · Unverified
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {popularGuides.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
    </section>
  );
}
