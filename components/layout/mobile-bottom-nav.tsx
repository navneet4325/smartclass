"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getMobileNavItems, getRoleFromPath } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";

export function MobileBottomNav() {
  const pathname = usePathname();
  const preferredRole = useUIStore((state) => state.preferredRole);
  const role = getRoleFromPath(pathname, preferredRole);
  const items = getMobileNavItems(role);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/80 px-3 pb-3 pt-2 backdrop-blur-xl lg:hidden">
      <div className="surface-card mx-auto grid max-w-lg grid-cols-4 gap-1 p-2">
        {items.slice(0, 4).map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium transition-all",
                isActive ? "bg-primary/12 text-primary" : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              <span className="truncate">{item.title.split(" ")[0]}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
