"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = { lead: string; words: string[]; className?: string };

const HOLD = 2600; // ms each rotating word stays on screen
const OUT = 420; // ms for the outgoing letters before the next word enters

/**
 * x.ai-style headline: lead words rise in with a 3D tilt (pure CSS), then the
 * last word cycles letter by letter with a blur-up, its box width easing to
 * fit, and a gradient shimmer sweeping the underline on every change.
 */
export function HeroTitle({ lead, words, className = "" }: Props) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const boxRef = useRef<HTMLSpanElement>(null);
  const leadWords = lead.split(" ");
  const word = words[index];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let swap: number;
    const id = window.setInterval(() => {
      setLeaving(true);
      swap = window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setLeaving(false);
      }, OUT);
    }, HOLD);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, [words.length]);

  // Ease the box to the rendered letters' width (split letters lose kerning, so
  // measure them, not the plain word). DOM write, no re-render.
  useEffect(() => {
    const box = boxRef.current;
    const letters = box?.lastElementChild as HTMLElement | null;
    if (box && letters) box.style.width = `${letters.offsetWidth}px`;
  }, [index]);

  return (
    <h1 className={`headline m-0 ${className}`} style={{ perspective: "1200px" }} aria-label={`${lead} ${words[0]}.`}>
      {leadWords.map((w, i) => (
        <span key={i} aria-hidden className="word-in inline-block" style={{ "--i": i } as CSSProperties}>
          {w}
          {" "}
        </span>
      ))}
      {/* Rotating word gets its own line so width changes never reflow the lead. */}
      <br />
      <span className="inline-block whitespace-nowrap">
        <span aria-hidden className="word-in relative inline-block align-bottom" style={{ "--i": leadWords.length } as CSSProperties}>
          <span ref={boxRef} className="relative z-10 inline-flex transition-[width] duration-500 ease-out" style={{ clipPath: "inset(-0.15em 0 -0.3em 0)" }}>
            <span key={index} className="flex flex-none whitespace-nowrap">
              {[...word].map((ch, i) => (
                <span key={i} className={leaving ? "letter-out" : "letter-in"} style={{ "--i": i } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          </span>
          <span key={`bar-${index}`} className="hero-shimmer absolute inset-x-0 -bottom-[0.06em] h-[3px] rounded-full" />
        </span>
        <span aria-hidden className="word-in inline-block" style={{ "--i": leadWords.length + 1 } as CSSProperties}>
          .
        </span>
      </span>
    </h1>
  );
}
