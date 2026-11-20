"use client";

import { useId, type CSSProperties } from "react";
import "./bots.css";

export type Mood = "happy" | "neutral" | "sleep" | "question" | "star" | "work";

const INK = "#ffffff";
const CYAN_HALO = "#4ff6ff";
const CYAN_SOFT = "#98fbff";
const SHELL = "M47 16 Q49 24 56 24 H84 Q91 24 93 16 C111 18 120 34 123 52 C128 82 113 97 91 99 Q70 101 49 99 C27 97 12 82 17 52 C20 34 29 18 47 16Z";
const SCREEN = "M50 30 Q70 28 90 30 C105 32 113 42 114 56 C117 75 104 87 89 88 Q70 90 51 88 C36 87 23 75 26 56 C27 42 35 32 50 30Z";
const CURL = "M53 92 C51 111 39 124 26 122 C15 120 11 110 16 104 C21 98 29 101 29 107";
const SCREEN_STARS = [
  [38, 46, 0.5, 0.56], [45, 39, 0.7, 0.68], [53, 45, 0.3, 0.55],
  [66, 35, 0.4, 0.62], [76, 43, 0.4, 0.36], [99, 43, 0.6, 0.68],
  [33, 61, 0.38, 0.46], [40, 71, 0.46, 0.9], [52, 77, 0.62, 0.76],
  [57, 71, 0.3, 0.46], [61, 81, 0.4, 0.42], [71, 67, 0.56, 0.66],
  [78, 75, 0.4, 0.7], [87, 71, 0.3, 0.58], [89, 81, 0.56, 0.52],
  [98, 76, 0.3, 0.68], [104, 67, 0.5, 0.45], [107, 59, 0.46, 0.54],
];

function Star4({ cx, cy, r, className }: { cx: number; cy: number; r: number; className?: string }) {
  const k = r * 0.22;
  const d = `M${cx} ${cy - r} Q${cx + k * 0.6} ${cy - k * 0.6} ${cx + r} ${cy} Q${cx + k * 0.6} ${cy + k * 0.6} ${cx} ${cy + r} Q${cx - k * 0.6} ${cy + k * 0.6} ${cx - r} ${cy} Q${cx - k * 0.6} ${cy - k * 0.6} ${cx} ${cy - r}Z`;
  return (
    <g className={className}>
      <path d={d} fill={CYAN_HALO} opacity="0.35" transform={`translate(${cx} ${cy}) scale(1.22) translate(${-cx} ${-cy})`} />
      <path d={d} fill={INK} />
    </g>
  );
}

function Face({ mood }: { mood: Mood }) {
  switch (mood) {
    case "happy":
    case "work":
      return (
        <g>
          <g fill="none" stroke={CYAN_HALO} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" opacity="0.32">
            <path d="M40 62 C44 49 58 49 62 62 C57 55.5 45 55.5 40 62 Z" />
            <path d="M78 62 C82 49 96 49 100 62 C95 55.5 83 55.5 78 62 Z" />
          </g>
          <g fill={INK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M40 62 C44 49 58 49 62 62 C57 55.5 45 55.5 40 62 Z" />
            <path d="M78 62 C82 49 96 49 100 62 C95 55.5 83 55.5 78 62 Z" />
          </g>
        </g>
      );
    case "sleep":
      return (
        <g fill="none" strokeLinecap="round">
          <g stroke={CYAN_HALO} strokeWidth="8" opacity="0.28">
            <path d="M41 56 Q51 65 61 56" />
            <path d="M79 56 Q89 65 99 56" />
          </g>
          <g stroke={INK} strokeWidth="4.2">
            <path d="M41 56 Q51 65 61 56" />
            <path d="M79 56 Q89 65 99 56" />
          </g>
        </g>
      );
    case "star":
      return (
        <g className="aant-twinkle">
          <Star4 cx={51} cy={57} r={10.5} />
          <Star4 cx={89} cy={57} r={10.5} />
        </g>
      );
    case "neutral":
    case "question":
      return (
        <g className="aant-blink">
          <rect x="46.4" y="46.4" width="9.4" height="20.2" rx="4.7" fill={CYAN_HALO} opacity="0.28" />
          <rect x="84.2" y="46.4" width="9.4" height="20.2" rx="4.7" fill={CYAN_HALO} opacity="0.28" />
          <rect x="48" y="48" width="6.2" height="17" rx="3.1" fill={INK} />
          <rect x="85.8" y="48" width="6.2" height="17" rx="3.1" fill={INK} />
        </g>
      );
    default: {
      const _exhaustive: never = mood;
      return _exhaustive;
    }
  }
}

function Mark({ mood }: { mood: Mood }) {
  switch (mood) {
    case "happy":
    case "work":
      return (
        <g stroke={CYAN_SOFT} strokeWidth="3.2" strokeLinecap="round" className="aant-burst">
          <path d="M119 14 L125 5" />
          <path d="M126 22 L136 16" />
          <path d="M128 32 L138 31" />
        </g>
      );
    case "sleep":
      return (
        <g fill={CYAN_SOFT} fontFamily="system-ui, sans-serif" fontWeight="700">
          <text x="114" y="23" fontSize="14" className="aant-z1">
            z
          </text>
          <text x="125" y="13" fontSize="18" className="aant-z2">
            Z
          </text>
        </g>
      );
    case "question":
      return (
        <g className="aant-q-bob">
          <text x="120" y="27" fill={CYAN_HALO} opacity="0.35" fontSize="26" fontWeight="700" fontFamily="system-ui, sans-serif">
            ?
          </text>
          <text x="120" y="27" fill={CYAN_SOFT} fontSize="24" fontWeight="700" fontFamily="system-ui, sans-serif">
            ?
          </text>
        </g>
      );
    case "neutral":
    case "star":
      return null;
    default: {
      const _exhaustive: never = mood;
      return _exhaustive;
    }
  }
}

function CelestialHalo({ id }: { id: string }) {
  return (
    <g>
      <path d="M4 50 A66 66 0 0 1 136 50" fill="none" stroke={`url(#arc${id})`} strokeWidth="1.5" strokeLinecap="round" />
      <g className="aant-twinkle">
        <Star4 cx={70} cy={-16} r={12.5} />
      </g>
      <path d="M6 42 A8.5 8.5 0 1 1 6 58 A6.2 6.2 0 1 0 6 42 Z" fill={INK} />
      <path d="M134 42 A8.5 8.5 0 1 0 134 58 A6.2 6.2 0 1 1 134 42 Z" fill={INK} />
      <circle cx="32" cy="-2" r="1.3" fill={CYAN_SOFT} opacity="0.85" />
      <circle cx="52" cy="-16" r="1.1" fill={INK} opacity="0.75" />
      <circle cx="90" cy="-14" r="1.2" fill={CYAN_SOFT} opacity="0.8" />
      <circle cx="110" cy="0" r="1.4" fill={INK} opacity="0.7" />
      <circle cx="18" cy="20" r="1" fill={CYAN_SOFT} opacity="0.6" />
      <circle cx="122" cy="22" r="1" fill={CYAN_SOFT} opacity="0.6" />
    </g>
  );
}

function Tentacle({ id, right = false }: { id: string; right?: boolean }) {
  return (
    <g transform={right ? "translate(140 0) scale(-1 1)" : undefined}>
      <g className="aant-sway-l" fill="none" strokeLinecap="round">
        <path d={CURL} stroke="#02477d" strokeWidth="12.8" />
        <path d={CURL} stroke={`url(#tn${id})`} strokeWidth="11.6" />
        <path d="M53 98 C50 114 38 126 25 124 C17 122 12 117 12 111" stroke="#bafaff" opacity="0.7" strokeWidth="1.35" />
        <path d="M48 99 C44 115 31 120 23 117 C17 114 17 106 23 104" stroke={`url(#shine${id})`} opacity="0.76" strokeWidth="1.1" />
      </g>
    </g>
  );
}

type Props = {
  mood?: Mood;
  face?: boolean;
  halo?: boolean;
  mark?: boolean;
  size?: number;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function AantBot({
  mood = "happy",
  face = false,
  halo = false,
  mark = true,
  size = 120,
  glow = true,
  className = "",
  style,
}: Props) {
  const id = useId().replace(/:/g, "");
  const viewBox = face ? "14 10 112 92" : halo ? "-14 -34 168 172" : "0 0 144 134";
  const [w, h] = face ? [112, 92] : halo ? [168, 172] : [144, 134];

  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={(size * h) / w}
      aria-hidden
      shapeRendering="geometricPrecision"
      className={className}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <radialGradient id={`au${id}`} cx="0.5" cy="0.54" r="0.52">
          <stop offset="0" stopColor="#1fd1ff" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#0a7cff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#040c1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sh${id}`} x1="0.3" y1="0" x2="0.63" y2="1">
          <stop offset="0" stopColor="#ccfcff" />
          <stop offset="0.13" stopColor="#44dcfb" />
          <stop offset="0.29" stopColor="#099ad5" />
          <stop offset="0.64" stopColor="#0363aa" />
          <stop offset="0.86" stopColor="#07bfe3" />
          <stop offset="1" stopColor="#62f7f2" />
        </linearGradient>
        <linearGradient id={`rim${id}`} x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#e6ffff" />
          <stop offset="0.43" stopColor="#32cbef" />
          <stop offset="0.69" stopColor="#087daf" />
          <stop offset="1" stopColor="#b7fffa" />
        </linearGradient>
        <linearGradient id={`shine${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0feff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#78f1fa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`tn${id}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#054480" />
          <stop offset="0.54" stopColor="#078ed4" />
          <stop offset="0.87" stopColor="#28e2ee" />
          <stop offset="1" stopColor="#a3fbfa" />
        </linearGradient>
        <linearGradient id={`sc${id}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#020711" />
          <stop offset="0.64" stopColor="#02162a" />
          <stop offset="1" stopColor="#09404d" />
        </linearGradient>
        <radialGradient id={`ch${id}`} cx="0.5" cy="1" r="0.63">
          <stop offset="0" stopColor="#38ffe8" stopOpacity="0.68" />
          <stop offset="0.45" stopColor="#19fbec" stopOpacity="0.22" />
          <stop offset="1" stopColor="#030a1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`gl${id}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="0.45" stopColor="#9efbff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`arc${id}`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#22d3ff" stopOpacity="0.15" />
          <stop offset="0.22" stopColor="#72f6ff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.78" stopColor="#72f6ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#22d3ff" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {glow && !face && <circle cx="70" cy="64" r="78" fill={`url(#au${id})`} />}

      {halo && !face && <CelestialHalo id={id} />}

      {!face && (
        <g>
          <path d="M62 91 H78 V111 C78 117 75 120 70 120 C65 120 62 117 62 111Z" fill={`url(#tn${id})`} stroke={`url(#rim${id})`} strokeWidth="0.7" />
          <path d="M65 98 V110 Q65 115 69 117" stroke={`url(#shine${id})`} strokeWidth="1" fill="none" />
          <Tentacle id={id} />
          <Tentacle id={id} right />
        </g>
      )}

      <path d={SHELL} fill={`url(#sh${id})`} stroke={`url(#rim${id})`} strokeWidth="1.2" />
      <path d="M42 19 C26 25 20 43 19 60 M98 20 C109 24 116 36 119 48" fill="none" stroke={`url(#shine${id})`} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M23 74 C30 91 48 95 70 95 C92 95 110 91 117 74" fill="none" stroke="#93fff6" strokeWidth="1.25" opacity="0.5" />

      <path d="M47 16 Q49 23 55 24 H85 Q91 23 93 16" fill="none" stroke="#03192c" strokeWidth="1.5" />
      <path d="M51 14 Q70 10 89 14 L86 20 Q70 22 54 20Z" fill={`url(#tn${id})`} stroke={`url(#rim${id})`} strokeWidth="0.85" />
      <path d="M53 14.5 Q70 12 87 14.5" fill="none" stroke="#e4feff" strokeWidth="0.8" strokeLinecap="round" />

      <path d={SCREEN} fill={`url(#sc${id})`} stroke="#022541" strokeWidth="1.45" />
      <path d={SCREEN} fill={`url(#ch${id})`} />
      <path d="M50 30 Q70 28 90 30 C105 32 113 42 114 56" fill="none" stroke="#05547a" strokeWidth="0.8" />
      <path d="M27 67 C29 79 40 85 51 88 Q70 90 89 88 C100 85 110 79 113 67" fill="none" stroke="#a3fcff" strokeWidth="0.7" opacity="0.49" />
      <path d="M33 47 Q36 36 52 33 Q69 31 84 33 Q66 41 33 47Z" fill={`url(#gl${id})`} />

      {SCREEN_STARS.map(([cx, cy, r, opacity]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} opacity={opacity} fill="#9dedf7" />
      ))}

      <Face mood={mood} />

      {!face && mark && <Mark mood={mood} />}

      {!face && mood === "work" && (
        <g>
          <path
            d="M78 112 L88 80 H135 L125 112 Z"
            fill="#051329"
            stroke="#8efaff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 106 L91 84 H129 L122 106 Z"
            fill="#1fd1ff"
            className="aant-screen-glow"
            opacity="0.22"
          />
          <path d="M70 112 H127" stroke="#8efaff" strokeWidth="3" strokeLinecap="round" />
          <Star4 cx={106.5} cy={96} r={6.5} />
        </g>
      )}
    </svg>
  );
}

export function BotAvatar({ size = 32, mood = "happy", className = "" }: { size?: number; mood?: Mood; className?: string }) {
  return (
    <span
      className={`inline-flex flex-none items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#0c3866,#040d21)] ring-1 ring-aant/45 shadow-[0_0_16px_-4px_rgba(31,209,255,.55)] ${className}`}
      style={{ width: size, height: size }}
    >
      <AantBot face mood={mood} glow={false} size={size * 0.78} />
    </span>
  );
}

export function Mascot({ size = 112, mood = "happy", halo = true }: { size?: number; mood?: Mood; halo?: boolean }) {
  return (
    <span className="relative inline-flex flex-col items-center">
      <AantBot mood={mood} halo={halo} mark={false} size={size} className="aant-hop" />
      <span className="-mt-1 h-2.5 w-[78%] rounded-full bg-aant/55 blur-md" />
    </span>
  );
}

const ROSTER: readonly Mood[] = ["happy", "neutral", "sleep", "question", "star", "work"];

export function BotCharacters() {
  return (
    <div aria-hidden="true" className="aant-bot-roster">
      {ROSTER.map((mood, i) => (
        <div key={mood} className="aant-bot-pose" style={{ "--phase": `${i * -0.83}s` } as CSSProperties}>
          <AantBot mood={mood} size={126} glow={false} />
        </div>
      ))}
    </div>
  );
}
