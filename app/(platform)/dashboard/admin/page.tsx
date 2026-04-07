"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import {
  Activity,
  CalendarRange,
  Plus,
  ShieldCheck,
  TrendingUp,
  UsersRound
} from "lucide-react";
import { toast } from "sonner";

import { AttendanceAreaChart } from "@/components/charts/attendance-area-chart";
import { AttendanceBarChart } from "@/components/charts/attendance-bar-chart";
import { AttendanceLineChart } from "@/components/charts/attendance-line-chart";
import { AttendancePieChart } from "@/components/charts/attendance-pie-chart";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { LiveAttendanceActivityCard } from "@/components/dashboard/live-attendance-activity-card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

const adminIcons = [UsersRound, ShieldCheck, TrendingUp, CalendarRange];

export default function AdminDashboardPage() {
  const [addUserOpen, setAddUserOpen] = useState(false);
  const { data, isPending } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: api.getAdminDashboard
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  const userColumns: ColumnDef<(typeof data.users)[number]>[] = [
    {
      accessorKey: "name",
      header: "User",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-foreground">{row.original.name}</p>
          <p className="text-xs text-muted-foreground">{row.original.id}</p>
        </div>
      )
    },
    {
      accessorKey: "role",
      header: "Role"
    },
    {
      accessorKey: "department",
      header: "Department"
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />
    },
    {
      accessorKey: "lastActive",
      header: "Last Active"
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campus-wide attendance intelligence"
        description="Monitor system health, operational trends, user activity, and risk signals from a single premium command center."
        primaryAction={{
          label: "Add User",
          onClick: () => setAddUserOpen(true)
        }}
        secondaryAction={{
          label: "Export CSV",
          onClick: () => toast.success("Campus report exported to CSV.")
        }}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            delta={metric.delta}
            helper={metric.helper}
            icon={adminIcons[index]}
            title={metric.title}
            tone={metric.tone as "primary" | "success" | "warning" | "accent"}
            value={metric.value}
          />
        ))}
      </div>

      <LiveAttendanceActivityCard
        description="Admin can now monitor the real browser-captured attendance stream before a full backend pipeline exists."
        title="Live attendance monitoring"
      />

      <div className="grid gap-4 2xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Attendance vs Punctuality</CardTitle>
            <CardDescription>Daily signal across the full campus.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceLineChart
              data={data.lineTrend}
              lines={[
                { dataKey: "attendance", name: "Attendance", color: "hsl(var(--chart-1))" },
                { dataKey: "punctuality", name: "Punctuality", color: "hsl(var(--chart-2))" }
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Presence Distribution</CardTitle>
            <CardDescription>Present, late, and absent mix for the day.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendancePieChart data={data.pieTrend} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Comparison</CardTitle>
            <CardDescription>Attendance quality by department this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceBarChart
              bars={[{ dataKey: "attendance", name: "Attendance", color: "hsl(var(--chart-3))" }]}
              data={data.barTrend}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Capture Method Trend</CardTitle>
            <CardDescription>Automated scan volume versus manual overrides.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceAreaChart
              areas={[
                { dataKey: "scanned", name: "Scanned", color: "hsl(var(--chart-1))" },
                { dataKey: "manual", name: "Manual", color: "hsl(var(--chart-5))" }
              ]}
              data={data.areaTrend}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Manage students, faculty, and admins with quick filters and actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            bulkActionLabel="Disable access"
            columns={userColumns}
            data={data.users}
            filterKey="status"
            filterOptions={[
              { label: "Active", value: "Active" },
              { label: "Idle", value: "Idle" },
              { label: "Flagged", value: "Flagged" }
            ]}
            onBulkAction={(rows) => toast.success(`${rows.length} account(s) marked for review.`)}
            searchKey="name"
            searchPlaceholder="Search users..."
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Class & Schedule Management</CardTitle>
            <CardDescription>Monitor today’s schedule and classroom readiness.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.schedules.map((schedule) => (
              <div
                key={schedule.name}
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{schedule.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{schedule.faculty}</p>
                  </div>
                  <StatusBadge status={schedule.status} />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">{schedule.room}</span>
                  <span className="font-medium text-foreground">{schedule.slot}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reports & Exports</CardTitle>
            <CardDescription>Generate administrative packs for departments, faculty, and audits.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.reports.map((report) => (
              <div
                key={report.title}
                className="flex flex-col gap-4 rounded-[1.5rem] border border-border/70 bg-card/55 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-foreground">{report.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{report.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => toast.success(`${report.title} exported as CSV.`)}>
                    CSV
                  </Button>
                  <Button onClick={() => toast.success(`${report.title} exported as PDF.`)}>PDF</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]" id="insights">
        <Card>
          <CardHeader>
            <CardTitle>Defaulter List</CardTitle>
            <CardDescription>Students below institutional attendance thresholds.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.defaulters.map((item) => (
              <div key={item.name} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.department}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-semibold text-destructive">{item.attendance}%</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Attendance</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{item.recommendation}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <AIInsightCard
            title="Attendance automation is materially improving operations"
            description="AI-powered scan capture now drives the majority of attendance events, reducing manual correction load while surfacing late-arrival patterns earlier."
          />
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>Strategic signals generated from attendance behavior.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.insights.map((insight) => (
                <div key={insight} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-2xl bg-primary/10 p-2 text-primary">
                      <Activity className="size-4" />
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">{insight}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={addUserOpen} onOpenChange={setAddUserOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a new user</DialogTitle>
            <DialogDescription>Create a student or faculty account for SmartClass AI.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full name</label>
                <Input defaultValue="Ananya Sharma" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Role</label>
                <select className="h-11 rounded-xl border border-border/70 bg-card/70 px-4 text-sm outline-none transition-all focus:border-primary/70 focus:ring-4 focus:ring-primary/10">
                  <option>Student</option>
                  <option>Faculty</option>
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Department</label>
                <Input defaultValue="CSE" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input defaultValue="ananya@smartclass.ai" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddUserOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("New user created in demo mode.");
                setAddUserOpen(false);
              }}
            >
              <Plus className="size-4" />
              Create User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
