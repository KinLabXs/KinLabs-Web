import Image from "next/image";
import { MediaBand } from "@/components/sections/MediaBand";
import { MethodSteps } from "@/components/sections/MethodSteps";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/site";

export default async function AboutPage() {
  const { about, home, method, nav } = await getDictionary();

  return (
    <>
      <MediaBand priority src="/images/rotary/equipo-neuxora.jpg" alt="" eyebrow={about.sub} title={about.title} />

      <section className="gutter grid gap-12 py-[clamp(100px,12vw,160px)] lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <span data-type className="eyebrow">{about.linesTitle}</span>
          {about.lines.map((l) => (
            <div key={l.t} data-reveal className="flex flex-col gap-2 border-t border-line pt-6">
              <h2 className="headline m-0 text-[clamp(32px,3.6vw,52px)] leading-none">{l.t}</h2>
              <p className="m-0 max-w-[420px] text-[15px] leading-relaxed font-light text-muted">{l.d}</p>
            </div>
          ))}
        </div>
        <figure data-reveal className="relative m-0 aspect-[4/3] overflow-hidden rounded-[18px]">
          <Image src="/images/rotary/presentacion-solucion.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </figure>
      </section>

      <section className="gutter pb-[clamp(60px,8vw,100px)]">
        <span data-type className="eyebrow">{about.principlesTitle}</span>
        <ol className="m-0 mt-8 flex list-none flex-col p-0">
          {about.principles.map((pr, i) => (
            <li key={pr} data-reveal className="flex items-baseline gap-6 border-t border-line py-6">
              <span className="font-mono text-xs text-faint">0{i + 1}</span>
              <span className="headline text-[clamp(28px,4vw,60px)] leading-[1.05]">{pr}</span>
            </li>
          ))}
        </ol>
      </section>

      <MethodSteps title={home.methodTitle} steps={method} />

      <PartnerStrip title={home.partnersTitle} />

      <MediaBand
        src="/images/rotary/presentacion-proyecto.jpg"
        alt=""
        title={home.ctaTitle}
        titleClass="text-[clamp(32px,4.4vw,64px)] leading-[1.02]"
        sub={home.ctaSub}
        cta={{ href: `mailto:${site.email}`, label: `${nav.contact} →`, external: true }}
      />
    </>
  );
}
