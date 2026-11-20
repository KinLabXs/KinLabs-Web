import type { ReactNode } from "react";
import { FluidSmoke } from "@/features/fluid/FluidSmoke";
import { Viz } from "@/features/viz/Viz";
import type { OrbitMode } from "@/features/viz/draw";

type Props = {
  mode: OrbitMode;
  title?: ReactNode;
  /** Replaces the default <h1> (e.g. the animated HeroTitle). */
  heading?: ReactNode;
  /** WebGL smoke layer behind the orbit. */
  smoke?: boolean;
  sub: ReactNode;
  titleClass?: string;
  aside?: ReactNode;
  className?: string;
};

/** Full-bleed hero: WebGL smoke, orbit motif and copy, layered back to front. */
export function Hero({ mode, title, heading, smoke = true, sub, titleClass = "", aside, className = "h-[88vh]" }: Props) {
  return (
    <section className={`relative min-h-[560px] overflow-hidden ${className}`}>
      {smoke && <FluidSmoke className="absolute inset-0 block size-full" />}
      {/* Orbit placement reads the copy block below, so it must stay its next sibling. */}
      <Viz kind="hero" mode={mode} transparent className="absolute inset-0 block size-full" />
      <div data-parallax className="gutter pointer-events-none absolute inset-x-0 bottom-[clamp(40px,8vh,88px)] flex max-w-[760px] flex-col gap-[18px]">
        {heading ?? (
          <h1 data-intro className={`headline m-0 ${titleClass}`}>
            {title}
          </h1>
        )}
        <p data-intro className="m-0 max-w-[520px] text-[17px] leading-relaxed font-light text-muted">
          {sub}
        </p>
      </div>
      {aside}
    </section>
  );
}
