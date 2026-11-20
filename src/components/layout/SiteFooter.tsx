import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { GitHubIcon, InstagramIcon, MailIcon } from "@/components/ui/BrandIcons";
import { site } from "@/site";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const base = `/${lang}`;
  const cols: { title: string; links: { href: string; label: string; icon?: ReactNode }[] }[] = [
    { title: dict.nav.services, links: dict.services.map((s) => ({ href: `${base}/services#${s.id}`, label: s.t })) },
    { title: dict.nav.projects, links: dict.projects.map((p) => ({ href: `${base}/projects/${p.slug}`, label: p.name })) },
    {
      title: "Kin Labs",
      links: [
        { href: `${base}/aant`, label: dict.nav.aant },
        { href: `${base}/about`, label: dict.nav.about },
        { href: site.github, label: "GitHub", icon: <GitHubIcon /> },
        { href: site.instagram, label: "Instagram", icon: <InstagramIcon /> },
      ],
    },
  ];

  return (
    <footer className="gutter border-t border-line pt-16 pb-10">
      <div className="grid grid-cols-2 gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <Image src="/kinlabs.png" alt="" width={32} height={32} className="mix-blend-lighten" />
            <span className="text-[15px] font-medium">Kin Labs</span>
          </div>
          <p className="m-0 max-w-[280px] text-sm leading-relaxed text-dim">{dict.meta.description}</p>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 font-mono text-xs text-muted hover:text-white">
            <MailIcon />
            {site.email}
          </a>
        </div>
        {cols.map((c) => (
          <nav key={c.title} className="flex flex-col gap-3 text-sm" aria-label={c.title}>
            <span className="eyebrow mb-1">{c.title}</span>
            {c.links.map((l) =>
              l.href.startsWith("http") ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-white">
                  {l.icon}
                  {l.label}
                </a>
              ) : (
                <Link key={l.href} href={l.href} className="text-muted hover:text-white">
                  {l.label}
                </Link>
              ),
            )}
          </nav>
        ))}
      </div>
      <p className="mt-16 mb-0 font-mono text-xs text-faint">© 2026 Kin Labs · León, Guanajuato, México</p>
    </footer>
  );
}
