"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export default function StickyFooterLayout({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useLayoutEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const measure = () => setFooterHeight(el.getBoundingClientRect().height);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="relative z-10 bg-background" style={{ marginBottom: 0 }}>
        {children}
      </div>
      <div ref={footerRef} className="sticky bottom-0 z-0">
        {footer}
      </div>
    </>
  );
}