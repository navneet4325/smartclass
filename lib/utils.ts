import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercentage(value: number) {
  return `${Math.round(value)}%`;
}

export function formatAttendanceStatus(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

