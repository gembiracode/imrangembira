export default function SkillTag({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-surface-2 px-4 py-2 text-sm text-ink-soft">
      {label}
    </span>
  );
}