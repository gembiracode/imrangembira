import StatCard from "@/app/components/ui/StatCard";
import { statsConfig } from "@/app/data/content";
import { getWorksCount, getClientsCount } from "@/app/lib/works";

const YEARS_OF_EXPERIENCE = 5;

export default async function StatsSection() {
  const [projectCount, clientCount] = await Promise.all([
    getWorksCount(),
    getClientsCount(),
  ]);

  const labels: Record<string, string> = {
    years: `${YEARS_OF_EXPERIENCE} Years`,
    project: `${projectCount} ${projectCount === 1 ? "Project" : "Projects"}`,
    client: `${clientCount} ${clientCount === 1 ? "Client" : "Clients"}`,
  };

  return (
    <section className="px-6 pb-20 md:px-section-x">
      <h2 className="text-2xl text-black md:text-[32px]">
        How can they be so confident in me?
      </h2>
      <p className="mt-4 max-w-md text-neutral-600">
        Because for the past five years, I've stayed committed to one thing:
        helping the products and teams I work with keep moving forward.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {statsConfig.map((stat) => (
          <StatCard key={stat.id} {...stat} label={labels[stat.id]} />
        ))}
      </div>
    </section>
  );
}