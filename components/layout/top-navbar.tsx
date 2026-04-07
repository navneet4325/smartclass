"use client";

import Link from "next/link";
import { Bell, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";

import { SidebarPanel } from "@/components/layout/app-sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserNav } from "@/components/layout/user-nav";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { getRoleFromPath, roleMeta } from "@/lib/navigation";
import { useUIStore } from "@/stores/ui-store";

const notificationCount = 3;

export function TopNavbar() {
  const pathname = usePathname();
  const preferredRole = useUIStore((state) => state.preferredRole);
  const role = getRoleFromPath(pathname, preferredRole);
  const meta = roleMeta[role];
  const isMobileNavOpen = useUIStore((state) => state.isMobileNavOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Sheet open={isMobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="lg:hidden">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-4">
              <SheetHeader className="mb-4">
                <SheetTitle>Navigate SmartClass AI</SheetTitle>
                <SheetDescription>
                  Move across dashboards, classes, reports, and live attendance.
                </SheetDescription>
              </SheetHeader>
              <SidebarPanel mobile onNavigate={() => setMobileNavOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="min-w-0">
            <Breadcrumbs className="hidden sm:flex" />
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-semibold text-foreground sm:text-2xl">
                {meta.label} Workspace
              </h1>
              <div className="hidden rounded-full border border-border/80 bg-card/70 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary md:inline-flex">
                AI Ready
              </div>
            </div>
          </div>
        </div>

        <div className="hidden flex-1 items-center justify-center px-6 lg:flex">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-11" placeholder={`Search ${meta.label.toLowerCase()} records, classes, reports...`} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button size="icon" variant="outline" asChild className="relative">
            <Link href="/reports">
              <Bell className="size-4" />
              <span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {notificationCount}
              </span>
            </Link>
          </Button>
          <ThemeToggle />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
