import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: {
    label: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick?: () => void;
  };
};

export function PageHeader({
  eyebrow = "SmartClass AI",
  title,
  description,
  primaryAction,
  secondaryAction
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-border/70 bg-gradient-to-br from-card/90 via-card/75 to-card/60 p-5 shadow-[0_18px_45px_-26px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
          <Sparkles className="size-3.5" />
          {eyebrow}
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="flex flex-wrap items-center gap-3">
          {secondaryAction ? (
            <Button variant="outline" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          ) : null}
          {primaryAction ? <Button variant="gradient" onClick={primaryAction.onClick}>{primaryAction.label}</Button> : null}
        </div>
      )}
    </div>
  );
}

