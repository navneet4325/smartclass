"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarClock, Clock3, Radar, TrendingUp } from "lucide-react";
import { toast } from "sonner";

import { AttendanceLineChart } from "@/components/charts/attendance-line-chart";
import { AttendanceRadialProgress } from "@/components/charts/attendance-radial-progress";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { CalendarHeatmap } from "@/components/dashboard/calendar-heatmap";
import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { api } from "@/lib/api";

export default function StudentDashboardPage() {
  const { data, isPending } = useQuery({
    queryKey: ["student-dashboard"],
    queryFn: api.getStudentDashboard
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good morning, ${data.greeting.name}`}
        description={data.greeting.subtitle}
        primaryAction={{
          label: "Open Live Scanner",
          onClick: () => toast.success("Live attendance scanner opened in demo mode.")
        }}
        secondaryAction={{
          label: "Download Summary",
          onClick: () => toast.success("Attendance summary exported as PDF.")
        }}
      />

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <Card className="overflow-hidden">
          <CardHeader className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-transparent to-accent/12" />
            <div className="relative space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <CalendarClock className="size-3.5" />
                Today&apos;s Classes
              </div>
              <CardTitle className="text-2xl">Your day looks focused and on track.</CardTitle>
              <CardDescription>Upcoming sessions in your SmartClass schedule.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {data.todayClasses.map((item) => (
              <div
                key={`${item.subject}-${item.time}`}
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <StatusBadge status={item.status} />
                  <Clock3 className="size-4 text-muted-foreground" />
                </div>
                <p className="mt-4 font-display text-xl font-semibold">{item.subject}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.room}</p>
                <p className="mt-4 text-sm font-medium text-foreground">{item.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <AIInsightCard title={data.insight.title} description={data.insight.description} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Heatmap</CardTitle>
            <CardDescription>Calendar-style consistency over your recent classes.</CardDescription>
          </CardHeader>
          <CardContent>
            <CalendarHeatmap data={data.heatmap} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overall Attendance</CardTitle>
            <CardDescription>Your smart attendance score with weekly trend context.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <AttendanceRadialProgress label="This semester" value={data.overallAttendance} />
            <div className="rounded-[1.5rem] border border-border/70 bg-muted/25 p-4">
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                <TrendingUp className="size-4 text-primary" />
                Weekly Trend
              </p>
              <AttendanceLineChart
                data={data.weeklyTrend}
                lines={[{ dataKey: "attendance", name: "Attendance %", color: "hsl(var(--chart-1))" }]}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Attendance</CardTitle>
          <CardDescription>Stay ahead of defaulter thresholds with subject-level tracking.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {data.subjectAttendance.map((subject) => (
            <div
              key={subject.subject}
              className="rounded-[1.75rem] border border-border/70 bg-card/55 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgba(15,23,42,0.55)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-semibold">{subject.subject}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{subject.teacher}</p>
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  {subject.attendance}%
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <Progress value={subject.attendance} />
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    {subject.attended}/{subject.total} classes attended
                  </span>
                  <span className="font-medium text-foreground">{subject.insight}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance Log</CardTitle>
            <CardDescription>Entry and exit history from your latest sessions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.recentLog.map((item) => (
              <div
                key={`${item.subject}-${item.date}`}
                className="flex flex-col gap-3 rounded-[1.5rem] border border-border/70 bg-card/55 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-foreground">{item.subject}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.date}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-xl bg-muted/40 px-3 py-2 text-sm text-muted-foreground">In {item.entry}</div>
                  <div className="rounded-xl bg-muted/40 px-3 py-2 text-sm text-muted-foreground">Out {item.exit}</div>
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Classes</CardTitle>
            <CardDescription>Quick glance at what’s next in your timetable.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.upcomingClasses.map((item) => (
              <div
                key={`${item.subject}-${item.time}`}
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{item.subject}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.faculty}</p>
                  </div>
                  <Radar className="size-5 text-primary" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">{item.room}</span>
                  <span className="font-medium text-foreground">{item.time}</span>
                </div>
              </div>
            ))}
            <div className="rounded-[1.5rem] border border-dashed border-primary/30 bg-primary/10 p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Tip</p>
              <p className="mt-1">
                Use the <span className="text-primary">Live Scanner</span> five minutes early for faster attendance capture.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
