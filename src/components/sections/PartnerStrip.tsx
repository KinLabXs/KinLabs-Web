import Image from "next/image";
import { partners } from "@/site";

/** Muted monochrome partner row (x.ai "Top startups build with Grok" pattern). */
export function PartnerStrip({ title }: { title: string }) {
  return (
    <section className="gutter flex flex-col items-center gap-8 py-[clamp(56px,8vw,96px)]">
      <span data-reveal className="text-sm text-dim">
        {title}
      </span>
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-[clamp(32px,6vw,88px)] gap-y-8 p-0">
        {partners.map((p) => (
          <li key={p.name} data-reveal>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center opacity-50 grayscale transition-opacity duration-300 hover:opacity-100"
              aria-label={p.name}
            >
              {p.logo ? (
                <Image src={p.logo} alt={p.name} width={p.w} height={p.h} className="h-9 w-auto brightness-0 invert" />
              ) : (
                <span className="flex flex-col leading-none">
                  <span className="text-xl font-medium tracking-tight text-paper">{p.name}</span>
                  {p.tag && <span className="mt-1 font-mono text-[10px] tracking-[.16em] text-paper/70 uppercase">{p.tag}</span>}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
