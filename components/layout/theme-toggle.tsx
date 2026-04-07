"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button size="icon" variant="outline" aria-label="Toggle theme" className="animate-pulse" />;
  }

  const isDark = resolvedTheme !== "light";

  return (
    <Button
      size="icon"
      variant="outline"
      aria-label="Toggle theme"
      className="relative group"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <SunMedium className="size-4 scale-100 rotate-0 transition-all duration-300 dark:scale-0 dark:-rotate-90" />
      <MoonStar className="absolute size-4 scale-0 rotate-90 transition-all duration-300 dark:scale-100 dark:rotate-0" />
    </Button>
  );
}
