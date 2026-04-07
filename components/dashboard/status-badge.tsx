import { Badge } from "@/components/ui/badge";

const statusMap: Record<string, "default" | "success" | "warning" | "destructive" | "secondary"> = {
  present: "success",
  active: "success",
  ready: "secondary",
  live: "default",
  "starts soon": "warning",
  ontime: "success",
  upcoming: "secondary",
  late: "warning",
  generating: "warning",
  absent: "destructive",
  flagged: "destructive",
  critical: "destructive",
  watchlist: "warning",
  idle: "secondary"
};

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const variant = statusMap[normalized] ?? "secondary";

  return <Badge variant={variant}>{status}</Badge>;
}

