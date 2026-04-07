"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarRange, MonitorPlay, TimerReset } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { api } from "@/lib/api";

const weeklyTimeline = [
  { day: "Mon", session: "AI Foundations", slot: "09:00 - 10:00", room: "Seminar Hall 1" },
  { day: "Tue", session: "Cloud Computing", slot: "11:00 - 12:00", room: "Block B • 405" },
  { day: "Wed", session: "Operating Systems", slot: "02:00 - 03:00", room: "Block A • 201" },
  { day: "Thu", session: "Database Systems", slot: "03:30 - 04:30", room: "Lab 3" }
];

export default function ClassesPage() {
  const { data, isPending } = useQuery({
    queryKey: ["classes-page"],
    queryFn: api.getClassesPage
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Smart classroom schedule"
        description="Review live and upcoming classes, room readiness, and utilization trends across your timetable."
        primaryAction={{
          label: "Create Class",
          onClick: () => toast.success("New class creation flow opened in demo mode.")
        }}
        secondaryAction={{
          label: "Sync Schedule",
          onClick: () => toast.success("Schedule synced with the smart attendance calendar.")
        }}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {data.focusCards.map((card, index) => {
          const icons = [CalendarRange, MonitorPlay, TimerReset];
          const Icon = icons[index];

          return (
            <Card key={card.title}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{card.title}</p>
                    <p className="mt-3 font-display text-3xl font-semibold">{card.value}</p>
                  </div>
                  <div className="rounded-2xl bg-primary/12 p-3 text-primary">
                    <Icon className="size-5" />
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{card.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Class List</CardTitle>
            <CardDescription>Monitor attendance momentum before each session starts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.classes.map((item) => (
              <div
                key={item.code}
                className="rounded-[1.75rem] border border-border/70 bg-card/55 p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-display text-xl font-semibold">{item.name}</p>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.code} • {item.faculty}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.room} • {item.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="min-w-36">
                      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                        <span className="text-muted-foreground">Attendance</span>
                        <span className="font-medium text-foreground">{item.attendance}%</span>
                      </div>
                      <Progress value={item.attendance} />
                    </div>
                    <Button variant="outline" onClick={() => toast.success(`${item.name} roster opened.`)}>
                      View Roster
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Timeline</CardTitle>
            <CardDescription>Elegant week-at-a-glance schedule for your smart rooms.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {weeklyTimeline.map((item) => (
              <div key={`${item.day}-${item.session}`} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{item.session}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.room}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {item.day}
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">{item.slot}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

