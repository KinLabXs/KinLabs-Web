"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from "react";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { GitHubIcon, InstagramIcon, MailIcon } from "@/components/ui/BrandIcons";
import { site } from "@/site";

type Item = { href: string; label: string; desc?: string };
type Group = { label: string; href: string; items?: Item[]; all?: string };
type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  services: Dictionary["services"];
  projects: Dictionary["projects"];
  email: string;
};

const Chevron = ({ open }: { open?: boolean }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
    <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function SiteHeader({ lang, nav, services, projects, email }: Props) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/[^/]+/, ""); // path without the locale segment
  const base = `/${lang}`;
  const [open, setOpen] = useState<string | null>(null); // desktop dropdown
  const [menu, setMenu] = useState(false); // mobile sheet
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  const groups: Group[] = [
    {
      label: nav.services,
      href: `${base}/services`,
      all: nav.allServices,
      items: services.map((s) => ({ href: `${base}/services#${s.id}`, label: s.t, desc: s.d })),
    },
    {
      label: nav.projects,
      href: `${base}/projects`,
      all: nav.allProjects,
      items: projects.map((p) => ({ href: `${base}/projects/${p.slug}`, label: p.name, desc: p.client })),
    },
    { label: nav.aant, href: `${base}/aant` },
    { label: nav.about, href: `${base}/about` },
  ];

  // Hide on scroll down, reveal on scroll up; go solid once past the top.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 40);
      setHidden(y > 240 && y > last);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile sheet is open.
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const isActive = (g: Group) => pathname.startsWith(g.href);
  const close = () => {
    setOpen(null);
    setMenu(false);
  };
  // Any link click navigates: close both menus.
  const closeOnLink = (e: MouseEvent) => (e.target as HTMLElement).closest("a") && close();
  const closeOnEscape = (e: KeyboardEvent) => e.key === "Escape" && close();

  return (
    <>
      <header
        onMouseLeave={() => setOpen(null)}
        onClickCapture={closeOnLink}
        onKeyDown={closeOnEscape}
        className={`fixed inset-x-0 top-0 z-30 transition-[transform,background-color] duration-500 ease-out ${
          hidden && !menu && !open ? "-translate-y-full" : ""
        } ${solid || open || menu ? "bg-[#0a0a0a]/90 backdrop-blur-md" : "bg-linear-to-b from-black/80 to-transparent"}`}
      >
        <div className="gutter flex h-[68px] items-center justify-between gap-6">
          <Link href={base} className="flex flex-none items-center gap-3">
            <Image src="/kinlabs.png" alt="" width={32} height={32} className="mix-blend-lighten" priority />
            <span className="text-[15px] font-medium tracking-[.02em] whitespace-nowrap">Kin Labs</span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label="Main">
            {groups.map((g) =>
              g.items ? (
                <button
                  key={g.label}
                  type="button"
                  aria-expanded={open === g.label}
                  onMouseEnter={() => setOpen(g.label)}
                  onClick={() => setOpen(open === g.label ? null : g.label)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 transition-colors hover:text-white ${isActive(g) ? "text-white" : "text-[#d6d6d2]"}`}
                >
                  {g.label}
                  <Chevron open={open === g.label} />
                </button>
              ) : (
                <Link
                  key={g.label}
                  href={g.href}
                  onMouseEnter={() => setOpen(null)}
                  aria-current={isActive(g) ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 transition-colors hover:text-white ${isActive(g) ? "text-white" : "text-[#d6d6d2]"}`}
                >
                  {g.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="mr-1 hidden gap-1.5 font-mono text-xs text-dim sm:flex">
              {locales.map((l, i) => (
                <span key={l} className="flex gap-1.5">
                  {i > 0 && <span>/</span>}
                  <Link href={`/${l}${rest}`} hrefLang={l} className={l === lang ? "text-paper" : "hover:text-paper"}>
                    {l.toUpperCase()}
                  </Link>
                </span>
              ))}
            </div>
            <a
              href={`mailto:${email}`}
              className="hidden rounded-full bg-[#1f1f1f] px-4 py-2.5 text-sm text-paper transition-colors hover:bg-[#2a2a2a] md:block"
            >
              {nav.contact}
            </a>
            <Link
              href={`${base}/aant`}
              className="hidden rounded-full bg-paper px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white sm:block"
            >
              {nav.tryAant}
            </Link>
            <button
              type="button"
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              aria-label={menu ? nav.close : nav.menu}
              className="relative flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#1f1f1f] lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${menu ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${menu ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        {/* Desktop mega-dropdown */}
        {groups.map(
          (g) =>
            g.items && (
              <div
                key={g.label}
                className={`gutter absolute inset-x-0 top-full hidden border-t border-white/6 bg-[#0a0a0a]/95 pb-10 backdrop-blur-md transition-[opacity,transform] duration-300 lg:block ${
                  open === g.label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
              >
                <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-8 gap-y-2 pt-8">
                  {g.items.map((it) => (
                    <Link key={it.href} href={it.href} className="group rounded-xl p-3 transition-colors hover:bg-white/5">
                      <p className="text-[15px] text-paper">{it.label}</p>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-dim group-hover:text-muted">{it.desc}</p>
                    </Link>
                  ))}
                  <Link href={g.href} className="flex items-center rounded-xl p-3 text-sm text-muted hover:text-white">
                    {g.all} →
                  </Link>
                </div>
              </div>
            ),
        )}
      </header>

      {/* Mobile sheet: outside <header>, whose backdrop-filter would trap position:fixed. */}
      <div
        onClickCapture={closeOnLink}
        onKeyDown={closeOnEscape}
        className={`gutter fixed inset-x-0 top-[68px] bottom-0 z-30 overflow-y-auto bg-[#0a0a0a] pb-10 transition-[opacity,visibility] duration-300 lg:hidden ${
          menu ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col divide-y divide-white/8 pt-2" aria-label="Mobile">
          {groups.map((g) =>
            g.items ? (
              <details key={g.label} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xl">
                  {g.label}
                  <span className="text-dim transition-transform group-open:rotate-180">
                    <Chevron />
                  </span>
                </summary>
                <div className="flex flex-col gap-1 pb-4">
                  {g.items.map((it) => (
                    <Link key={it.href} href={it.href} className="py-2 text-[15px] text-muted">
                      {it.label}
                    </Link>
                  ))}
                  <Link href={g.href} className="py-2 text-[15px] text-paper">
                    {g.all} →
                  </Link>
                </div>
              </details>
            ) : (
              <Link key={g.label} href={g.href} className="py-5 text-xl">
                {g.label}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <Link href={`${base}/aant`} className="rounded-full bg-paper py-3.5 text-center font-medium text-black">
            {nav.tryAant}
          </Link>
          <a href={`mailto:${email}`} className="flex items-center justify-center gap-2 rounded-full bg-[#1f1f1f] py-3.5">
            <MailIcon />
            {nav.contact}
          </a>
          <div className="mt-4 flex justify-center gap-6 text-muted">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
              <GitHubIcon className="size-5" />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white">
              <InstagramIcon className="size-5" />
            </a>
          </div>
          <div className="mt-4 flex justify-center gap-3 font-mono text-sm text-dim">
            {locales.map((l) => (
              <Link key={l} href={`/${l}${rest}`} hrefLang={l} className={l === lang ? "text-paper" : ""}>
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
