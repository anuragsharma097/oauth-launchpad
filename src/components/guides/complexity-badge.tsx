import type { ComplexityLevel } from "@/data/sample-guides";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ComplexityBadgeProps {
  complexity: ComplexityLevel;
  className?: string;
}

const complexityStyles: Record<ComplexityLevel, string> = {
  Low: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  High: "border-rose-200 bg-rose-50 text-rose-700",
};

export function ComplexityBadge({ complexity, className }: ComplexityBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-md px-2 py-0.5 text-xs font-medium",
        complexityStyles[complexity],
        className
      )}
    >
      {complexity} Complexity
    </Badge>
  );
}
