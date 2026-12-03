"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Ball } from "./ball";
import { useStill } from "./still";

const steps = [
  ["Pick your class", "Choose your grade and your medium in the finder above."],
  ["Send one message", "WhatsApp opens with your grade already written."],
  ["Come to class", "At Maxicon in Kiribathgoda, or online from home."],
  ["Final seminar, then the exam", "The last big day together before the O/L."],
];

// A swinging line, drawn as a function of height: a sine wave, so it
// passes exactly through every step at 12.5%, 37.5%, 62.5% and 87.5%.
const X = (v: number) => 50 - 18 * Math.sin(v * 4 * Math.PI);
const D = Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${X(i / 100).toFixed(2)} ${i}`).join("");

/** The ball draws the line as you scroll, and each step lights up when it passes. */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const [done, setDone] = useState(0);
  useMotionValueEvent(p, "change", (v) => setDone(Math.floor((v + 0.135) * 4)));

  const left = useTransform(p, (v) => `${X(v)}%`);
  const top = useTransform(p, (v) => `${v * 100}%`);
  const rotate = useTransform(p, (v) => v * 1440);
  const clipPath = useTransform(p, (v) => `inset(0% 0% ${(1 - v) * 100}% 0%)`);

  return (
    <ol ref={ref} className="relative mx-auto mt-14 h-[44rem] max-w-5xl md:h-[60rem] lg:mt-20">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full max-md:hidden" aria-hidden="true">
        <path d={D} fill="none" stroke="var(--color-line)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div className="absolute inset-0 max-md:hidden" style={still ? undefined : { clipPath }} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <path d={D} fill="none" stroke="var(--color-ink)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>
      <div className="absolute inset-y-0 left-7 w-1 -translate-x-1/2 bg-line md:hidden" aria-hidden="true">
        <motion.div className="h-full origin-top bg-ink" style={still ? undefined : { scaleY: p }} />
      </div>
      {steps.map(([title, text], i) => (
        <li
          key={title}
          data-on={still || done > i || undefined}
          className={`step left-7 ${i % 2 ? "md:left-[68%]" : "md:left-[32%]"}`}
          style={{ top: `${12.5 + i * 25}%` }}
        >
          <span className="step-n num">{i + 1}</span>
          <span className={`step-t ${i % 2 ? "" : "md:!left-auto md:right-12 md:text-right"}`}>
            <b className="h-md block">{title}</b>
            <span className="mt-1 block text-mute">{text}</span>
          </span>
        </li>
      ))}
      {!still && (
        <motion.div className="absolute max-md:hidden" style={{ left, top }} aria-hidden="true">
          <motion.svg viewBox="-32 -32 64 64" className="-ml-6 -mt-6 size-12 rounded-full bg-ink p-1" style={{ rotate }}>
            <Ball />
          </motion.svg>
        </motion.div>
      )}
    </ol>
  );
}
