"use client";

import { useQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import { BellRing, UserPlus, UsersRound } from "lucide-react";
import { toast } from "sonner";

import { AttendancePieChart } from "@/components/charts/attendance-pie-chart";
import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Progress } from "@/components/ui/progress";
import { api } from "@/lib/api";

export default function StudentsPage() {
  const { data, isPending } = useQuery({
    queryKey: ["students-page"],
    queryFn: api.getStudentsPage
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  const studentColumns: ColumnDef<(typeof data)[number]>[] = [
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
      accessorKey: "department",
      header: "Department",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-foreground">{row.original.department}</p>
          <p className="text-xs text-muted-foreground">{row.original.year}</p>
        </div>
      )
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
      accessorKey: "advisor",
      header: "Advisor"
    }
  ];

  const statusCount = {
    present: data.filter((student) => student.status === "present").length,
    late: data.filter((student) => student.status === "late").length,
    absent: data.filter((student) => student.status === "absent").length
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student roster and attendance health"
        description="Review attendance scores, status distribution, and at-risk learners from one faculty-friendly workspace."
        primaryAction={{
          label: "Add Student",
          onClick: () => toast.success("Student onboarding modal opened in demo mode.")
        }}
        secondaryAction={{
          label: "Notify Parents",
          onClick: () => toast.success("Parent alerts queued for at-risk students.")
        }}
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Roster Table</CardTitle>
            <CardDescription>Fully searchable, filterable, and ready for bulk action.</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              bulkActionLabel="Notify selected"
              columns={studentColumns}
              data={data}
              filterKey="status"
              filterOptions={[
                { label: "Present", value: "present" },
                { label: "Late", value: "late" },
                { label: "Absent", value: "absent" }
              ]}
              onBulkAction={(rows) => toast.success(`Notification sent to ${rows.length} selected student(s).`)}
              searchKey="name"
              searchPlaceholder="Search students..."
            />
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Status Split</CardTitle>
              <CardDescription>Current attendance state for today’s roster.</CardDescription>
            </CardHeader>
            <CardContent>
              <AttendancePieChart
                data={[
                  { name: "Present", value: statusCount.present },
                  { name: "Late", value: statusCount.late },
                  { name: "Absent", value: statusCount.absent }
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common faculty workflows for the roster.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <button
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left transition-transform duration-200 hover:-translate-y-1"
                onClick={() => toast.success("Late arrival reminders sent.")}
                type="button"
              >
                <div className="flex items-center gap-3">
                  <BellRing className="size-5 text-warning" />
                  <div>
                    <p className="font-medium text-foreground">Send late reminders</p>
                    <p className="text-sm text-muted-foreground">Prompt students who arrived after scan window.</p>
                  </div>
                </div>
              </button>
              <button
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left transition-transform duration-200 hover:-translate-y-1"
                onClick={() => toast.success("Student invite flow opened.")}
                type="button"
              >
                <div className="flex items-center gap-3">
                  <UserPlus className="size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Invite new student</p>
                    <p className="text-sm text-muted-foreground">Add roster entries and issue profile setup links.</p>
                  </div>
                </div>
              </button>
              <button
                className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left transition-transform duration-200 hover:-translate-y-1"
                onClick={() => toast.success("Attendance intervention summary prepared.")}
                type="button"
              >
                <div className="flex items-center gap-3">
                  <UsersRound className="size-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">Prepare intervention summary</p>
                    <p className="text-sm text-muted-foreground">Summarize students falling near threshold limits.</p>
                  </div>
                </div>
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

