"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { readMode, setMode, subscribe, type ThemeMode } from "@/app/lib/theme";

type Labels = { theme: string; light: string; dark: string; system: string };

const ICONS = { light: Sun, dark: Moon, system: Monitor } as const;

// Button in the header that opens a small menu: Light, Dark, Follow device.
export default function ThemeMenu({ labels }: { labels: Labels }) {
  const mode = useSyncExternalStore(subscribe, readMode, () => "system" as ThemeMode);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const Current = ICONS[mode];
  const options: ThemeMode[] = ["light", "dark", "system"];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`${labels.theme}: ${labels[mode]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        title={`${labels.theme}: ${labels[mode]}`}
        className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-transform hover:scale-110 hover:text-ink"
      >
        <Current size={20} strokeWidth={1.75} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-10 z-50 w-48 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-lg"
        >
          {options.map((opt) => {
            const Icon = ICONS[opt];
            const active = opt === mode;
            return (
              <button
                key={opt}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setMode(opt);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active ? "bg-surface-2 text-ink" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                <span className="flex-1">{labels[opt]}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
