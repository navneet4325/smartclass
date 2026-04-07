import { BrainCircuit, Sparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function AIInsightCard({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 via-card/95 to-accent/10">
      <CardContent className="relative p-6">
        <div className="absolute right-5 top-5 rounded-2xl bg-primary/12 p-3 text-primary">
          <BrainCircuit className="size-5" />
        </div>
        <div className="space-y-3 pr-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="size-3.5" />
            AI Insight
          </div>
          <h3 className="font-display text-xl font-semibold">{title}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

