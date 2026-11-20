import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaBand } from "@/components/sections/MediaBand";
import { Mockup } from "@/features/mockups/Mockup";
import { Viz } from "@/features/viz/Viz";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { es } from "@/i18n/dictionaries/es";

// Slugs are shared across locales.
export function generateStaticParams() {
  return es.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { slug } = await params;
  const { projects } = await getDictionary();
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} — Kin Labs`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { slug } = await params;
  const lang = await getLocale();
  const { projects, mock, common } = await getDictionary();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const base = `/${lang}/projects`;

  return (
    <>
      {p.image ? (
        <MediaBand priority src={p.image} alt={p.gallery?.[0].alt ?? p.name} eyebrow={p.client} title={p.name} sub={p.status} />
      ) : (
        <section className="relative flex h-[100svh] min-h-[620px] items-center overflow-hidden">
          <Viz kind="sol-c" className="absolute inset-0 block size-full opacity-40" />
          <div className="gutter relative grid w-full items-center gap-12 pt-20 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <span data-intro className="eyebrow">{p.client}</span>
              <h1 data-intro className="headline m-0 text-[clamp(48px,7vw,108px)]">
                {p.name}
              </h1>
              <span data-intro className="font-mono text-xs tracking-[.1em] text-dim uppercase">{p.status}</span>
            </div>
            <div data-intro className="float mx-auto w-full max-w-[460px]" style={{ animationDuration: "9s" }}>
              <Mockup kind={p.mock} labels={mock} items={p.points} />
            </div>
          </div>
        </section>
      )}

      <section className="gutter grid gap-12 py-[clamp(100px,12vw,160px)] lg:grid-cols-[1.2fr_1fr]">
        <p data-scrub-words className="headline m-0 text-[clamp(26px,3.2vw,46px)] leading-[1.15] tracking-[-.025em]">
          {p.summary}
        </p>
        <ul className="m-0 flex list-none flex-col p-0">
          {p.points.map((pt, n) => (
            <li key={pt} data-reveal className="flex items-baseline gap-4 border-t border-line py-4 text-[15px] text-[#d6d6d2]">
              <span className="font-mono text-[11px] text-faint">{String(n + 1).padStart(2, "0")}</span>
              {pt}
            </li>
          ))}
          {p.repo && (
            <li data-reveal className="border-t border-line pt-6">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                {common.viewCode} ↗
              </a>
            </li>
          )}
        </ul>
      </section>

      {p.gallery && (
        <section className="gutter grid gap-4 pb-[clamp(100px,12vw,160px)] md:grid-cols-2">
          {p.gallery.slice(1).map((g, n) => (
            <figure key={g.src} data-reveal className={`group relative m-0 overflow-hidden rounded-[18px] ${n === 0 ? "aspect-[16/9] md:col-span-2" : "aspect-[4/3]"}`}>
              <Image src={g.src} alt={g.alt} fill sizes={n === 0 ? "100vw" : "50vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-5 pt-12 text-sm text-paper/90">{g.alt}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <Link href={`${base}/${next.slug}`} className="gutter group flex items-end justify-between gap-6 border-t border-line py-[clamp(56px,8vw,100px)]">
        <div className="flex flex-col gap-3">
          <span data-type className="eyebrow">{common.next}</span>
          <span className="headline text-[clamp(36px,5vw,72px)] transition-transform duration-500 group-hover:translate-x-2">{next.name}</span>
        </div>
        <span className="pb-3 text-2xl transition-transform duration-500 group-hover:translate-x-2">→</span>
      </Link>
    </>
  );
}
