"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getNavItemsForRole, getRoleFromPath, roleMeta } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";

type SidebarPanelProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};

export function SidebarPanel({ mobile = false, onNavigate }: SidebarPanelProps) {
  const pathname = usePathname();
  const preferredRole = useUIStore((state) => state.preferredRole);
  const role = getRoleFromPath(pathname, preferredRole);
  const meta = roleMeta[role];
  const items = getNavItemsForRole(role);
  const isCollapsed = useUIStore((state) => state.isSidebarCollapsed);
  const setSidebarCollapsed = useUIStore((state) => state.setSidebarCollapsed);
  const Icon = meta.icon;
  const collapsed = mobile ? false : isCollapsed;

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <Link href={`/dashboard/${role}`} className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-cyan-400 to-accent shadow-[0_16px_40px_-20px_rgba(59,130,246,0.65)]">
            <Sparkles className="size-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-foreground">SmartClass AI</p>
              <p className="truncate text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Attendance Suite
              </p>
            </div>
          )}
        </Link>
        {!mobile && (
          <Button
            size="icon"
            variant="ghost"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </Button>
        )}
      </div>

      <div
        className={cn(
          "relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-gradient-to-br p-4",
          meta.accent
        )}
      >
        <div className="absolute inset-0 bg-card/75 backdrop-blur-xl" />
        <div className="relative flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Icon className="size-5" />
          </div>
          {!collapsed && (
            <div className="space-y-2">
              <p className="font-display text-base font-semibold">{meta.label} Hub</p>
              <p className="text-sm text-muted-foreground">{meta.description}</p>
              <Badge variant="secondary" className="w-fit">
                Adaptive AI
              </Badge>
            </div>
          )}
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {items.map((item) => {
          const isActive =
            item.href.includes("#")
              ? pathname.startsWith(item.href.split("#")[0])
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-2xl border px-3 py-3 transition-all duration-200",
                isActive
                  ? "border-primary/30 bg-primary/10 text-foreground shadow-[0_12px_30px_-20px_hsl(var(--primary))]"
                  : "border-transparent text-muted-foreground hover:border-border/70 hover:bg-card/55 hover:text-foreground",
                collapsed && "justify-center px-2"
              )}
            >
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl transition-colors",
                  isActive ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground group-hover:text-foreground"
                )}
              >
                <item.icon className="size-4" />
              </div>
              {!collapsed && (
                <>
                  <span className="flex-1 truncate text-sm font-medium">{item.title}</span>
                  {item.badge ? <Badge className="text-[10px]">{item.badge}</Badge> : null}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="surface-muted grid-pattern rounded-[1.75rem] p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Productivity Tip</p>
          <p className="mt-2 text-sm font-medium text-foreground">
            Use the live scanner before the first lecture bell to reduce manual corrections.
          </p>
        </div>
      )}
    </div>
  );
}

export function AppSidebar() {
  const isCollapsed = useUIStore((state) => state.isSidebarCollapsed);

  return (
    <motion.aside
      animate={{
        width: isCollapsed ? 104 : 304
      }}
      className="sticky top-0 hidden h-screen shrink-0 p-4 lg:block"
    >
      <div className="surface-card flex h-full flex-col p-4">
        <SidebarPanel />
      </div>
    </motion.aside>
  );
}
