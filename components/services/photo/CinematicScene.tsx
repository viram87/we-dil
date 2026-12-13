/**
 * Code-drawn golden-hour scene (a domed monument by a lake at sunset).
 * Used as the "footage" inside the viewfinder and the colour-grading slider,
 * so the page needs no photographs. `uid` keeps SVG ids unique per copy.
 */
export function CinematicScene({
  uid,
  className = "",
}: {
  uid: string;
  className?: string;
}) {
  const id = (name: string) => `${uid}-${name}`;
  const birds = [
    [880, 300, 1],
    [930, 270, 0.8],
    [970, 315, 0.7],
    [1240, 230, 0.9],
  ] as const;

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="0.35" stopColor="#6d2a5a" />
          <stop offset="0.62" stopColor="#e0663a" />
          <stop offset="0.78" stopColor="#fbbf6a" />
        </linearGradient>
        <radialGradient id={id("sun")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="0.35" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2a35e" />
          <stop offset="0.45" stopColor="#7a3456" />
          <stop offset="1" stopColor="#1b1638" />
        </linearGradient>
      </defs>

      <rect width="1600" height="700" fill={`url(#${id("sky")})`} />
      <circle cx="1060" cy="560" r="260" fill={`url(#${id("sun")})`} />
      <circle cx="1060" cy="560" r="78" fill="#fff1c9" />

      {birds.map(([x, y, s], i) => (
        <path
          key={i}
          d={`M${x} ${y} q ${14 * s} ${-12 * s} ${28 * s} 0 q ${14 * s} ${-12 * s} ${28 * s} 0`}
          fill="none"
          stroke="#2a1534"
          strokeWidth={4 * s}
          strokeLinecap="round"
        />
      ))}

      {/* distant hills */}
      <path
        d="M0 640 Q 260 560 520 620 T 1040 600 T 1600 590 L1600 700 L0 700 Z"
        fill="#5a2a4f"
        opacity="0.75"
      />

      {/* domed monument silhouette */}
      <g fill="#24122f">
        <rect x="250" y="600" width="560" height="100" />
        <rect x="330" y="560" width="400" height="44" />
        <path d="M400 562 C 400 440 660 440 660 562 Z" />
        <path d="M512 452 C 520 430 540 430 548 452 Z" />
        <rect x="527" y="404" width="6" height="40" />
        <circle cx="530" cy="400" r="8" />
        {[268, 774].map((x) => (
          <g key={x}>
            <rect x={x} y="430" width="20" height="170" />
            <rect x={x - 6} y="490" width="32" height="8" />
            <path d={`M${x - 4} 432 C ${x} 400 ${x + 24} 400 ${x + 24} 432 Z`} />
          </g>
        ))}
        {[360, 450, 610, 700].map((x) => (
          <path
            key={x}
            d={`M${x} 700 L${x} 640 C ${x} 612 ${x + 50} 612 ${x + 50} 640 L${x + 50} 700 Z`}
            fill="#4a2340"
          />
        ))}
      </g>

      {/* trees right */}
      <path
        d="M1180 700 C 1190 640 1230 630 1250 660 C 1270 610 1330 620 1330 670 C 1370 650 1420 670 1410 700 Z"
        fill="#24122f"
      />

      {/* lake with sun reflection */}
      <rect y="700" width="1600" height="200" fill={`url(#${id("water")})`} />
      {[
        [720, 30, 0.9],
        [748, 44, 0.7],
        [778, 60, 0.5],
        [812, 80, 0.35],
        [850, 100, 0.22],
      ].map(([y, w, o]) => (
        <rect
          key={y}
          x={1060 - w * 1.6}
          y={y}
          width={w * 3.2}
          height="7"
          rx="3.5"
          fill="#fff1c9"
          opacity={o}
        />
      ))}
      <path
        d="M250 700 L810 700 L780 760 L280 760 Z"
        fill="#24122f"
        opacity="0.35"
      />
    </svg>
  );
}
