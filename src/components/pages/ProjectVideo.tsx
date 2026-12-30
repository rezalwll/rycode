"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./Work.module.css";

export function ProjectVideo({
  src,
  poster,
  label,
  playText,
}: {
  src: string;
  poster?: string;
  label: string;
  playText: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) player.current?.focus({ preventScroll: true });
  }, [started]);

  function start() {
    const element = player.current;
    if (!element) return;
    setStarted(true);
    element.play().catch(() => {});
  }

  return (
    <div className={styles.projectPlayer}>
      {!started && (
        <button
          type="button"
          className={styles.projectPlay}
          onClick={start}
          aria-label={label}
        >
          {poster && <img src={poster} alt="" decoding="async" />}
          <span>
            <Play size={18} fill="currentColor" aria-hidden="true" />
            {playText}
          </span>
        </button>
      )}
      <video
        ref={player}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="none"
        hidden={!started}
        aria-label={label}
      />
    </div>
  );
}
