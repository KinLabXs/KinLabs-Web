import type { Dictionary } from "@/i18n/dictionaries/es";

// Moon-phase glyph per step: new → waxing → full → waning, echoing the brand orbit.
const PHASE = [
  "transparent",
  "linear-gradient(90deg,transparent 50%,#f4f4f1 50%)",
  "#f4f4f1",
  "linear-gradient(90deg,#f4f4f1 50%,transparent 50%)",
];

export function MethodSteps({ title, steps }: { title: string; steps: Dictionary["method"] }) {
  return (
    <section className="gutter flex flex-col gap-10 py-[clamp(100px,12vw,160px)]">
      <h2 data-split className="headline m-0 max-w-[720px] text-[clamp(32px,4vw,56px)] leading-[1.05]">
        {title}
      </h2>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4 p-0">
        {steps.map((s, i) => (
          <li key={s.t} data-reveal className="card flex flex-col gap-10 p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-dim">0{i + 1}</span>
              <span className="size-7 rounded-full border-2 border-paper" style={{ background: PHASE[i] }} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-xl font-normal">{s.t}</h3>
              <p className="m-0 text-sm leading-normal font-light text-dim">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
