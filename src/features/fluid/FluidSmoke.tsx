"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pointer } from "@/features/motion/pointer";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cursor-reactive WebGL smoke. Three.js is loaded lazily after mount so the
 * server HTML (and First Contentful Paint) never waits for the GPU layer.
 */
export function FluidSmoke({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    import("./createFluid").then(({ createFluid }) => {
      if (disposed) return;
      let fluid: ReturnType<typeof createFluid>;
      try {
        fluid = createFluid(canvas);
      } catch {
        return; // No WebGL2 / half-float targets: keep the plain black hero.
      }

      let scroll = 0;
      const st = ScrollTrigger.create({
        trigger: canvas.parentElement,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => (scroll = self.progress),
      });

      const ro = new ResizeObserver(() => fluid.resize(canvas.clientWidth, canvas.clientHeight));
      ro.observe(canvas);

      const tick = (_t: number, deltaMs: number) => {
        const r = canvas.getBoundingClientRect();
        fluid.tick(deltaMs / 1000, pointer.x - r.left, pointer.y - r.top, scroll);
      };
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)));
      io.observe(canvas);

      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        st.kill();
        gsap.ticker.remove(tick);
        fluid.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
