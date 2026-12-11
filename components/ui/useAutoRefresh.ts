"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useAutoRefresh(intervalMs: number) {
  const router = useRouter();

  useEffect(() => {
    const refreshWhileVisible = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const intervalId = window.setInterval(refreshWhileVisible, intervalMs);
    return () => window.clearInterval(intervalId);
  }, [router, intervalMs]);
}
