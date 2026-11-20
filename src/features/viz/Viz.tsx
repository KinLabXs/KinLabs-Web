"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { drawViz, type OrbitMode, type VizKind } from "./draw";

type Props = {
  kind: VizKind;
  mode?: OrbitMode;
  transparent?: boolean;
  className?: string;
};

/** Animated brand canvas. Draws on gsap.ticker only while on screen. */
export function Viz({ kind, mode = "ciclo", transparent = false, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (time: number) => drawViz(c, kind, mode, transparent, time);

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !still) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
      if (still) tick(0);
    });
    io.observe(c);
    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [kind, mode, transparent]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
