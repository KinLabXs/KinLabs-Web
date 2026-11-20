import type { ReactNode } from "react";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/es";

export type MockKind = "platform" | "modules" | "chat" | "vision" | "metrics" | "data" | "terminal" | "health";
type Labels = Dictionary["mock"];

/** macOS-style window chrome used by every product mockup. */
export function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-white/8 bg-[#1a1a1a] shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] ${className}`}>
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-dim">{title}</span>
      </div>
      <div className="px-5 pt-2 pb-5">{children}</div>
    </div>
  );
}

const Pill = ({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "amber" }) => (
  <span
    className={`rounded-full border px-2 py-0.5 text-[11px] whitespace-nowrap ${
      tone === "green" ? "border-[#2f7d60] text-[#6bd5ad]" : "border-[#8a6a2a] text-[#e8b65a]"
    }`}
  >
    {children}
  </span>
);

const Bar = ({ w, o = 0.18 }: { w: string; o?: number }) => (
  <span className="block h-2 rounded-full" style={{ width: w, background: `rgba(255,255,255,${o})` }} />
);

/** Small rounded app icon, like the floating tiles on x.ai. */
export function AppTile({ kind, className = "" }: { kind: "logo" | "aant"; className?: string }) {
  return (
    <div className={`flex size-[72px] items-center justify-center rounded-[20px] border border-white/10 bg-gradient-to-b from-[#2a2a2a] to-[#111] shadow-[0_20px_50px_-10px_rgba(0,0,0,.9)] ${className}`}>
      {kind === "logo" ? (
        <Image src="/kinlabs.png" alt="" width={44} height={44} className="mix-blend-lighten" />
      ) : (
        <span className="size-9 rounded-full bg-paper shadow-[inset_-12px_0_0_#151515]" />
      )}
    </div>
  );
}

export function Mockup({ kind, labels, items = [], className = "" }: { kind: MockKind; labels: Labels; items?: string[]; className?: string }) {
  switch (kind) {
    case "platform":
      return (
        <Window title="panel.kinlabs.ai" className={className}>
          <p className="mb-3 text-[15px] text-paper">{labels.modules}</p>
          <div className="divide-y divide-white/6 rounded-lg border border-white/6 bg-[#141414]">
            {items.slice(0, 3).map((it, i) => (
              <div key={it} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm text-paper">{it}</p>
                  <p className="font-mono text-[11px] text-faint">/mod-{String(i + 1).padStart(2, "0")}••••</p>
                </div>
                <Pill>{labels.active}</Pill>
              </div>
            ))}
          </div>
        </Window>
      );

    case "modules":
      return (
        <Window title="idiomas.ugto" className={className}>
          <div className="grid grid-cols-2 gap-2">
            {items.slice(0, 8).map((it, i) => (
              <div key={it} className="mock-chip flex items-center gap-2 rounded-lg border border-white/8 bg-[#141414] px-3 py-2.5 text-xs text-[#c9c9c5]" style={{ animationDelay: `${i * 0.35}s` }}>
                <span className="size-1.5 flex-none rounded-full bg-[#6bd5ad]" />
                <span className="truncate">{it}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end">
            <Pill tone="amber">{labels.building}</Pill>
          </div>
        </Window>
      );

    case "chat":
      return (
        <Window title="aant" className={className}>
          <div className="flex flex-col gap-3">
            <div className="ml-auto flex w-[70%] flex-col gap-2 rounded-2xl bg-[#262626] px-4 py-3">
              <Bar w="100%" o={0.22} />
              <Bar w="60%" o={0.22} />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="size-5 rounded-full bg-paper shadow-[inset_-6px_0_0_#1a1a1a]" />
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="mock-dot size-1.5 rounded-full bg-[#4a8cff]" style={{ animationDelay: `${i * 0.18}s` }} />
                ))}
              </span>
              <span className="text-xs text-dim">{labels.thinking}</span>
            </div>
          </div>
        </Window>
      );

    case "vision":
      return (
        <Window title="scan.jpg" className={className}>
          <div className="hatch relative aspect-[4/3] overflow-hidden rounded-lg border border-white/8 bg-[#141414] p-4">
            <div className="flex flex-col gap-2.5">
              <Bar w="45%" o={0.3} />
              <Bar w="80%" />
              <Bar w="70%" />
              <Bar w="55%" />
              <Bar w="75%" />
            </div>
            <span className="absolute top-[10%] left-[3%] h-[16%] w-[50%] rounded border border-[#6bd5ad]/70" />
            <span className="absolute top-[42%] left-[3%] h-[30%] w-[82%] rounded border border-[#6bd5ad]/40" />
            <span className="mock-scan absolute inset-x-0 h-px bg-[#6bd5ad] shadow-[0_0_12px_2px_rgba(107,213,173,.6)]" />
          </div>
          <p className="mt-3 font-mono text-[11px] text-dim">4 {labels.detected}</p>
        </Window>
      );

    case "metrics": {
      const rows = [
        { k: "Dice", a: "88%", b: "81%", best: "a" },
        { k: "IoU", a: "84%", b: "77%", best: "a" },
        { k: "Precision", a: "79%", b: "86%", best: "b" },
      ];
      return (
        <Window title="eval · BBBC038" className={className}>
          <p className="mb-3 text-[15px] text-paper">{labels.validation}</p>
          <div className="flex flex-col gap-3.5">
            {rows.map((r) => (
              <div key={r.k} className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] text-dim">{r.k}</span>
                {(["a", "b"] as const).map((m) => (
                  <div key={m} className="flex items-center gap-2">
                    <span className="w-[74px] flex-none text-[11px] text-[#c9c9c5]">{m === "a" ? "U-Net" : "Mamba"}</span>
                    <span className="mock-grow block h-1.5 rounded-full" style={{ width: r[m], background: r.best === m ? "#f4f4f1" : "rgba(255,255,255,.22)" }} />
                    {r.best === m && <span className="text-[10px] text-[#6bd5ad]">{labels.winner}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Window>
      );
    }

    case "data":
      return (
        <Window title="registros.csv" className={className}>
          <p className="mb-3 text-[15px] text-paper">{labels.records}</p>
          <div className="divide-y divide-white/6 rounded-lg border border-white/6 bg-[#141414] font-mono text-[11px]">
            {["#0412  León · 2026-07", "#0413  Silao · 2026-07", "#0412  León · 2026-07", "#0418  Irapuato · 2026-08"].map((r, i) => (
              <div key={i} className={`flex items-center justify-between px-4 py-2.5 ${i === 2 ? "mock-strike text-faint" : "text-[#c9c9c5]"}`}>
                <span>{r}</span>
                {i === 2 && <span className="text-[#e8b65a]">{labels.duplicate}</span>}
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end">
            <Pill>3 {labels.merged}</Pill>
          </div>
        </Window>
      );

    case "terminal":
      return (
        <Window title="~/expedientes" className={className}>
          <div className="flex flex-col gap-1.5 rounded-lg bg-[#0e0e0e] p-4 font-mono text-[12px] leading-relaxed">
            {[
              ["$", "medscan scan ./fotos", "text-paper"],
              ["✓", "clean · deskew · contrast", "text-[#6bd5ad]"],
              ["✓", "extract · fields → json", "text-[#6bd5ad]"],
              ["→", "saved ./db/local.sqlite", "text-[#4a8cff]"],
            ].map(([p, t, c], i) => (
              <p key={t} className="mock-line m-0 flex gap-2" style={{ animationDelay: `${i * 0.6}s` }}>
                <span className={c}>{p}</span>
                <span className="text-[#c9c9c5]">{t}</span>
              </p>
            ))}
          </div>
        </Window>
      );

    case "health":
      return (
        <Window title="seguimiento" className={className}>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-lg border border-white/6 bg-[#141414] px-4 py-3">
              <span className="size-8 flex-none rounded-full bg-[#2a2a2a]" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Bar w="50%" o={0.35} />
                <Bar w="30%" />
              </div>
              <Pill>{labels.active}</Pill>
            </div>
            {[78, 52, 90].map((w, i) => (
              <div key={i} className="h-1.5 overflow-hidden rounded-full bg-white/8">
                <span className="mock-grow block h-full rounded-full bg-paper/70" style={{ width: `${w}%` }} />
              </div>
            ))}
            <div className="mr-auto flex w-[65%] flex-col gap-2 rounded-2xl bg-[#262626] px-4 py-3">
              <Bar w="100%" o={0.22} />
              <Bar w="70%" o={0.22} />
            </div>
          </div>
        </Window>
      );
  }
}
