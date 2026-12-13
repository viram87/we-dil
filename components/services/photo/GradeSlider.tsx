"use client";

import { useState, type ReactNode } from "react";

/**
 * Before/after colour-grading comparison. `log` and `graded` are the same
 * scene; the LOG look is produced with CSS filters.
 */
export function GradeSlider({
  log,
  graded,
}: {
  log: ReactNode;
  graded: ReactNode;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-slate-900/10 select-none has-[input:focus-visible]:ring-4 has-[input:focus-visible]:ring-dil-saffron">
      <div className="absolute inset-0 [filter:saturate(0.22)_contrast(0.62)_brightness(1.18)_sepia(0.08)]">
        {log}
      </div>
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        {graded}
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-semibold tracking-widest text-white sm:text-xs">
        LOG
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-semibold tracking-widest text-white sm:text-xs">
        GRADED
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-dil-navy shadow-lg">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare LOG footage with the colour-graded version"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
