import Image from "next/image";
import Link from "next/link";
import { Mockup } from "@/features/mockups/Mockup";
import type { Dictionary } from "@/i18n/dictionaries/es";

type Project = Dictionary["projects"][number];

/** Visual-first project tile: photo when we have one, otherwise its product mockup. */
export function ProjectCard({ p, href, labels }: { p: Project; href: string; labels: Dictionary["mock"] }) {
  return (
    <Link href={href} data-reveal className="group flex flex-col gap-4">
      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3] rounded-[18px] border border-line bg-[#0b0b0b] transition-colors group-hover:border-white/25">
        {p.image ? (
          <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-[8%] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <Mockup kind={p.mock} labels={labels} items={p.points} className="w-full max-w-[420px]" />
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="m-0 text-xl font-normal">{p.name}</h3>
        <span className="font-mono text-[11px] tracking-[.1em] whitespace-nowrap text-dim uppercase">{p.status}</span>
      </div>
      <p className="-mt-2 mb-0 text-sm font-light text-dim">{p.client}</p>
    </Link>
  );
}
