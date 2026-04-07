"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useTheme } from "next-themes";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/components/providers/theme-provider";

function ThemedToaster() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      closeButton
      expand
      richColors
      position="top-right"
      theme={resolvedTheme === "light" ? "light" : "dark"}
      toastOptions={{
        className: "surface-card"
      }}
    />
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            gcTime: 5 * 60_000,
            refetchOnWindowFocus: false
          }
        }
      })
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      themes={["dark", "light"]}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      <ThemedToaster />
    </ThemeProvider>
  );
}
