import { cn } from "@/lib/utils";

type HeatmapItem = {
  day: string;
  label: string;
  value: number;
};

function getIntensityClass(value: number) {
  if (value >= 90) return "bg-primary";
  if (value >= 75) return "bg-cyan-400";
  if (value >= 55) return "bg-accent/80";
  if (value >= 30) return "bg-warning/80";
  return "bg-muted";
}

export function CalendarHeatmap({ data }: { data: HeatmapItem[] }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-2 sm:gap-3">
        {data.map((item) => (
          <div key={item.day} className="space-y-1">
            <div
              title={`${item.label}: ${item.value}%`}
              className={cn(
                "aspect-square rounded-xl border border-border/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-transform hover:-translate-y-0.5",
                getIntensityClass(item.value)
              )}
            />
            <p className="truncate text-center text-[10px] text-muted-foreground">{item.label.split(" ")[1]}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Light activity</span>
        <div className="flex items-center gap-1">
          {[18, 40, 70, 95].map((value) => (
            <div key={value} className={cn("size-3 rounded-md", getIntensityClass(value))} />
          ))}
        </div>
        <span>Strong consistency</span>
      </div>
    </div>
  );
}

