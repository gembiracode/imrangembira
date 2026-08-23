export default function SkillTag({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-700">
      {label}
    </span>
  );
}