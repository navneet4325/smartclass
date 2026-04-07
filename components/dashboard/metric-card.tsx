import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const toneClasses = {
  primary: "from-primary/18 to-primary/5 text-primary",
  success: "from-success/18 to-success/5 text-success",
  warning: "from-warning/18 to-warning/5 text-warning",
  accent: "from-accent/18 to-accent/5 text-accent"
};

type MetricCardProps = {
  title: string;
  value: string;
  helper: string;
  delta: string;
  icon: LucideIcon;
  tone?: keyof typeof toneClasses;
};

export function MetricCard({
  title,
  value,
  helper,
  delta,
  icon: Icon,
  tone = "primary"
}: MetricCardProps) {
  return (
    <Card className="group overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
            <p className="font-display text-3xl font-semibold">{value}</p>
            <p className="text-sm text-muted-foreground">{helper}</p>
          </div>
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br transition-transform duration-200 group-hover:-translate-y-1",
              toneClasses[tone]
            )}
          >
            <Icon className="size-5" />
          </div>
        </div>
        <p className="mt-4 text-sm font-medium text-foreground">{delta}</p>
      </CardContent>
    </Card>
  );
}

