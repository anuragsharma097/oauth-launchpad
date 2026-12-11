import { CheckSquare, ClipboardList, Search } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find an app",
    description:
      "Search for the third-party service you need to integrate, from workspace tools to developer platforms.",
    icon: Search,
  },
  {
    number: "02",
    title: "Understand requirements",
    description:
      "Review scope sensitivity, estimated engineering effort, and potential app review blockers before writing code.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Follow a guided setup",
    description:
      "Work through a clear, structured setup plan tailored to your integration timeline and OAuth flow.",
    icon: CheckSquare,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="space-y-6 rounded-2xl border border-border bg-muted/50 p-6 sm:p-8"
    >
      <div className="space-y-1">
        <h2
          id="how-it-works-heading"
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          How OAuth Launchpad works
        </h2>
        <p className="text-sm text-muted-foreground">
          A predictable three-step workflow from initial scoping to integration readiness.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {step.number}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
