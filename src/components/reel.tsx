"use client";

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Turns vertical scroll into sideways travel on desktop. CSS keeps it a normal swipe list elsewhere. */
export function Reel({ heading, children }: { heading: React.ReactNode; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });

  useMotionValueEvent(p, "change", (v) => {
    const el = track.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - document.documentElement.clientWidth);
    el.style.setProperty("--reel-p", v.toFixed(4));
    el.style.setProperty("--reel-x", `${-v * max}px`);
  });

  return (
    <div ref={ref} className="reel">
      <div className="reel-stick flex flex-col justify-center gap-8 py-24 lg:gap-8 lg:pb-6 lg:pt-20">
        <div className="wrap">{heading}</div>
        <div className="reel-view" tabIndex={0} role="group" aria-label="Seminar photos">
          <ul
            ref={track}
            className="reel-track flex w-max gap-4 px-5 lg:gap-8 lg:px-[max(1.25rem,calc((100vw-82rem)/2))]"
          >
            {children}
          </ul>
        </div>
      </div>
    </div>
  );
}
