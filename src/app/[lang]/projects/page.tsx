import { MediaBand } from "@/components/sections/MediaBand";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function ProjectsPage() {
  const lang = await getLocale();
  const { projectsPage, projects, mock, common, home } = await getDictionary();
  const [featured, ...others] = projects;

  return (
    <>
      <MediaBand
        priority
        src={featured.image!}
        alt={featured.gallery?.[0].alt ?? featured.name}
        eyebrow={projectsPage.title}
        title={home.featureTitle}
        sub={projectsPage.sub}
        cta={{ href: `/${lang}/projects/${featured.slug}`, label: `${common.viewProject} →` }}
      />

      <section className="gutter grid gap-x-4 gap-y-14 py-[clamp(100px,12vw,160px)] md:grid-cols-2">
        {others.map((p) => (
          <ProjectCard key={p.slug} p={p} href={`/${lang}/projects/${p.slug}`} labels={mock} />
        ))}
      </section>
    </>
  );
}
