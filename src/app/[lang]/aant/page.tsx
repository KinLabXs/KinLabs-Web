import { AppDemo } from "@/features/aant/AppDemo";
import { asset } from "@/image-loader";
import { AantBot, BotCharacters } from "@/features/aant/Bots";
import { FeatureMock } from "@/features/aant/FeatureMock";
import "@/features/aant/hero.css";
import { JobTabs } from "@/features/aant/JobTabs";
import { VideoBand } from "@/features/aant/VideoBand";
import { Viz } from "@/features/viz/Viz";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/site";

export default async function AantPage() {
  const { aant } = await getDictionary();
  const mail = `mailto:${site.email}?subject=Aant`;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="aant-title" className="gutter aant-hero">
        <div className="aant-hero-copy">
          <h1 id="aant-title" className="headline aant-hero-title">
            {aant.hero.meet}{" "}
            <span className="aant-hero-lockup">
              <AantBot mood="happy" mark={false} glow={false} size={64} className="aant-hero-character" />{" "}
              Aant
            </span>
          </h1>
          <p data-aant-intro className="aant-hero-description">{aant.line}</p>
          <div data-aant-intro className="aant-hero-actions">
            <a href={mail} className="btn-solid">
              {aant.hero.cta}
            </a>
            <a href="#demo" className="btn-outline aant-hero-demo-link">
              <svg aria-hidden viewBox="0 0 16 16" width="13" height="13" fill="currentColor">
                <path d="M5.5 3.3a.5.5 0 0 0-.8.4v8.6a.5.5 0 0 0 .8.4l6.3-4.3a.5.5 0 0 0 0-.8L5.5 3.3Z" />
              </svg>
              {aant.hero.demo}
            </a>
          </div>
        </div>
        <div className="aant-hero-preview">
          <AppDemo copy={aant.app} />
        </div>
      </section>

      {/* Teammates */}
      <section className="gutter py-[clamp(100px,12vw,160px)]">
        <div className="grid gap-8 lg:grid-cols-2">
          <h2 data-aant-split className="headline m-0 text-[clamp(36px,4.6vw,68px)] leading-[1]">
            {aant.team.title}
          </h2>
          <div data-aant-reveal className="flex flex-col gap-4 text-[17px] leading-relaxed font-light text-muted">
            <p className="m-0">{aant.team.p1}</p>
            <p className="m-0">{aant.team.p2}</p>
          </div>
        </div>
        <div className="mt-[clamp(56px,7vw,96px)]">
          <BotCharacters />
        </div>
      </section>

      {/* Product recording */}
      <section id="demo" className="gutter scroll-mt-24">
        <VideoBand src={asset("/video/aant-demo.mp4")} poster={asset("/video/aant-demo-poster.jpg")} copy={aant.video} />
      </section>

      {/* Features 2×2 */}
      <section className="gutter py-[clamp(80px,10vw,144px)]">
        <div className="mx-auto mb-10 max-w-[680px] border-t border-white/8 pt-8 text-center md:mb-14">
          <h2 data-aant-split className="m-0 text-[clamp(30px,4vw,48px)] leading-[1.08] font-normal tracking-[-0.045em] text-balance">
            {aant.features.title}
          </h2>
          <p data-aant-reveal className="mt-4 mb-0 text-[17px] leading-relaxed text-[#c4c4c0]">
            {aant.features.sub}
          </p>
        </div>
        <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-2 md:gap-8">
          {aant.features.items.map((f) => (
            <article key={f.t} data-aant-reveal className="flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-[24px] bg-[#191919] px-5 pt-6 sm:px-8 sm:pt-8 md:gap-12">
              <div>
                <h3 className="m-0 text-[21px] leading-snug font-normal tracking-tight">{f.t}</h3>
                <p className="mt-2 mb-0 text-[16px] leading-relaxed text-[#c4c4c0]">{f.d}</p>
              </div>
              <FeatureMock kind={f.mock} aant={aant} />
            </article>
          ))}
        </div>
      </section>

      {/* Jobs */}
      <section className="gutter pb-[clamp(100px,12vw,160px)]">
        <JobTabs jobs={aant.jobs} placeholder={aant.app.placeholder} />
      </section>

      {/* FAQs */}
      <section className="gutter grid gap-10 border-t border-line py-[clamp(80px,10vw,140px)] lg:grid-cols-2">
        <h2 data-aant-split className="headline m-0 text-[clamp(36px,4.6vw,68px)]">
          {aant.faq.title}
        </h2>
        <div className="flex flex-col">
          {aant.faq.items.map((f, i) => (
            <details key={f.q} data-aant-reveal open={i === 0} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] text-paper">
                {f.q}
                <span className="text-xl text-dim transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 mb-0 max-w-[560px] text-[15px] leading-relaxed font-light text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing CTA under the moon orbit */}
      <section className="relative h-[86vh] min-h-[560px] overflow-hidden border-t border-aant/15 bg-[radial-gradient(85%_60%_at_50%_10%,rgba(31,209,255,0.12)_0%,transparent_70%)]">
        <Viz kind="luna-c" className="absolute inset-x-0 top-0 block h-[68%] w-full" />
        <div data-aant-reveal className="absolute inset-x-0 bottom-[clamp(48px,9vh,96px)] flex flex-col items-center gap-5 px-5 text-center">
          <h2 className="headline m-0 text-[clamp(44px,6.4vw,96px)] leading-none">{aant.final.title}</h2>
          <p className="m-0 text-[17px] font-light text-muted">{aant.final.sub}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href={mail} className="btn-solid">
              {aant.hero.cta}
            </a>
            <a href="#demo" className="btn-outline">
              ▶ {aant.hero.demo}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
