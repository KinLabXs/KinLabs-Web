import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { AantBot } from "./Bots";

type Aant = Dictionary["aant"];
type Kind = Aant["features"]["items"][number]["mock"];

const Panel = ({ children }: { children: ReactNode }) => (
  <div className="min-w-0 rounded-t-2xl border border-b-0 border-white/8 bg-[#111111] p-3 sm:p-4">
    {children}
  </div>
);

export function FeatureMock({ kind, aant }: { kind: Kind; aant: Aant }) {
  const m = aant.features.mock;

  switch (kind) {
    case "bots":
      return (
        <Panel>
          <div className="grid grid-cols-5 items-start gap-1 text-center sm:gap-3">
            <div className="flex flex-col items-center gap-1">
              <AantBot face size={34} glow={false} className="h-8 w-full max-w-11 grayscale" />
              <span className="text-[11px] text-paper">Aant</span>
              <span className="-mt-1 text-[9px] text-faint">{aant.app.main}</span>
            </div>
            {(["star", "work", "question"] as const).map((mood, i) => (
              <div
                key={mood}
                className="mock-chip flex min-w-0 flex-col items-center gap-1"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <AantBot mood={mood} face size={34} glow={false} className="h-8 w-full max-w-11 grayscale" />
                <span className="text-[9px] text-faint">{aant.app.specialist}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1">
              <span className="flex size-8 items-center justify-center rounded-full border border-dashed border-white/20 text-faint">+</span>
              <span className="text-[9px] text-faint">{aant.app.addBot}</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/8 bg-[#202020] px-3 py-2 text-[12px] text-[#d6d6d3]">
            <AantBot face size={18} mood="star" glow={false} className="shrink-0 grayscale" />
            <span>
              Aant {m.assigned} <span className="text-paper">{aant.app.specialist}</span>
            </span>
          </div>
        </Panel>
      );

    case "routines":
      return (
        <Panel>
          <p className="mb-3 flex items-center justify-between text-[13px] text-paper">
            {aant.app.routines}
            <span className="rounded-full bg-white/12 px-2 text-[10px] text-paper">{m.routines.length}</span>
          </p>
          <div className="divide-y divide-white/6 rounded-lg border border-white/6 bg-[#171717]">
            {m.routines.map((r, i) => (
              <div key={r.t} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div>
                  <p className="m-0 text-[13px] text-paper">{r.t}</p>
                  <p className="m-0 font-mono text-[10px] text-faint">{r.w}</p>
                </div>
                <span className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${i < 2 ? "bg-[#9cccaf]" : "bg-white/15"}`}>
                  <span className={`absolute top-0.5 size-3 rounded-full bg-[#181818] transition-all ${i < 2 ? "left-3.5" : "left-0.5 bg-white"}`} />
                </span>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "connectors":
      return (
        <Panel>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {m.connectors.map((c, i) => (
              <div
                key={c}
                className="mock-chip flex flex-col gap-2 rounded-lg border border-white/8 bg-[#171717] p-2.5 transition-colors hover:border-white/20"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <span className="size-5 rounded-md bg-white/10 ring-1 ring-white/12" />
                <span className="truncate text-[11px] text-[#d6d6d3]">{c}</span>
                <span className="text-[9px] text-[#9cccaf]">● {m.connected}</span>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "modes":
      return (
        <Panel>
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#1d1d1d] p-2">
            <span className="text-faint">+</span>
            <span className="min-w-0 flex-1 truncate text-[12px] text-faint">{aant.app.placeholder}</span>
            <div className="relative flex rounded-full border border-white/10 p-0.5 text-[11px]">
              <span className="mode-thumb absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-white/12" />
              <span className="relative px-2.5 py-1 text-paper">☾ {aant.app.luna}</span>
              <span className="relative px-2.5 py-1 text-paper">☀ {aant.app.sol}</span>
            </div>
            <span className="flex size-8 items-center justify-center rounded-full bg-paper font-semibold text-[#181818]">↑</span>
          </div>
          <div className="mt-4 flex justify-center gap-10 text-[34px] leading-none">
            <span className="mode-moon grayscale">☾</span>
            <span className="mode-sun grayscale">☀</span>
          </div>
        </Panel>
      );

    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}
