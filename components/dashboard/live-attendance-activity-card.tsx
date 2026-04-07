"use client";

import { Camera, Clock3, Radar, Users } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAttendanceStore } from "@/stores/attendance-store";

function formatTime(isoString: string) {
  return new Date(isoString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function isToday(isoString: string) {
  const value = new Date(isoString);
  const today = new Date();

  return (
    value.getDate() === today.getDate() &&
    value.getMonth() === today.getMonth() &&
    value.getFullYear() === today.getFullYear()
  );
}

export function LiveAttendanceActivityCard({
  title = "Live attendance activity",
  description = "Real camera captures written into the local monitoring stream."
}: {
  title?: string;
  description?: string;
}) {
  const events = useAttendanceStore((state) => state.events);
  const isCameraLive = useAttendanceStore((state) => state.isCameraLive);
  const lastCapturedAt = useAttendanceStore((state) => state.lastCapturedAt);

  const todayEvents = events.filter((event) => isToday(event.capturedAt));
  const latestEvents = events.slice(0, 5);
  const lateCount = todayEvents.filter((event) => event.status === "late").length;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <Camera className={isCameraLive ? "size-3.5 text-success" : "size-3.5 text-muted-foreground"} />
            {isCameraLive ? "Camera Live" : "Camera Offline"}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
            <div className="flex items-center gap-3">
              <Users className="size-5 text-primary" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Today Captures</p>
                <p className="mt-1 font-display text-3xl font-semibold">{todayEvents.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
            <div className="flex items-center gap-3">
              <Radar className="size-5 text-warning" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Late Flags</p>
                <p className="mt-1 font-display text-3xl font-semibold">{lateCount}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="size-5 text-accent" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Last Capture</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  {lastCapturedAt ? formatTime(lastCapturedAt) : "Waiting"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {latestEvents.length ? (
            latestEvents.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-3 rounded-[1.5rem] border border-border/70 bg-card/55 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-foreground">{event.displayName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Captured at {formatTime(event.capturedAt)} via {event.source}
                  </p>
                </div>
                <StatusBadge status={event.status} />
              </div>
            ))
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-border/70 bg-card/40 p-5 text-sm text-muted-foreground">
              No real camera attendance events yet. Open <span className="text-primary">Live Attendance</span> and capture a session to start the monitoring stream.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

