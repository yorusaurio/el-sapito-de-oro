"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const MAX_TIMEOUT = 2_147_483_647;

/**
 * Mantiene el calendario al día sin recargar: pide al servidor una vista
 * nueva a la hora del próximo desbloqueo y al volver a la pestaña. El servidor
 * sigue siendo quien decide qué día está abierto.
 */
export function CalendarLiveness({ nextUnlockAt }: { nextUnlockAt: string | null }) {
  const router = useRouter();
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) router.refresh();
    mounted.current = true;

    const onVisible = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", onVisible);

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (nextUnlockAt) {
      const wait = new Date(nextUnlockAt).getTime() - Date.now() + 1500;
      if (wait > 0 && wait < MAX_TIMEOUT) timer = setTimeout(() => router.refresh(), wait);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      if (timer) clearTimeout(timer);
    };
  }, [nextUnlockAt, router]);

  return null;
}
