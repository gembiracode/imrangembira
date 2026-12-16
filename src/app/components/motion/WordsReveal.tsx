"use client";

import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Part = { text: string; className?: string; nowrap?: boolean };

// Each word rises from behind a mask, one after another.
export default function WordsReveal({ parts, delay = 0, stagger = 0.035 }: { parts: Part[]; delay?: number; stagger?: number }) {
  let i = 0;
  const word = (w: string, key: string, className?: string): ReactNode => {
    const d = delay + i++ * stagger;
    return (
      <span key={key} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
        <motion.span
          className={`inline-block ${className ?? ""}`}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, delay: d, ease: EASE }}
        >
          {w}
        </motion.span>
      </span>
    );
  };

  return (
    <>
      {parts.map((part, p) => {
        const words = part.text.split(/\s+/).filter(Boolean);
        const nodes = words.map((w, k) => (
          <Fragment key={k}>
            {word(w, `${p}-${k}`, part.className)}
            {k < words.length - 1 ? " " : null}
          </Fragment>
        ));
        return (
          <Fragment key={p}>
            {part.nowrap ? <span className="whitespace-nowrap">{nodes}</span> : nodes}
            {p < parts.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}
