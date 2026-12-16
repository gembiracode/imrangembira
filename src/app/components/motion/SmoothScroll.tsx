"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Soft, weighted scrolling with the mouse wheel. Touch scrolling stays native,
// and it is skipped when the visitor asked for reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.15, smoothWheel: true, anchors: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
