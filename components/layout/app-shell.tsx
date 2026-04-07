"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { TopNavbar } from "@/components/layout/top-navbar";
import { getRoleFromPath } from "@/lib/navigation";
import { useUIStore } from "@/stores/ui-store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const preferredRole = useUIStore((state) => state.preferredRole);
  const setPreferredRole = useUIStore((state) => state.setPreferredRole);

  useEffect(() => {
    const resolvedRole = getRoleFromPath(pathname, preferredRole);
    if (resolvedRole !== preferredRole) {
      setPreferredRole(resolvedRole);
    }
  }, [pathname, preferredRole, setPreferredRole]);

  return (
    <div className="relative flex min-h-screen">
      <AppSidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <TopNavbar />
        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-8"
        >
          {children}
        </motion.main>
        <MobileBottomNav />
      </div>
    </div>
  );
}
