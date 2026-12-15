"use client";

type Props = {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
};

export default function CategoryTabs({ categories, active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-full px-4 py-2 text-sm transition-colors ${
            active === category
              ? "bg-primary/10 font-medium text-primary"
              : "text-neutral-500 hover:text-black"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
