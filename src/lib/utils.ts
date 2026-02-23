import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Extract user-friendly error message from API error response */
export function getApiErrorMessage(
  body: { message?: string; data?: unknown } | string | null,
  fallback = "Something went wrong. Please try again."
): string {
  if (!body) return fallback;
  if (typeof body === "string") return body || fallback;
  const msg = body.message?.trim();
  const data = body.data;
  if (msg) return msg;
  if (typeof data === "string" && data.trim()) return data;
  return fallback;
}
