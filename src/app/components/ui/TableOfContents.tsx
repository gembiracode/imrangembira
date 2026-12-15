import { Heading } from "@/app/lib/content-utils";

export default function TableOfContents({ headings, title }: { headings: Heading[]; title: string }) {
  if (headings.length === 0) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-black">{title}</p>
      <ul className="mt-3 flex flex-col gap-3">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="text-sm leading-snug text-neutral-500 underline decoration-neutral-300 underline-offset-2 hover:text-black"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}