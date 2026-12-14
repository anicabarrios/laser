"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getMaterial } from "@/lib/catalog";
import { WORK } from "@/lib/work";
import { BackIcon, NextIcon } from "./icons";

const AUTOPLAY_MS = 5000;

/**
 * Swipeable showcase of previous work (native scroll-snap, plus arrows and dots).
 * It moves on by itself every few seconds while it is on screen, and stops as soon as the visitor
 * hovers, touches or focuses it. With "reduce motion" turned on it never moves by itself.
 */
export function WorkCarousel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const count = WORK.length;

  const goTo = useCallback(
    (i: number) => {
      const el = trackRef.current;
      if (!el) return;
      const next = (i + count) % count;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    },
    [count],
  );

  function onScroll() {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  // Only autoplay while the carousel is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, visible, goTo]);

  const running = !paused && visible;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Examples of our work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      className="flex-none"
    >
      <div className="relative rounded-[22px] bg-linear-to-br from-copper/50 via-white/10 to-copper/20 p-px shadow-[0_30px_80px_-30px_rgb(217_139_79/0.45)]">
        <div className="relative h-[340px] overflow-hidden rounded-[21px] md:h-[440px] lg:h-[500px]">
          <div ref={trackRef} onScroll={onScroll} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto">
            {WORK.map((work, i) => {
              const material = getMaterial(work.material);
              return (
                <div
                  key={work.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  className={`swatch-${work.material} relative flex h-full w-full flex-none snap-center items-center justify-center`}
                >
                  {work.image ? (
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 1100px"
                      className="object-cover"
                      priority={i === 0}
                    />
                  ) : (
                    // Placeholder until a real photo is set in src/lib/work.ts.
                    <svg
                      className="engraved size-48 md:size-72"
                      viewBox="0 0 160 160"
                      fill="none"
                      stroke={material.engraveColor}
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="80" cy="80" r="70" />
                      <circle cx="80" cy="80" r="62" strokeDasharray="2 4" strokeWidth="1.2" />
                      <path d="M36 104l22-30 12 14 14-22 32 38" strokeWidth="2.4" strokeLinejoin="round" />
                      <text
                        x="80"
                        y="58"
                        textAnchor="middle"
                        fontSize="11"
                        letterSpacing="2"
                        fontFamily="var(--font-display)"
                        fontWeight="700"
                        fill={material.engraveColor}
                        stroke="none"
                      >
                        [WORK PHOTO]
                      </text>
                    </svg>
                  )}

                  {/* Dark fade at the bottom so the caption always reads. */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/60 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 md:right-6 md:bottom-6 md:left-6">
                    <span className="flex items-center gap-2 rounded-full border border-white/15 bg-ground/60 px-3.5 py-2 text-[13px] font-semibold backdrop-blur-md md:px-4 md:text-sm">
                      <span className={`swatch-${work.material} size-2.5 rounded-full ring-1 ring-white/30`} />
                      {work.title}
                    </span>
                    <span className="hidden font-display text-sm font-bold text-white/80 tabular-nums md:block">
                      {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Previous work"
            onClick={() => goTo(index - 1)}
            className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-ground/60 backdrop-blur-md transition hover:scale-105 hover:border-copper hover:text-copper"
          >
            <BackIcon size={22} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Next work"
            onClick={() => goTo(index + 1)}
            className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-ground/60 backdrop-blur-md transition hover:scale-105 hover:border-copper hover:text-copper"
          >
            <NextIcon size={22} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Dots. The active one fills up while autoplay waits for the next slide. */}
      <div className="flex h-11 items-center justify-center">
        {WORK.map((work, i) => (
          <button
            key={work.id}
            type="button"
            aria-label={`Show work ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className="flex h-11 w-7 cursor-pointer items-center justify-center"
          >
            <span
              className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-copper/30" : "w-1.5 bg-edge/70 hover:bg-edge"
              }`}
            >
              {i === index && (
                <span
                  key={`${index}-${running}`}
                  className={`absolute inset-y-0 left-0 w-full rounded-full bg-copper ${running ? "dot-fill" : ""}`}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
