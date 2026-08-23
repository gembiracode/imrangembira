"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export type TextPairItem = { title: string; description: string };

type Props = {
  name: string;
  label: string;
  initialItems?: TextPairItem[];
};

export default function RepeatableTextPairEditor({ name, label, initialItems = [] }: Props) {
  const [items, setItems] = useState<TextPairItem[]>(initialItems);

  function addItem() {
    setItems([...items, { title: "", description: "" }]);
  }

  function updateItem(index: number, field: keyof TextPairItem, value: string) {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    setItems(next);
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-neutral-700">{label}</label>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
        >
          <Plus size={14} /> Tambah
        </button>
      </div>

      {items.length === 0 && <p className="text-xs text-neutral-400">Belum ada item.</p>}

      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-lg border border-neutral-200 p-3">
          <div className="flex items-center justify-between gap-2">
            <input
              placeholder="Judul"
              value={item.title}
              onChange={(e) => updateItem(i, "title", e.target.value)}
              className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
            />
            <button type="button" onClick={() => removeItem(i)} className="text-red-500 hover:text-red-700">
              <Trash2 size={16} />
            </button>
          </div>
          <textarea
            placeholder="Deskripsi"
            rows={3}
            value={item.description}
            onChange={(e) => updateItem(i, "description", e.target.value)}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>
      ))}

      <input type="hidden" name={name} value={JSON.stringify(items)} />
    </div>
  );
}