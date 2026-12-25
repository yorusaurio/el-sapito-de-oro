"use client";

import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { useVideoGate } from "@/components/media/video-gate";
import { MediaPending } from "./media-pending";
import { formatTime } from "./format-time";

interface VideoPlayerProps {
  src: string | null;
  poster: string | null;
  aspectRatio: number;
  captions: { src: string; label: string; lang: string } | null;
  /** Si hay varios videos, solo el último abre el cupón. */
  unlocksGift?: boolean;
}

type IOSVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function VideoPlayer({ src, poster, aspectRatio, captions, unlocksGift = true }: VideoPlayerProps) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<IOSVideo>(null);
  const { markWatched } = useVideoGate();
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  if (!src) return <MediaPending label="Este video todavía se está preparando." />;

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    setStarted(true);
    if (element.paused) void element.play();
    else element.pause();
  };

  const changeVolume = (value: number) => {
    const element = video.current;
    if (!element) return;
    element.volume = value;
    element.muted = value === 0;
  };

  const fullscreen = () => {
    const element = video.current;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (frame.current?.requestFullscreen) void frame.current.requestFullscreen();
    else element?.webkitEnterFullscreen?.();
  };

  const vertical = aspectRatio < 1;

  return (
    <div
      ref={frame}
      className={`group relative mx-auto overflow-hidden rounded-xl bg-noche shadow-[0_20px_40px_-24px_rgb(80_1_21/0.9)] ${vertical ? "max-w-sm" : "w-full"}`}
      style={{ aspectRatio }}
    >
      <video
        ref={video}
        src={src}
        poster={poster ?? undefined}
        preload="metadata"
        playsInline
        crossOrigin={captions ? "anonymous" : undefined}
        className="size-full object-contain"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          if (unlocksGift) markWatched();
        }}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onVolumeChange={(event) => {
          setMuted(event.currentTarget.muted);
          setVolume(event.currentTarget.volume);
        }}
      >
        {captions ? <track kind="captions" src={captions.src} label={captions.label} srcLang={captions.lang} /> : null}
      </video>

      {!started ? (
        <button
          type="button"
          onClick={toggle}
          aria-label="Reproducir video"
          className="absolute inset-0 grid place-items-center bg-noche/25 transition hover:bg-noche/10"
        >
          <span className="grid size-16 place-items-center rounded-full bg-marfil/95 text-borgona shadow-lg">
            <Play className="ml-1 size-7" fill="currentColor" />
          </span>
        </button>
      ) : (
        <div className="sobre-oscuro absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-noche/90 to-transparent px-3 pt-10 pb-2.5 text-marfil">
          <IconButton label={playing ? "Pausar" : "Reproducir"} onClick={toggle}>
            {playing ? <Pause className="size-5" fill="currentColor" /> : <Play className="size-5" fill="currentColor" />}
          </IconButton>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={time}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (video.current) video.current.currentTime = value;
              setTime(value);
            }}
            aria-label="Posición del video"
            aria-valuetext={`${formatTime(time)} de ${formatTime(duration)}`}
            className="h-6 min-w-0 flex-1 cursor-pointer accent-frambuesa"
          />
          <span className="shrink-0 text-xs tabular-nums text-marfil/80">
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <IconButton
            label={muted ? "Activar sonido" : "Silenciar"}
            onClick={() => {
              if (video.current) video.current.muted = !video.current.muted;
            }}
          >
            {muted || volume === 0 ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </IconButton>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            aria-label="Volumen"
            className="hidden h-6 w-20 cursor-pointer accent-marfil sm:block"
          />
          <IconButton label="Pantalla completa" onClick={fullscreen}>
            <Maximize className="size-5" />
          </IconButton>
        </div>
      )}
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-10 shrink-0 place-items-center rounded-full transition hover:bg-marfil/15"
    >
      {children}
    </button>
  );
}
