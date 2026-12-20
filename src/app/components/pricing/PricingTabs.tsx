"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { PricingGroup } from "@/app/data/pricing";

type Props = {
  groups: PricingGroup[];
  defaultGroup: PricingGroup["id"];
  labels: { tabs: string; unit: string; recommended: string; choose: string; contactPrice: string; contactCta: string };
  waNumber: string;
  waTemplate: string;
};

// Tabs (students / small business / KOL) with that group's package cards.
export default function PricingTabs({ groups, defaultGroup, labels, waNumber, waTemplate }: Props) {
  const [active, setActive] = useState(defaultGroup);
  const group = groups.find((g) => g.id === active) ?? groups[0];

  const waHref = (pkg: string) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(
      waTemplate.replace("{package}", pkg).replace("{group}", group.label),
    )}`;

  return (
    <>
      <div className="mt-4 flex justify-center">
        <div
          role="tablist"
          aria-label={labels.tabs}
          className="inline-flex flex-wrap justify-center gap-1 rounded-xl border border-border bg-surface-2 p-1"
        >
          {groups.map((g) => {
            const selected = g.id === group.id;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(g.id)}
                className={`min-h-11 rounded-[9px] px-5 text-sm font-medium transition-colors ${
                  selected ? "bg-surface text-ink shadow-sm" : "text-ink-soft hover:text-ink"
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-stretch gap-4" role="tabpanel">
        {group.cards.map((card) => (
          <div
            key={card.name}
            className={`flex min-w-0 flex-[1_1_230px] flex-col rounded-card p-6 ${
              card.featured
                ? "border-2 border-primary bg-surface-2 shadow-[0_4px_0_var(--color-surface-shadow)]"
                : "border border-border bg-surface"
            }`}
          >
            <div className="flex min-h-[26px] flex-wrap-reverse items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">{card.name}</span>
              {card.featured && (
                <span className="rounded-full bg-accent-green px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-on-light">
                  {labels.recommended}
                </span>
              )}
            </div>
            <h3 className="mt-4 text-xl font-medium leading-snug text-ink">{card.headline}</h3>
            <p className="mt-2 min-h-[45px] text-sm leading-relaxed text-ink-soft">{card.sub}</p>
            <a
              href={waHref(card.name)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 flex min-h-11 items-center justify-center rounded-btn text-sm font-medium transition-transform hover:scale-[1.02] ${
                card.featured ? "bg-primary text-white" : "border border-border bg-surface text-ink hover:bg-surface-2"
              }`}
            >
              {card.price ? labels.choose : labels.contactCta}
            </a>
            <p className="mt-6 flex flex-wrap items-baseline gap-1.5">
              {card.price ? (
                <>
                  <span className="text-sm text-ink-soft">Rp</span>
                  <span className="whitespace-nowrap text-2xl font-medium tracking-tight text-ink">{card.price}</span>
                  <span className="text-[13px] text-ink-muted">{card.unit ?? labels.unit}</span>
                </>
              ) : (
                <span className="text-2xl font-medium tracking-tight text-ink">{labels.contactPrice}</span>
              )}
            </p>
            <ul className="mt-5 flex flex-1 flex-col gap-3">
              {card.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm leading-normal text-ink">
                  <Check size={16} strokeWidth={2.25} className="mt-[3px] flex-none text-primary" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-normal text-ink-muted">{card.note}</p>
          </div>
        ))}
      </div>

      {group.footnote && <p className="mt-6 text-center text-[13px] text-ink-muted">{group.footnote}</p>}
    </>
  );
}
