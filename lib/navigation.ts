import type { LucideIcon } from "lucide-react";
import {
  BookOpenCheck,
  Camera,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  UsersRound,
  UserSquare2
} from "lucide-react";

import type { AppRole } from "@/stores/ui-store";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  roles: AppRole[];
  badge?: string;
};

export const roleMeta: Record<
  AppRole,
  {
    label: string;
    description: string;
    icon: LucideIcon;
    accent: string;
  }
> = {
  student: {
    label: "Student",
    description: "Track your attendance, classes, and AI guidance.",
    icon: GraduationCap,
    accent: "from-cyan-400/30 via-sky-500/20 to-indigo-500/30"
  },
  faculty: {
    label: "Faculty",
    description: "Monitor live attendance and classroom engagement.",
    icon: NotebookPen,
    accent: "from-emerald-400/30 via-teal-500/20 to-cyan-500/30"
  },
  admin: {
    label: "Admin",
    description: "Oversee campus attendance analytics and operations.",
    icon: ShieldCheck,
    accent: "from-violet-500/30 via-fuchsia-500/20 to-sky-500/30"
  }
};

export const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard/student",
    icon: LayoutDashboard,
    roles: ["student"]
  },
  {
    title: "Dashboard",
    href: "/dashboard/faculty",
    icon: LayoutDashboard,
    roles: ["faculty"]
  },
  {
    title: "Dashboard",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
    roles: ["admin"]
  },
  {
    title: "Live Attendance",
    href: "/attendance/live",
    icon: Camera,
    roles: ["student", "faculty", "admin"],
    badge: "AI"
  },
  {
    title: "Classes",
    href: "/classes",
    icon: BookOpenCheck,
    roles: ["student", "faculty", "admin"]
  },
  {
    title: "Students",
    href: "/students",
    icon: UsersRound,
    roles: ["faculty", "admin"]
  },
  {
    title: "Reports",
    href: "/reports",
    icon: LineChart,
    roles: ["faculty", "admin"]
  },
  {
    title: "Profile",
    href: "/profile",
    icon: UserSquare2,
    roles: ["student", "faculty", "admin"]
  },
  {
    title: "AI Insights",
    href: "/dashboard/admin#insights",
    icon: Sparkles,
    roles: ["admin"],
    badge: "New"
  }
];

export const mobileNavOrder = ["Dashboard", "Classes", "Live Attendance", "Reports", "Profile"];

export function getRoleFromPath(pathname: string, fallbackRole: AppRole = "student"): AppRole {
  if (pathname.includes("/dashboard/faculty")) return "faculty";
  if (pathname.includes("/dashboard/admin")) return "admin";
  if (pathname.includes("/dashboard/student")) return "student";
  return fallbackRole;
}

export function getNavItemsForRole(role: AppRole) {
  return navItems.filter((item) => item.roles.includes(role));
}

export function getMobileNavItems(role: AppRole) {
  return getNavItemsForRole(role).filter((item) => mobileNavOrder.includes(item.title));
}
