"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";

const slides = projects.flatMap((p) => (p.kind === "image" ? [{ src: p.image }] : []));

/**
 * Crossfades through project screenshots on the home page "Selected work" tile.
 * It only plays while the tile is hovered or focused, so nothing moves on its own (WCAG 2.2.2).
 */
export function WorkSlideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Listen on the surrounding tile link, so hovering anywhere on the tile counts.
  useEffect(() => {
    const tile = ref.current?.closest("a");
    if (!tile || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setPlaying(true);
    const stop = () => setPlaying(false);
    const events = [
      ["mouseenter", start],
      ["focusin", start],
      ["mouseleave", stop],
      ["focusout", stop],
    ] as const;
    events.forEach(([type, handler]) => tile.addEventListener(type, handler));
    return () => events.forEach(([type, handler]) => tile.removeEventListener(type, handler));
  }, []);

  useEffect(() => {
    if (!playing) return;
    const next = () => setIndex((i) => (i + 1) % slides.length);
    next(); // react right away, then keep going
    const timer = setInterval(next, 1800);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div ref={ref} className="absolute inset-0">
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          // The link around the tile already says "Selected work"; the screenshots are decorative.
          alt=""
          quality={90}
          fill
          sizes="(min-width: 900px) 33vw, 100vw"
          className={`object-cover object-top transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
