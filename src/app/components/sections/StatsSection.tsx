import StatCard from "@/app/components/ui/StatCard";
import { statsConfig } from "@/app/data/content";
import { getWorksCount, getClientsCount } from "@/app/lib/works";
import { getDictionary, type Lang } from "@/app/i18n";

const YEARS_OF_EXPERIENCE = 5;

export default async function StatsSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).stats;
  const [projectCount, clientCount] = await Promise.all([
    getWorksCount(),
    getClientsCount(),
  ]);

  const labels: Record<string, string> = {
    years: t.years(YEARS_OF_EXPERIENCE),
    project: t.projects(projectCount),
    client: t.clients(clientCount),
  };
  const texts: Record<string, string> = {
    years: t.yearsText,
    project: t.projectsText,
    client: t.clientsText,
  };

  return (
    <section className="px-6 pb-20 md:px-section-x">
      <h2 className="text-2xl text-black md:text-[32px]">
        {t.title}
      </h2>
      <p className="mt-4 max-w-md text-neutral-600">
        {t.body}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {statsConfig.map((stat) => (
          <StatCard key={stat.id} {...stat} label={labels[stat.id]} text={texts[stat.id]} />
        ))}
      </div>
    </section>
  );
}