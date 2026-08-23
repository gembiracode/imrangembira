"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export type TimelinePhaseItem = { phase: string; start_week: number; duration_weeks: number; color: string };

type Props = {
  name: string;
  initialItems?: TimelinePhaseItem[];
};

const DEFAULT_COLORS = ["#FF6B6B", "#4ECDC4", "#FFD166", "#6A0572", "#1A936F", "#3D5A80", "#EE6C4D"];

export default function TimelineEditor({ name, initialItems = [] }: Props) {
  const [items, setItems] = useState<TimelinePhaseItem[]>(initialItems);

  function addItem() {
    const color = DEFAULT_COLORS[items.length % DEFAULT_COLORS.length];
    setItems([...items, { phase: "", start_week: 0, duration_weeks: 1, color }]);
  }

  function updateItem(index: number, field: keyof TimelinePhaseItem, value: string | number) {
    const next = [...items];
    next[index] = { ...next[index], [field]: value } as TimelinePhaseItem;
    setItems(next);
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-neutral-700">Development Process (Timeline)</label>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
        >
          <Plus size={14} /> Tambah Fase
        </button>
      </div>

      {items.length === 0 && <p className="text-xs text-neutral-400">Belum ada fase.</p>}

      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-[1fr_90px_90px_44px_32px] items-center gap-2 rounded-lg border border-neutral-200 p-3">
          <input
            placeholder="Nama fase"
            value={item.phase}
            onChange={(e) => updateItem(i, "phase", e.target.value)}
            className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm outline-none focus:border-black"
          />
          <input
            type="number"
            min={0}
            placeholder="Mulai (mgg)"
            value={item.start_week}
            onChange={(e) => updateItem(i, "start_week", Number(e.target.value))}
            className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm outline-none focus:border-black"
          />
          <input
            type="number"
            min={1}
            placeholder="Durasi (mgg)"
            value={item.duration_weeks}
            onChange={(e) => updateItem(i, "duration_weeks", Number(e.target.value))}
            className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm outline-none focus:border-black"
          />
          <input
            type="color"
            value={item.color}
            onChange={(e) => updateItem(i, "color", e.target.value)}
            className="h-9 w-full cursor-pointer rounded-lg border border-neutral-300"
          />
          <button type="button" onClick={() => removeItem(i)} className="text-red-500 hover:text-red-700">
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <input type="hidden" name={name} value={JSON.stringify(items)} />
    </div>
  );
}