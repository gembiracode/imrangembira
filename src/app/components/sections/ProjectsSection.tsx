import ProjectCard from "@/app/components/ui/ProjectCard";
import { getAllWorks } from "@/app/lib/works";
import type { Lang } from "@/app/i18n";

export default async function ProjectsSection({ lang }: { lang: Lang }) {
  const works = await getAllWorks(lang);
  // Projects marked "featured" in the sheet, else the first two.
  const picked = works.filter((work) => work.featured);
  const featuredWorks = (picked.length > 0 ? picked : works).slice(0, 2);

  return (
    <section className="px-6 pb-20 md:px-section-x">
      <div className="grid gap-6 md:grid-cols-2">
        {featuredWorks.map((work, i) => (
          <ProjectCard key={work.id} {...work} lang={lang} index={i} />
        ))}
      </div>
    </section>
  );
} 