"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import {
  BellRing,
  ClipboardCheck,
  School2,
  ShieldAlert,
  UsersRound
} from "lucide-react";
import { toast } from "sonner";

import { AttendanceBarChart } from "@/components/charts/attendance-bar-chart";
import { AttendanceLineChart } from "@/components/charts/attendance-line-chart";
import { LiveAttendanceActivityCard } from "@/components/dashboard/live-attendance-activity-card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { SeatingChart } from "@/components/dashboard/seating-chart";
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
import { Progress } from "@/components/ui/progress";
import { api } from "@/lib/api";

const facultyMetricIcons = [School2, UsersRound, BellRing, ShieldAlert];

export default function FacultyDashboardPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const { data, isPending } = useQuery({
    queryKey: ["faculty-dashboard"],
    queryFn: api.getFacultyDashboard
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  const studentColumns: ColumnDef<(typeof data.students)[number]>[] = [
    {
      accessorKey: "name",
      header: "Student",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-foreground">{row.original.name}</p>
          <p className="text-xs text-muted-foreground">{row.original.rollNo}</p>
        </div>
      )
    },
    {
      accessorKey: "program",
      header: "Program"
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />
    },
    {
      accessorKey: "attendance",
      header: "Attendance",
      cell: ({ row }) => (
        <div className="min-w-32 space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground">Score</span>
            <span className="font-medium text-foreground">{row.original.attendance}%</span>
          </div>
          <Progress value={row.original.attendance} />
        </div>
      )
    },
    {
      accessorKey: "lastSeen",
      header: "Last Seen"
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live classroom command center"
        description="Track active attendance, review exceptions, and intervene before a student slips through the cracks."
        primaryAction={{
          label: "Mark Attendance",
          onClick: () => setSelectedClass(data.classes[0]?.name ?? null)
        }}
        secondaryAction={{
          label: "Broadcast Reminder",
          onClick: () => toast.success("Late arrival reminder sent to flagged students.")
        }}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.liveMetrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            delta={metric.delta}
            helper={metric.helper}
            icon={facultyMetricIcons[index]}
            title={metric.title}
            tone={metric.tone as "primary" | "success" | "warning" | "accent"}
            value={metric.value}
          />
        ))}
      </div>

      <LiveAttendanceActivityCard
        description="Every confirmed camera capture from the Live Attendance page appears here immediately for faculty monitoring."
        title="Real capture feed"
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_0.7fr]">
        <Card>
          <CardHeader>
            <CardTitle>Class Attendance Overview</CardTitle>
            <CardDescription>Live attendance rates with one-click manual correction.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.classes.map((item) => (
              <div
                key={item.id}
                className="rounded-[1.75rem] border border-border/70 bg-card/55 p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <p className="font-display text-xl font-semibold">{item.name}</p>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.room} • {item.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="min-w-36">
                      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                        <span className="text-muted-foreground">
                          {item.present}/{item.total}
                        </span>
                        <span className="font-medium text-foreground">{item.attendanceRate}%</span>
                      </div>
                      <Progress value={item.attendanceRate} />
                    </div>
                    <Button onClick={() => setSelectedClass(item.name)}>
                      <ClipboardCheck className="size-4" />
                      Mark Attendance
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Attendance Alerts</CardTitle>
            <CardDescription>Students who need immediate visibility today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.lowAttendanceAlerts.map((item) => (
              <div key={item.name} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.subject}</p>
                  </div>
                  <StatusBadge status={item.risk} />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">Attendance</span>
                  <span className="font-medium text-foreground">{item.attendance}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Quick View</CardTitle>
          <CardDescription>Search by student, filter by status, and take bulk action from one place.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            bulkActionLabel="Send reminder"
            columns={studentColumns}
            data={data.students}
            filterKey="status"
            filterOptions={[
              { label: "Present", value: "present" },
              { label: "Late", value: "late" },
              { label: "Absent", value: "absent" }
            ]}
            onBulkAction={(rows) => toast.success(`Reminder sent to ${rows.length} student(s).`)}
            searchKey="name"
            searchPlaceholder="Search students..."
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Seating Chart</CardTitle>
            <CardDescription>Visual classroom status by seat and face recognition result.</CardDescription>
          </CardHeader>
          <CardContent>
            <SeatingChart cols={data.seatingChart.cols} seats={data.seatingChart.seats} />
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Trend</CardTitle>
              <CardDescription>Present, late, and absent behavior across the week.</CardDescription>
            </CardHeader>
            <CardContent>
              <AttendanceBarChart
                bars={[
                  { dataKey: "present", name: "Present", color: "hsl(var(--chart-1))" },
                  { dataKey: "late", name: "Late", color: "hsl(var(--chart-4))" },
                  { dataKey: "absent", name: "Absent", color: "hsl(var(--chart-5))" }
                ]}
                data={data.dailyTrend}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Weekly Attendance Trend</CardTitle>
              <CardDescription>Rolling attendance rate for your classes.</CardDescription>
            </CardHeader>
            <CardContent>
              <AttendanceLineChart
                data={data.weeklyTrend}
                lines={[{ dataKey: "attendance", name: "Attendance %", color: "hsl(var(--chart-2))" }]}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={Boolean(selectedClass)} onOpenChange={(open) => !open && setSelectedClass(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark Manual Attendance</DialogTitle>
            <DialogDescription>
              Apply a quick correction for students who were missed by the live scan in {selectedClass}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Student ID</label>
              <Input defaultValue="23CSE019" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Status</label>
              <select className="h-11 rounded-xl border border-border/70 bg-card/70 px-4 text-sm outline-none transition-all focus:border-primary/70 focus:ring-4 focus:ring-primary/10">
                <option>Present</option>
                <option>Late</option>
                <option>Absent</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Notes</label>
              <Input defaultValue="Face partially occluded during first scan." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedClass(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success(`Attendance updated for ${selectedClass}.`);
                setSelectedClass(null);
              }}
            >
              Save Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
