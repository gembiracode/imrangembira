"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { languageNames, localePath, locales, type Lang } from "@/app/i18n";

const FLAGS: Record<Lang, string> = {
  en: "/images/icons/flag/eng.svg",
  id: "/images/icons/flag/indo.svg",
  ms: "/images/icons/flag/malaysia.svg",
};

// Flag button in the header that opens the same page in English, Indonesian or Malay.
export default function LanguageMenu({ lang, path, label }: { lang: Lang; path: string; label: string }) {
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

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`${label}: ${languageNames[lang]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        title={label}
        className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full transition-transform hover:scale-110"
      >
        <Image src={FLAGS[lang]} alt="" fill className="object-cover" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-10 z-50 w-52 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-lg"
        >
          {locales.map((l) => {
            const active = l === lang;
            return (
              <Link
                key={l}
                href={localePath(l, path)}
                hrefLang={l}
                lang={l}
                role="menuitemradio"
                aria-checked={active}
                onClick={() => setOpen(false)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active ? "bg-surface-2 text-ink" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                }`}
              >
                <span className="relative h-7 w-7 flex-shrink-0">
                  <Image src={FLAGS[l]} alt="" fill className="object-cover" />
                </span>
                <span className="flex-1">{languageNames[l]}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
