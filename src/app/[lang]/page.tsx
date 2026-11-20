import Image from "next/image";
import Link from "next/link";
import { FloatingCards } from "@/components/sections/FloatingCards";
import { MediaBand } from "@/components/sections/MediaBand";
import { MethodSteps } from "@/components/sections/MethodSteps";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Hero } from "@/features/hero/Hero";
import { HeroTitle } from "@/features/hero/HeroTitle";
import { Mockup } from "@/features/mockups/Mockup";
import { Viz } from "@/features/viz/Viz";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/site";

export default async function HomePage() {
  const lang = await getLocale();
  const { home, aant, services, projects, method, mock, common, nav } = await getDictionary();
  const base = `/${lang}`;
  const [featured, ...others] = projects;

  return (
    <>
      <Hero
        mode="ciclo"
        className="h-[100svh] min-h-[620px]"
        smoke={false}
        heading={<HeroTitle lead={home.heroLead} words={home.heroWords} className="text-[clamp(44px,7vw,108px)]" />}
        sub={home.heroSub}
        aside={
          <div data-intro className="absolute right-[clamp(20px,4vw,48px)] hidden sm:block bottom-[clamp(48px,9vh,96px)] font-mono text-[11px] tracking-[.16em] text-faint [writing-mode:vertical-rl]">
            {common.scroll}
          </div>
        }
      />

      <PartnerStrip title={home.partnersTitle} />

      <section className="gutter flex justify-center py-[clamp(80px,12vw,180px)]">
        <p data-scrub-words className="headline m-0 max-w-[1100px] text-center text-[clamp(28px,4.2vw,62px)] leading-[1.1] tracking-[-.03em]">
          {home.statement}
        </p>
      </section>

      {/* What we build: floating product cards (x.ai startups) */}
      <section className="gutter grid items-center gap-12 pb-[clamp(60px,8vw,120px)] lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col items-start gap-6">
          <span data-type className="eyebrow">{home.buildEyebrow}</span>
          <h2 data-split className="headline m-0 text-[clamp(40px,5.4vw,80px)]">
            {home.buildTitle}
          </h2>
          <p data-reveal className="m-0 max-w-[440px] text-[17px] leading-relaxed font-light text-muted">
            {home.buildSub}
          </p>
          <Link data-reveal href={`${base}/services`} className="btn-solid">
            {nav.allServices} →
          </Link>
        </div>
        <FloatingCards labels={mock} modules={featured.points} />
      </section>

      {/* Services bento: one mockup per area */}
      <section id="services" className="gutter grid grid-cols-1 gap-4 pb-[clamp(100px,12vw,160px)] md:grid-cols-6">
        {services.map((s, i) => (
          <Link
            key={s.id}
            href={`${base}/services#${s.id}`}
            data-reveal
            className={`card group flex flex-col justify-between gap-8 rounded-[20px] p-6 ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
          >
            <div className="flex flex-1 items-center justify-center py-4 transition-transform duration-700 ease-out group-hover:-translate-y-1">
              <Mockup kind={s.mock} labels={mock} items={s.points} className="w-full max-w-[400px]" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="m-0 text-xl font-normal">{s.t}</h3>
              <p className="m-0 text-sm font-light text-dim">{s.d}</p>
            </div>
          </Link>
        ))}
      </section>

      <MediaBand
        src={featured.image!}
        alt={featured.gallery?.[0].alt ?? featured.name}
        eyebrow={home.featureEyebrow}
        title={home.featureTitle}
        sub={home.featureSub}
        cta={{ href: `${base}/projects/${featured.slug}`, label: `${common.viewProject} →` }}
      />

      {/* Photo strip: swipe on mobile, three-up grid on desktop. */}
      <section className="gutter -mt-px flex snap-x snap-mandatory gap-4 overflow-x-auto pt-[clamp(40px,6vw,80px)] [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible">
        {featured.gallery?.slice(1).map((g) => (
          <figure key={g.src} data-reveal className="group relative m-0 aspect-[4/5] w-[78%] flex-none snap-center overflow-hidden rounded-[18px] border border-line md:w-auto">
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 33vw, 80vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-4 pt-12 text-sm font-light text-[#d6d6d2]">{g.alt}</figcaption>
          </figure>
        ))}
      </section>

      <section className="gutter flex flex-col gap-10 py-[clamp(100px,12vw,160px)]">
        <div className="flex items-end justify-between gap-6">
          <h2 data-split className="headline m-0 text-[clamp(40px,5.4vw,80px)]">
            {home.projectsTitle}
          </h2>
          <Link href={`${base}/projects`} className="pb-2 text-sm whitespace-nowrap text-muted hover:text-white">
            {nav.allProjects} →
          </Link>
        </div>
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2">
          {others.map((p) => (
            <ProjectCard key={p.slug} p={p} href={`${base}/projects/${p.slug}`} labels={mock} />
          ))}
        </div>
      </section>

      <section className="relative h-[92vh] min-h-[560px] overflow-hidden border-y border-white/8">
        <Viz kind="luna-c" className="absolute inset-0 block size-full" />
        <div data-reveal className="absolute inset-x-0 bottom-[clamp(40px,8vh,80px)] flex flex-col items-center gap-4 px-5 text-center">
          <span data-type className="eyebrow">{home.productLabel}</span>
          <h2 className="headline m-0 text-[clamp(56px,9vw,140px)] leading-[.9] tracking-[-.045em]">Aant</h2>
          <p className="m-0 max-w-[440px] text-base leading-[1.55] font-light text-muted">{aant.line}</p>
          <Link href={`${base}/aant`} className="btn-solid mt-2">
            {nav.tryAant} →
          </Link>
        </div>
      </section>

      <MethodSteps title={home.methodTitle} steps={method} />

      <MediaBand
        src="/images/rotary/equipo-neuxora.jpg"
        alt={featured.gallery?.[3].alt ?? "Kin Labs"}
        title={home.ctaTitle}
        titleClass="text-[clamp(32px,4.4vw,64px)] leading-[1.02]"
        sub={home.ctaSub}
        cta={{ href: `mailto:${site.email}`, label: `${nav.contact} →`, external: true }}
      />
    </>
  );
}
