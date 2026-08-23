import ProjectCard from "@/app/components/ui/ProjectCard";
import { getAllWorks } from "@/app/lib/works";

export default async function ProjectsSection() {
  const works = await getAllWorks();
  const featuredWorks = works.slice(0, 2);

  return (
    <section className="px-6 pb-20 md:px-section-x">
      <div className="grid gap-6 md:grid-cols-2">
        {featuredWorks.map((work) => (
          <ProjectCard key={work.id} {...work} />
        ))}
      </div>
    </section>
  );
} 