"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { MediaPending } from "./media-pending";
import { formatTime } from "./format-time";

export function AudioPlayer({ src, title }: { src: string | null; title?: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  if (!src) return <MediaPending label="Este audio todavía se está preparando." />;

  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (element.paused) void element.play();
    else element.pause();
  };

  const seek = (value: number) => {
    if (audio.current) audio.current.currentTime = value;
    setTime(value);
  };

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-niebla bg-white/70 p-3 pr-5 shadow-[0_8px_24px_-18px_rgb(80_1_21/0.6)]">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar" : "Reproducir"}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-borgona text-marfil transition hover:bg-frambuesa active:scale-95"
      >
        {playing ? <Pause className="size-5" fill="currentColor" /> : <Play className="ml-0.5 size-5" fill="currentColor" />}
      </button>
      <div className="min-w-0 flex-1">
        {title ? <p className="truncate font-serif text-lg leading-tight text-tinta">{title}</p> : null}
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={time}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label="Posición del audio"
          aria-valuetext={`${formatTime(time)} de ${formatTime(duration)}`}
          className="mt-1 h-6 w-full cursor-pointer accent-frambuesa"
        />
        <div className="flex justify-between text-xs tabular-nums text-tinta-suave">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => seek(Math.max(0, time - 10))}
        aria-label="Retroceder 10 segundos"
        className="grid size-10 shrink-0 place-items-center rounded-full text-tinta-suave transition hover:bg-niebla/60 hover:text-borgona"
      >
        <RotateCcw className="size-4" />
      </button>
    </div>
  );
}
