"use client";

import { AnimatePresence, motion, useSpring } from "motion/react";
import { useState } from "react";
import { classes, grades, timetableYear, wa, type Medium } from "@/data/content";
import { Blob } from "./blob";
import { useStill } from "./still";

const mediums: { id: Medium; si: string }[] = [
  { id: "Sinhala", si: "සිංහල මාධ්‍යය" },
  { id: "English", si: "ඉංග්‍රීසි මාධ්‍යය" },
];

const choice = (on: boolean) =>
  `min-h-14 cursor-pointer font-display text-2xl font-bold transition-colors ${
    on ? "bg-sun text-ink" : "bg-ink-2 text-white hover:bg-white hover:text-ink"
  }`;

export function ClassFinder() {
  const [grade, setGrade] = useState(11);
  const [medium, setMedium] = useState<Medium>("Sinhala");
  const slot = classes.find((c) => c.grade === grade && c.medium === medium);
  const still = useStill();
  const rx = useSpring(0, { stiffness: 120, damping: 16 });
  const ry = useSpring(0, { stiffness: 120, damping: 16 });

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 16);
    rx.set(((e.clientY - b.top) / b.height - 0.5) * -16);
  };
  const flat = () => {
    rx.set(0);
    ry.set(0);
  };

  const ask = slot
    ? `Hello Sir, I would like to join the Grade ${grade} ${medium} medium class (${slot.day} ${slot.time}).`
    : `Hello Sir, please send me the ${timetableYear} class times for Grade ${grade}, ${medium} medium.`;

  return (
    <div className="grid items-center gap-20 lg:grid-cols-2">
      <div>
        <fieldset>
          <legend className="mb-3 font-bold">Grade</legend>
          <div className="grid grid-cols-6 gap-1.5">
            {grades.map((g) => (
              <button key={g} type="button" aria-pressed={g === grade} onClick={() => setGrade(g)} className={choice(g === grade)}>
                {g}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-7">
          <legend className="mb-3 font-bold">Medium</legend>
          <div className="grid grid-cols-2 gap-1.5">
            {mediums.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === medium} onClick={() => setMedium(m.id)} className={`${choice(m.id === medium)} py-2`}>
                {m.id}
                <span lang="si" className="block font-sans text-sm font-medium">
                  {m.si}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <p className="mt-7 max-w-md text-mist">Prefer to learn from home? Ask about online classes in the same message.</p>
      </div>

      <div className="relative [perspective:1100px]" onPointerMove={tilt} onPointerLeave={flat}>
        <Blob className="absolute -right-4 -top-24 aspect-square w-[80%] lg:-right-16 lg:-top-32" />
        <div className="float">
        <motion.div
          style={{ rotateX: rx, rotateY: ry }}
          className="sheen relative border border-white/25 bg-ink/70 p-7 backdrop-blur-xl sm:p-10"
          aria-live="polite"
        >
          <p className="flex justify-between gap-4">
            <span>Maths {timetableYear}</span>
            <span>{medium} medium</span>
          </p>
          <p className="num mt-10 text-[clamp(3.4rem,7vw,6rem)] font-extrabold uppercase leading-[.85]">
            Grade{" "}
            <span className="inline-grid overflow-clip align-bottom">
              <AnimatePresence initial={false}>
                <motion.span
                  key={grade}
                  className="col-start-1 row-start-1"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: still ? 0 : 0.45, ease: [0.7, 0, 0.3, 1] }}
                >
                  {grade}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>
          <div className="mt-5 min-h-20 text-sun">
            {slot ? (
              <p className="num text-3xl font-semibold leading-tight sm:text-4xl">
                {slot.day}
                <br />
                {slot.time}
              </p>
            ) : (
              <p className="max-w-xs text-2xl font-semibold leading-snug">Times for this class are sent on WhatsApp</p>
            )}
          </div>
          <p className="mt-5">Maxicon Institute, Kiribathgoda</p>
          <a href={wa(ask)} className="btn btn-sun mt-8 w-full">
            {slot ? "Ask for a place" : "Ask for the times"}
          </a>
        </motion.div>
        </div>
      </div>
    </div>
  );
}
