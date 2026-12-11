"use client";

import { useAutoRefresh } from "./useAutoRefresh";

const DEFAULT_REFRESH_INTERVAL_MS = 3000;

export function AutoRefresh({ intervalMs = DEFAULT_REFRESH_INTERVAL_MS }: { intervalMs?: number }) {
  useAutoRefresh(intervalMs);
  return null;
}
