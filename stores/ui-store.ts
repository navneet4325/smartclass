"use client";

import { create } from "zustand";

export type AppRole = "student" | "faculty" | "admin";

type UIStore = {
  isSidebarCollapsed: boolean;
  isMobileNavOpen: boolean;
  preferredRole: AppRole;
  toggleSidebar: () => void;
  setSidebarCollapsed: (value: boolean) => void;
  setMobileNavOpen: (value: boolean) => void;
  setPreferredRole: (role: AppRole) => void;
};

export const useUIStore = create<UIStore>((set) => ({
  isSidebarCollapsed: false,
  isMobileNavOpen: false,
  preferredRole: "student",
  toggleSidebar: () =>
    set((state) => ({
      isSidebarCollapsed: !state.isSidebarCollapsed
    })),
  setSidebarCollapsed: (value) =>
    set({
      isSidebarCollapsed: value
    }),
  setMobileNavOpen: (value) =>
    set({
      isMobileNavOpen: value
    }),
  setPreferredRole: (role) =>
    set({
      preferredRole: role
    })
}));

