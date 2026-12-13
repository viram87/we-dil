"use client";

import { useEffect, useRef } from "react";

const FPS = 24;
const START = ((0 * 60 + 12) * 60 + 47) * FPS + 9; // 00:12:47:09

function format(frames: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const f = frames % FPS;
  const s = Math.floor(frames / FPS) % 60;
  const m = Math.floor(frames / (FPS * 60)) % 60;
  const h = Math.floor(frames / (FPS * 3600));
  return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
}

/** Running camera timecode. Updates the text node directly (no re-renders). */
export function Timecode({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (ref.current) {
        ref.current.textContent = format(
          START + Math.floor(((now - t0) / 1000) * FPS)
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {format(START)}
    </span>
  );
}
