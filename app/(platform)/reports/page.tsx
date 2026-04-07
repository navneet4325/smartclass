"use client";

import { useQuery } from "@tanstack/react-query";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";

import { AttendanceAreaChart } from "@/components/charts/attendance-area-chart";
import { AttendancePieChart } from "@/components/charts/attendance-pie-chart";
import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

const exportTrend = [
  { name: "Week 1", generated: 12, shared: 8 },
  { name: "Week 2", generated: 15, shared: 11 },
  { name: "Week 3", generated: 19, shared: 15 },
  { name: "Week 4", generated: 22, shared: 18 },
  { name: "Week 5", generated: 25, shared: 20 }
];

export default function ReportsPage() {
  const { data, isPending } = useQuery({
    queryKey: ["reports-page"],
    queryFn: api.getReportsPage
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance reports and exports"
        description="Generate polished summaries for departments, faculty, and compliance workflows with one click."
        primaryAction={{
          label: "Export PDF",
          onClick: () => toast.success("Reports exported as PDF.")
        }}
        secondaryAction={{
          label: "Export CSV",
          onClick: () => toast.success("Reports exported as CSV.")
        }}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {data.summary.map((item) => (
          <Card key={item.title}>
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{item.title}</p>
              <p className="mt-3 font-display text-3xl font-semibold">{item.value}</p>
              <p className="mt-4 text-sm text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Report Generation Trend</CardTitle>
            <CardDescription>How reporting output is growing over time.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceAreaChart
              areas={[
                { dataKey: "generated", name: "Generated", color: "hsl(var(--chart-1))" },
                { dataKey: "shared", name: "Shared", color: "hsl(var(--chart-2))" }
              ]}
              data={exportTrend}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Mix</CardTitle>
            <CardDescription>Preferred export formats across teams.</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendancePieChart
              data={[
                { name: "PDF", value: 54 },
                { name: "CSV", value: 31 },
                { name: "Dashboard", value: 15 }
              ]}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Reports</CardTitle>
          <CardDescription>Ready-made exports with clear status and quick actions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.reports.map((report) => (
            <div
              key={report.title}
              className="flex flex-col gap-4 rounded-[1.5rem] border border-border/70 bg-card/55 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <p className="font-medium text-foreground">{report.title}</p>
                  <StatusBadge status={report.status} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{report.period}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => toast.success(`${report.title} exported as CSV.`)}>
                  <FileSpreadsheet className="size-4" />
                  CSV
                </Button>
                <Button onClick={() => toast.success(`${report.title} exported as PDF.`)}>
                  <FileText className="size-4" />
                  PDF
                </Button>
              </div>
            </div>
          ))}
          <div className="rounded-[1.5rem] border border-dashed border-primary/30 bg-primary/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-foreground">Need a custom report?</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Build a tailored export pack for a dean, department head, or audit workflow.
                </p>
              </div>
              <Button onClick={() => toast.success("Custom report builder opened.")} variant="gradient">
                <Download className="size-4" />
                Build
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
