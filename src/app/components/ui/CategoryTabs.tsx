"use client";

import { useState } from "react";
import { writingCategories } from "@/app/data/content";

type Props = {
  onChange?: (category: string) => void;
};

export default function CategoryTabs({ onChange }: Props) {
  const [active, setActive] = useState(writingCategories[0]);

  const handleClick = (category: string) => {
    setActive(category);
    onChange?.(category);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {writingCategories.map((category) => (
        <button
          key={category}
          onClick={() => handleClick(category)}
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