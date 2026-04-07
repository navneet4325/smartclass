"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const segmentMap: Record<string, string> = {
  dashboard: "Dashboard",
  student: "Student",
  faculty: "Faculty",
  admin: "Admin",
  attendance: "Attendance",
  live: "Live Scan",
  classes: "Classes",
  students: "Students",
  reports: "Reports",
  profile: "Profile"
};

export function Breadcrumbs({ className }: { className?: string }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav className={cn("flex items-center gap-1 text-xs text-muted-foreground", className)}>
      <Link href="/" className="transition-colors hover:text-foreground">
        SmartClass AI
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;
        const label = segmentMap[segment] ?? segment;
        const isLast = index === segments.length - 1;

        return (
          <React.Fragment key={href}>
            <ChevronRight className="size-3.5" />
            {isLast ? (
              <span className="font-medium text-foreground">{label}</span>
            ) : (
              <Link href={href} className="transition-colors hover:text-foreground">
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
