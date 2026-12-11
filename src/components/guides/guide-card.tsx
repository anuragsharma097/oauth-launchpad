import Link from "next/link";
import { ArrowRight, Clock, GitBranch, HardDrive, Hash, ShieldAlert } from "lucide-react";
import type { OAuthGuideSummary } from "@/data/sample-guides";
import { ComplexityBadge } from "@/components/guides/complexity-badge";
import { Button } from "@/components/ui/button";

interface GuideCardProps { guide: OAuthGuideSummary; }
const iconMap = { "google-drive": HardDrive, slack: Hash, github: GitBranch };

export function GuideCard({ guide }: GuideCardProps) {
  const Icon = iconMap[guide.icon];
  return (
    <article className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-zinc-300 hover:shadow-sm">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
              <Icon className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold tracking-tight">{guide.name}</h3>
          </div>
          <ComplexityBadge complexity={guide.complexity} />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{guide.description}</p>
        <div className="space-y-2.5 rounded-lg border border-border/80 bg-muted/50 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground"><Clock className="h-3.5 w-3.5" />Estimated effort</span>
            <span className="font-mono font-medium text-foreground">{guide.estimatedEffort}</span>
          </div>
          <div className="border-t border-border/70 pt-2.5">
            <div className="flex items-start gap-1.5 text-muted-foreground"><ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" /><span className="leading-relaxed">{guide.approvalNote}</span></div>
          </div>
        </div>
      </div>
      <div className="mt-5 pt-1">
        <Link href={`/guides/${guide.id}`} className="inline-flex h-9 w-full items-center justify-between rounded-md border border-border bg-background px-4 text-sm font-medium hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700">
          <span>View Guide</span><ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
