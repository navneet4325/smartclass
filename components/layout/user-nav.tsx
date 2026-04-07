"use client";

import Link from "next/link";
import { LogOut, Settings2, UserCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { getRoleFromPath, roleMeta } from "@/lib/navigation";
import { useUIStore } from "@/stores/ui-store";

export function UserNav() {
  const pathname = usePathname();
  const preferredRole = useUIStore((state) => state.preferredRole);
  const role = getRoleFromPath(pathname, preferredRole);
  const meta = roleMeta[role];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/70 px-2 py-1.5 text-left transition-colors hover:bg-card/95">
          <Avatar className="size-10">
            <AvatarFallback>{meta.label.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm font-semibold text-foreground">{meta.label} View</p>
            <p className="truncate text-xs text-muted-foreground">Campus operations</p>
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">SmartClass AI</p>
            <p className="text-xs font-normal uppercase tracking-[0.18em] text-muted-foreground">
              {meta.label} Workspace
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile">
            <UserCircle2 className="size-4" />
            Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2 className="size-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/">
            <LogOut className="size-4" />
            Logout
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
