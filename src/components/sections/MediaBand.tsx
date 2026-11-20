import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  cta?: { href: string; label: string; external?: boolean };
  priority?: boolean;
  titleClass?: string;
  className?: string;
};

/**
 * SpaceX-style full-bleed photo with copy pinned bottom-left.
 * [data-media] drives the clip-open + zoom-out scroll animation.
 */
export function MediaBand({ src, alt, eyebrow, title, sub, cta, priority, titleClass = "text-[clamp(40px,6.4vw,96px)]", className = "h-[100svh]" }: Props) {
  return (
    <section data-media className={`relative min-h-[560px] overflow-hidden ${className}`}>
      <div data-media-inner className="absolute inset-0">
        <Image src={src} alt={alt} fill priority={priority} sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/10" />
      <div className="gutter absolute inset-x-0 bottom-[clamp(40px,9vh,96px)] flex max-w-[820px] flex-col items-start gap-5">
        {eyebrow && <span data-type className="eyebrow text-paper/70">{eyebrow}</span>}
        <h2 data-split className={`headline m-0 ${titleClass}`}>
          {title}
        </h2>
        {sub && <p className="m-0 max-w-[540px] text-[17px] leading-relaxed font-light text-[#d6d6d2]">{sub}</p>}
        {cta &&
          (cta.external ? (
            <a href={cta.href} {...(cta.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="btn-outline">
              {cta.label}
            </a>
          ) : (
            <Link href={cta.href} className="btn-outline">
              {cta.label}
            </Link>
          ))}
      </div>
    </section>
  );
}
