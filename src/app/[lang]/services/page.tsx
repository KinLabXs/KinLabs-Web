import { MediaBand } from "@/components/sections/MediaBand";
import { MethodSteps } from "@/components/sections/MethodSteps";
import { Mockup } from "@/features/mockups/Mockup";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/site";

export default async function ServicesPage() {
  const { servicesPage, services, mock, method, home, nav } = await getDictionary();

  return (
    <>
      <section className="gutter pt-[clamp(140px,22vh,240px)] pb-[clamp(40px,6vw,80px)]">
        <h1 data-intro className="headline m-0 max-w-[900px] text-[clamp(48px,8vw,124px)]">
          {servicesPage.title}
        </h1>
        <p data-intro className="mt-6 mb-0 max-w-[520px] text-[17px] leading-relaxed font-light text-muted">
          {servicesPage.sub}
        </p>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className="gutter scroll-mt-24 border-t border-line py-[clamp(72px,10vw,140px)]">
          <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-last" : ""}`}>
            <div data-reveal className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[24px] border border-line bg-[radial-gradient(ellipse_at_center,#161616_0%,#050505_70%)] p-[8%]">
              <div className="float w-full max-w-[440px]" style={{ animationDelay: `${i * -1.7}s` }}>
                <Mockup kind={s.mock} labels={mock} items={s.points} />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <span data-reveal className="font-mono text-xs text-dim">0{i + 1}</span>
              <h2 data-split className="headline m-0 text-[clamp(36px,4.6vw,68px)] leading-[1]">
                {s.t}
              </h2>
              <p data-reveal className="m-0 max-w-[460px] text-[17px] leading-relaxed font-light text-muted">
                {s.d}
              </p>
              <ul className="m-0 flex list-none flex-col gap-0 p-0">
                {s.points.map((pt) => (
                  <li key={pt} data-reveal className="flex items-center gap-3 border-t border-line py-3.5 text-[15px] text-[#d6d6d2]">
                    <span className="size-1.5 rounded-full bg-paper" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <MethodSteps title={home.methodTitle} steps={method} />

      <MediaBand
        src="/images/rotary/presentacion-servicios.jpg"
        alt=""
        title={home.ctaTitle}
        titleClass="text-[clamp(32px,4.4vw,64px)] leading-[1.02]"
        sub={home.ctaSub}
        cta={{ href: `mailto:${site.email}`, label: `${nav.contact} →`, external: true }}
      />
    </>
  );
}
