"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useStill } from "./still";

/** Smooth scroll, plus one observer that marks every [data-r] block as seen. */
export function MotionRoot() {
  const still = useStill();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    return () => lenis.destroy();
  }, [still]);

  return null;
}
