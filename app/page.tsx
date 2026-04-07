"use client";

import Link from "next/link";
import { ArrowRight, BrainCircuit, GraduationCap, LockKeyhole, Mail, NotebookPen, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { roleMeta } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { type AppRole, useUIStore } from "@/stores/ui-store";

const roleIcons = {
  student: GraduationCap,
  faculty: NotebookPen,
  admin: ShieldCheck
};

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<AppRole>("student");
  const setPreferredRole = useUIStore((state) => state.setPreferredRole);

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col gap-6 lg:flex-row">
        <section className="relative flex-1 overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br from-card/80 via-card/60 to-card/40 p-6 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.55)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="absolute right-6 top-6">
            <ThemeToggle />
          </div>

          <div className="flex h-full flex-col justify-between gap-12">
            <div className="max-w-xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                <BrainCircuit className="size-4" />
                SmartClass AI
              </div>
              <div className="space-y-4">
                <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                  AI-enabled attendance, built for modern classrooms.
                </h1>
                <p className="max-w-lg text-base leading-7 text-muted-foreground">
                  Premium attendance workflows for students, faculty, and campus admins. Fast scans, clear analytics, and calm operational visibility in one polished workspace.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {(["student", "faculty", "admin"] as AppRole[]).map((role) => {
                const Icon = roleIcons[role];
                const meta = roleMeta[role];
                const isSelected = selectedRole === role;

                return (
                  <button
                    key={role}
                    className={cn(
                      "surface-card text-left transition-all duration-200 hover:-translate-y-1",
                      isSelected ? "border-primary/30 bg-primary/10" : "bg-card/60"
                    )}
                    onClick={() => {
                      setSelectedRole(role);
                      setPreferredRole(role);
                    }}
                    type="button"
                  >
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                          <Icon className="size-5" />
                        </div>
                        {isSelected ? (
                          <div className="rounded-full bg-primary/15 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                            Selected
                          </div>
                        ) : null}
                      </div>
                      <p className="mt-4 font-display text-lg font-semibold">{meta.label}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{meta.description}</p>
                    </CardContent>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="w-full lg:max-w-lg">
          <Card className="h-full">
            <CardContent className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Welcome Back</p>
                <div>
                  <h2 className="font-display text-3xl font-semibold">Sign in to continue</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Use any email/password for the demo and enter the role workspace you want to preview.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input className="pl-11" defaultValue="navneet@smartclass.ai" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Password</label>
                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input className="pl-11" defaultValue="••••••••" type="password" />
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-border/70 bg-muted/30 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Current Role</p>
                  <p className="mt-2 font-display text-xl font-semibold">{roleMeta[selectedRole].label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{roleMeta[selectedRole].description}</p>
                </div>

                <Button asChild className="w-full" size="lg" variant="gradient">
                  <Link href={`/dashboard/${selectedRole}`} onClick={() => setPreferredRole(selectedRole)}>
                    Enter Workspace
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid gap-3 rounded-[1.5rem] border border-border/70 bg-card/50 p-4 sm:grid-cols-2">
                <div>
                  <p className="font-display text-2xl font-semibold">97.8%</p>
                  <p className="text-sm text-muted-foreground">Scan accuracy across smart classrooms</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold">2.4%</p>
                  <p className="text-sm text-muted-foreground">Average attendance uplift after automation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

