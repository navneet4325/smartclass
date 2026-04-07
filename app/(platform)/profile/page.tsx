"use client";

import { useQuery } from "@tanstack/react-query";
import { Award, Mail, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/dashboard/page-header";
import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { roleMeta } from "@/lib/navigation";
import { useUIStore } from "@/stores/ui-store";

const recentActivity = [
  "Updated your attendance preferences and notification cadence.",
  "Viewed the live scanner audit trail for the last classroom session.",
  "Exported a weekly attendance snapshot for advisor review."
];

export default function ProfilePage() {
  const preferredRole = useUIStore((state) => state.preferredRole);
  const { data, isPending } = useQuery({
    queryKey: ["profile-page", preferredRole],
    queryFn: () => api.getProfilePage(preferredRole)
  });

  if (isPending || !data) {
    return <PageSkeleton />;
  }

  const meta = roleMeta[preferredRole];
  const initials = data.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile and workspace preferences"
        description="Review your account identity, role-specific performance, and SmartClass AI preferences."
        primaryAction={{
          label: "Save Preferences",
          onClick: () => toast.success("Profile preferences saved.")
        }}
        secondaryAction={{
          label: "Share Profile",
          onClick: () => toast.success("Profile summary copied for sharing.")
        }}
      />

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="size-24">
                <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
              </Avatar>
              <h2 className="mt-5 font-display text-2xl font-semibold">{data.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{data.role}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <meta.icon className="size-3.5" />
                {meta.label} Workspace
              </div>
              <div className="mt-6 grid w-full gap-3">
                <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left">
                  <div className="flex items-center gap-3">
                    <UserRound className="size-4 text-primary" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Department</p>
                      <p className="mt-1 font-medium text-foreground">{data.department}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left">
                  <div className="flex items-center gap-3">
                    <Mail className="size-4 text-primary" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Email</p>
                      <p className="mt-1 font-medium text-foreground">{data.email}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-left">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="size-4 text-success" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Security</p>
                      <p className="mt-1 font-medium text-foreground">Biometric verification enabled</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-3">
            {data.stats.map((item) => (
              <Card key={item.label}>
                <CardContent className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                  <p className="mt-3 font-display text-3xl font-semibold">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Highlights from your SmartClass AI journey.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.achievements.map((achievement) => (
                <div key={achievement} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-primary/10 p-2 text-primary">
                      <Award className="size-4" />
                    </div>
                    <p className="text-sm text-muted-foreground">{achievement}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Quick profile-level activity summary.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((item) => (
                <div key={item} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4 text-sm text-muted-foreground">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
