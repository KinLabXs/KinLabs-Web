"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { bindPointer, easePointer } from "./pointer";

gsap.registerPlugin(ScrollTrigger, SplitText);

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Single animation clock for the whole site: Lenis smooth scroll, ScrollTrigger
 * and every canvas run on gsap.ticker, so there is exactly one rAF loop.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    bindPointer();
    gsap.ticker.add(easePointer);
    gsap.ticker.lagSmoothing(0);
    if (reducedMotion()) return () => gsap.ticker.remove(easePointer);

    const lenis = new Lenis({ autoRaf: false, lerp: 0.09 });
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    lenisRef.current = lenis;

    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.remove(easePointer);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Choreography is rebuilt per route. Hooks (data attributes):
  //   data-intro        fade-up on load, staggered
  //   data-reveal       fade-up when scrolled into view
  //   data-split        headline lines slide up from a mask
  //   data-scrub-words  words light up with scroll progress
  //   data-media        full-bleed image clips open and zooms out
  //   data-speed        parallax drift (1 = page speed)
  //   data-parallax     hero copy drifts up and fades as the hero leaves
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    if (reducedMotion()) return;

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    // Split after fonts load so line breaks match the final layout.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const ease = "power3.out";

        gsap.fromTo("[data-intro]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.15, ease });

        gsap.set("[data-reveal]", { autoAlpha: 0, y: 32 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease }),
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "pb-[0.08em]" });
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        // Typewriter: characters appear one by one behind a blinking caret.
        gsap.utils.toArray<HTMLElement>("[data-type]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars" });
          gsap.set(split.chars, { autoAlpha: 0 });
          gsap.set(el, { autoAlpha: 1 });
          gsap.to(split.chars, {
            autoAlpha: 1,
            duration: 0.01,
            stagger: 0.045,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onStart: () => el.classList.add("typing"),
            onComplete: () => void setTimeout(() => el.classList.remove("typing"), 1200),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-media]").forEach((el) => {
          const inner = el.querySelector("[data-media-inner]");
          gsap.fromTo(
            el,
            { clipPath: "inset(10% 6% round 28px)" },
            { clipPath: "inset(0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 15%", scrub: true } },
          );
          if (inner)
            gsap.fromTo(inner, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = Number(el.dataset.speed) || 1;
          gsap.fromTo(
            el,
            { y: 120 * (speed - 1) },
            { y: -120 * (speed - 1), ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.to(el, {
            yPercent: -25,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
