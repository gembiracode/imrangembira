import type { TimelinePhase } from "@/app/lib/works";

export default function TimelineChart({
  phases,
  weeks,
}: {
  phases: TimelinePhase[];
  weeks: (n: number) => string;
}) {
  if (phases.length === 0) return null;

  const maxWeek = Math.max(...phases.map((p) => p.start_week + p.duration_weeks));

  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-[700px] flex-col gap-4">
        {/* Phase names */}
        <div className="flex">
          {phases.map((phase, i) => (
            <div key={i} className="flex-1 border-l border-neutral-200 px-3 first:border-l-0">
              <p className="text-xs font-medium text-neutral-500">{phase.phase}</p>
            </div>
          ))}
        </div>

        {/* Bar timeline */}
        <div className="relative h-2 w-full rounded-full bg-neutral-100">
          {phases.map((phase, i) => (
            <div
              key={i}
              className="absolute top-0 h-2 rounded-full"
              style={{
                left: `${(phase.start_week / maxWeek) * 100}%`,
                width: `${(phase.duration_weeks / maxWeek) * 100}%`,
                background: phase.color,
              }}
            />
          ))}
        </div>

        {/* Duration per phase */}
        <div className="flex">
          {phases.map((phase, i) => (
            <div key={i} className="flex-1 px-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: phase.color }} />
                <p className="text-xs text-neutral-500">
                  {weeks(phase.duration_weeks)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}