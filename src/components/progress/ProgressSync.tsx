"use client";

import { useEffect, useRef } from "react";
import { Welcome } from "@/components/auth/Welcome";
import { useSession } from "@/lib/auth/client";
import { mergeProgress } from "@/lib/progress/merge";
import {
  emptyProgress,
  markHydrated,
  sanitizeProgress,
  useProgress,
} from "@/lib/progress/store";

/**
 * Bridges the in-memory progress store with the server:
 * - guest (or auth not configured): nothing persists; just mark hydrated.
 * - logged in: load the server copy, merge this session's local progress into it once,
 *   push the merge, then debounce-push every later change.
 */
export function ProgressSync({ configured }: { configured: boolean }) {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id ?? null;
  const onboarding = useProgress((s) => s.onboarding);
  const loadedFor = useRef<string | null>(null);

  // Load + initial merge, once per logged-in user. Guests just hydrate.
  useEffect(() => {
    if (!configured) {
      markHydrated();
      return;
    }
    if (isPending) return;
    if (!userId) {
      if (loadedFor.current) {
        loadedFor.current = null;
        useProgress.setState(emptyProgress());
      }
      markHydrated();
      return;
    }
    if (loadedFor.current === userId) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/progress", { cache: "no-store" });
        if (!res.ok) return;
        const serverData = sanitizeProgress(await res.json());
        if (cancelled) return;
        const merged =
          loadedFor.current && loadedFor.current !== userId
            ? serverData
            : mergeProgress(serverData, useProgress.getState());
        useProgress.setState(merged);
        loadedFor.current = userId;
        void fetch("/api/progress", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(merged),
        });
      } catch {
        // Offline / failed load: keep whatever is in memory.
      } finally {
        if (!cancelled) markHydrated();
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [configured, isPending, userId]);

  // Debounced save of later changes while logged in.
  useEffect(() => {
    if (!configured || !userId) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsub = useProgress.subscribe(() => {
      // Don't save until the initial load+merge for this user has run.
      if (loadedFor.current !== userId) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        void fetch("/api/progress", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(useProgress.getState()),
        });
      }, 800);
    });
    return () => {
      clearTimeout(timer);
      unsub();
    };
  }, [configured, userId]);

  return userId && onboarding ? <Welcome key={userId} /> : null;
}
