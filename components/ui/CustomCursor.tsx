"use client";

import React, { useEffect, useRef } from "react";

const INTERACTIVE_SEL =
  'a,button,[role="button"],input[type="submit"],input[type="button"],.cursor-interact';

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inited = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Hide OS cursor globally
    const root = document.documentElement;
    const prevCursor = root.style.cursor;
    root.style.cursor = "none";

    // Default scale
    el.style.setProperty("--s", "0.3");

    const onMove = (e: MouseEvent) => {
      // fade in on first move
      if (!inited.current) {
        inited.current = true;
        el.style.opacity = "1";
      }

      // Use transform for positioning to ensure smooth centering
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(var(--s, 0.3))`;

      // scale up on interactive
      const match = (e.target as Element | null)?.closest?.(INTERACTIVE_SEL);
      el.style.setProperty("--s", match ? "1" : "0.3");
    };

    const onOut = (e: MouseEvent) => {
      if ((e.relatedTarget as Node | null) === null) {
        el.style.opacity = "0";
        inited.current = false;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut);
      root.style.cursor = prevCursor;
    };
  }, []);

  return (
    <div
      ref={ref}
      className="
        fixed pointer-events-none mix-blend-difference
        w-[50px] h-[50px] rounded-full bg-white
        opacity-0
        z-[1000]
        transition-transform duration-[350ms] ease-out
        will-change-transform
      "
      style={{
        // Initial transform - will be updated by JavaScript
        transform: "translate(0px, 0px) translate(-50%, -50%) scale(var(--s, 0.3))",
        left: 0,
        top: 0,
      }}
      aria-hidden
    />
  );
}
