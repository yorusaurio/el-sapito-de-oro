"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface VideoGateValue {
  active: boolean;
  watched: boolean;
  catchPhrase: string;
  markWatched: () => void;
}

const VideoGateContext = createContext<VideoGateValue>({
  active: false,
  watched: true,
  catchPhrase: "",
  markWatched: () => undefined,
});

const storageKey = (gateId: string) => `sapito:watched:${gateId}`;

export function VideoGateProvider({
  gateId,
  catchPhrase,
  children,
}: {
  gateId: string | null;
  catchPhrase: string;
  children: ReactNode;
}) {
  const [watched, setWatched] = useState(!gateId);

  useEffect(() => {
    if (!gateId) {
      setWatched(true);
      return;
    }
    try {
      setWatched(window.localStorage.getItem(storageKey(gateId)) === "1");
    } catch {
      setWatched(false);
    }
  }, [gateId]);

  const value = useMemo<VideoGateValue>(
    () => ({
      active: Boolean(gateId),
      watched,
      catchPhrase,
      markWatched: () => {
        if (!gateId) return;
        try {
          window.localStorage.setItem(storageKey(gateId), "1");
        } catch {
          /* private mode */
        }
        setWatched(true);
      },
    }),
    [catchPhrase, gateId, watched],
  );

  return <VideoGateContext.Provider value={value}>{children}</VideoGateContext.Provider>;
}

export function useVideoGate(): VideoGateValue {
  return useContext(VideoGateContext);
}
