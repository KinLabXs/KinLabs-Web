"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { BotAvatar } from "./Bots";
import "./demo.css";

type Props = {
  src: string;
  poster: string;
  copy: Dictionary["aant"]["video"];
};

type InlineVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const CONTROLS = {
  play: "M8 5v14l11-7Z",
  pause: "M9 5v14m6-14v14",
  replay: "M4 5v5h5m-5-1a8 8 0 1 1 .7 7.5",
  fullscreen: "M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5",
};

function PlayerIcon({ name, size = 16 }: { name: keyof typeof CONTROLS; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={CONTROLS[name]} />
    </svg>
  );
}

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function VideoBand({ src, poster, copy }: Props) {
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<InlineVideo>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const attachVideo = useCallback((video: InlineVideo | null) => {
    videoRef.current = video;
    // A server-rendered video can load its metadata before React hydrates.
    if (video && Number.isFinite(video.duration)) setDuration(video.duration);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let inView = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (!inView || document.hidden || motion.matches) video.pause();
      else if (!userPaused.current && video.paused) void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        syncPlayback();
      },
      { threshold: 0.4 },
    );

    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    userPaused.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = seconds;
    setTime(seconds);
  };

  const restart = () => {
    seek(0);
    userPaused.current = false;
    void videoRef.current?.play().catch(() => {});
  };

  const toggleFullscreen = () => {
    const player = playerRef.current;
    if (!player) return;
    if (document.fullscreenElement === player) void document.exitFullscreen().catch(() => {});
    else if (player.requestFullscreen && document.fullscreenEnabled) void player.requestFullscreen().catch(() => {});
    else videoRef.current?.webkitEnterFullscreen?.();
  };

  const progress = duration ? Math.min(time / duration, 1) : 0;

  return (
    <div data-aant-reveal className="aant-demo-video-band">
      <div ref={playerRef} className="aant-demo-player" aria-label={copy.label} role="group">
        <div className="aant-demo-player-heading">
          <BotAvatar size={24} mood="neutral" />
          <span>{copy.label}</span>
        </div>

        <div className="aant-demo-screen">
          <video
            ref={attachVideo}
            src={src}
            poster={poster}
            muted
            playsInline
            loop
            preload="metadata"
            width={720}
            height={432}
            onClick={togglePlay}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onDurationChange={(e) => {
              const length = e.currentTarget.duration;
              setDuration(Number.isFinite(length) ? length : 0);
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={copy.label}
          />

          {!playing && (
            <button
              type="button"
              className="aant-demo-play-cue"
              onClick={(e) => {
                if (e.detail === 0) toggleRef.current?.focus();
                togglePlay();
              }}
            >
              <span>
                <PlayerIcon name="play" size={19} />
                {copy.play}
              </span>
            </button>
          )}
        </div>

        <div className="aant-demo-controls">
          <button ref={toggleRef} type="button" onClick={togglePlay} aria-label={playing ? copy.pause : copy.play}>
            <PlayerIcon name={playing ? "pause" : "play"} />
          </button>

          <div
            className="aant-demo-timeline"
            data-playing={playing && progress > 0.03}
            style={{ "--progress": progress } as CSSProperties}
          >
            <span className="aant-demo-track" aria-hidden />
            <input
              type="range"
              min={0}
              max={duration || 1}
              step="any"
              aria-label={copy.seek}
              aria-valuetext={formatTime(time)}
              value={time}
              disabled={!duration}
              onChange={(e) => seek(e.currentTarget.valueAsNumber)}
            />
          </div>

          <span className="aant-demo-timestamp" aria-hidden>{formatTime(time)} / {formatTime(duration)}</span>

          <button type="button" onClick={restart} aria-label={copy.replay}>
            <PlayerIcon name="replay" />
          </button>

          <button type="button" onClick={toggleFullscreen} aria-label={copy.fullscreen}>
            <PlayerIcon name="fullscreen" />
          </button>
        </div>
      </div>
    </div>
  );
}
