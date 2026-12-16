"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef } from "react";

// Shows a label like "61 Projects" and counts its number up from 0 when it scrolls into view.
// The server sends the final number (for search engines and no-JS); the browser resets it to 0
// before the first paint and counts up once the card is visible.
export default function CountUp({ label }: { label: string }) {
  const match = label.match(/\d+/);
  const target = match ? Number(match[0]) : 0;
  const hasNumber = match !== null;
  const wrap = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrap, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const started = useRef(false);

  useLayoutEffect(() => {
    if (hasNumber && !reduce && !started.current && num.current) num.current.textContent = "0";
  }, [hasNumber, reduce]);

  useEffect(() => {
    if (!hasNumber || !inView || reduce || started.current) return;
    started.current = true;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (num.current) num.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, target, hasNumber]);

  if (!match) return <span ref={wrap}>{label}</span>;
  const before = label.slice(0, match.index);
  const after = label.slice((match.index ?? 0) + match[0].length);
  return (
    <span ref={wrap}>
      {before}
      <span ref={num} className="tabular-nums">
        {target}
      </span>
      {after}
    </span>
  );
}
