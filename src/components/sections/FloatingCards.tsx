import type { CSSProperties } from "react";
import { AppTile, Mockup } from "@/features/mockups/Mockup";
import type { Dictionary } from "@/i18n/dictionaries/es";

/**
 * Tilted product cards drifting at different scroll speeds (x.ai startups pattern).
 * Outer element: scroll parallax ([data-speed]); inner: idle CSS float with its tilt.
 */
export function FloatingCards({ labels, modules }: { labels: Dictionary["mock"]; modules: string[] }) {
  const items = [
    { pos: "left-0 top-[8%] w-[46%]", speed: 0.6, r: "-4deg", el: <Mockup kind="terminal" labels={labels} /> },
    { pos: "right-[4%] top-0 w-[40%]", speed: 1.2, r: "3deg", el: <Mockup kind="chat" labels={labels} /> },
    { pos: "right-[14%] bottom-[2%] w-[40%]", speed: 0.9, r: "-2deg", el: <Mockup kind="platform" labels={labels} items={modules} /> },
    { pos: "right-0 top-[44%]", speed: 1.6, r: "6deg", el: <AppTile kind="logo" /> },
    { pos: "left-[22%] bottom-[6%]", speed: 1.4, r: "-8deg", el: <AppTile kind="aant" /> },
  ];

  return (
    <div className="relative hidden aspect-[1.1] w-full lg:block" aria-hidden>
      {items.map((it, i) => (
        <div key={i} data-speed={it.speed} className={`absolute ${it.pos}`}>
          <div className="float" style={{ "--r": it.r, animationDelay: `${i * -1.3}s` } as CSSProperties}>
            {it.el}
          </div>
        </div>
      ))}
    </div>
  );
}
