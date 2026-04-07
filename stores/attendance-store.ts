"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type AttendanceStatus = "present" | "late";

export type AttendanceEvent = {
  id: string;
  displayName: string;
  status: AttendanceStatus;
  capturedAt: string;
  source: "camera";
};

type AttendanceStore = {
  events: AttendanceEvent[];
  isCameraLive: boolean;
  lastCapturedAt: string | null;
  setCameraLive: (value: boolean) => void;
  addEvents: (entries: Omit<AttendanceEvent, "id">[]) => void;
  clearEvents: () => void;
};

export const useAttendanceStore = create<AttendanceStore>()(
  persist(
    (set) => ({
      events: [],
      isCameraLive: false,
      lastCapturedAt: null,
      setCameraLive: (value) =>
        set({
          isCameraLive: value
        }),
      addEvents: (entries) =>
        set((state) => {
          const nextEvents = entries.map((entry) => ({
            ...entry,
            id: `${entry.displayName}-${entry.capturedAt}-${Math.random().toString(36).slice(2, 8)}`
          }));

          return {
            events: [...nextEvents, ...state.events].slice(0, 50),
            lastCapturedAt: entries[0]?.capturedAt ?? state.lastCapturedAt
          };
        }),
      clearEvents: () =>
        set({
          events: [],
          lastCapturedAt: null
        })
    }),
    {
      name: "smartclass-attendance-store",
      storage: createJSONStorage(() => localStorage)
    }
  )
);

