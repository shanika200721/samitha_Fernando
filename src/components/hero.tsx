"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { wa } from "@/data/content";
import { Ball } from "./ball";
import { Beams, Letters } from "./fx";
import { Photo } from "./photo";
import { useStill } from "./still";

// Curve in a 1000 x 1000 box: starts bottom left, peaks at (500, 40), lands bottom right.
const PEAK = 960;
const curveY = (t: number) => 1000 - 4 * PEAK * t * (1 - t);
const ZOOM = 12;

// O/L topics: [name, left %, top %, how far it follows the mouse]
const topics: [string, number, number, number][] = [
  ["Algebra", 9, 20, 30],
  ["Trigonometry", 58, 15, 18],
  ["Sets", 37, 26, 42],
  ["Geometry", 76, 29, 36],
  ["Logarithms", 8, 73, 22],
  ["Graphs", 44, 78, 46],
  ["Matrices", 72, 71, 28],
  ["Probability", 20, 85, 34],
  ["Statistics", 64, 86, 20],
];

function Topic({ p, i }: { p: MotionValue<number>; i: number }) {
  const [name, left, top, depth] = topics[i];
  const start = 0.56 + i * 0.022;
  const scale = useTransform(p, [start, start + 0.1], [0, 1]);
  return (
    <li className="inside-item" style={{ left: `${left}%`, top: `${top}%`, "--x": `-${left}%` } as React.CSSProperties}>
      <motion.span style={{ scale }} className="block">
        <span className="topic" style={{ "--depth": depth, "--i": i } as React.CSSProperties}>
          {name}
        </span>
      </motion.span>
    </li>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const intro = useMotionValue(0.02);

  // The throw: the ball climbs the curve, then scrolling carries it over and down.
  useEffect(() => {
    if (still) {
      intro.set(0.27);
      return;
    }
    const a = animate(intro, 0.27, { duration: 1.4, delay: 1.9, ease: [0.2, 0.7, 0.2, 1] });
    return () => a.stop();
  }, [intro, still]);

  const t = useTransform(() => Math.min(1, intro.get() + p.get() / 0.36));
  const x = useTransform(t, (v) => v * 1000);
  const y = useTransform(t, curveY);
  const rotate = useTransform(t, (v) => v * 900);
  const ballOpacity = useTransform(p, [0.27, 0.33], [1, 0]);

  const textX = useTransform(p, [0.08, 0.34], ["0%", "-35%"]);
  const textOpacity = useTransform(p, [0.12, 0.32], [1, 0]);
  const visibility = useTransform(textOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  const manY = useTransform(p, [0.28, 0.54], ["0%", "112%"]);
  const zoom = useTransform(p, [0.26, 0.58], [0, 1]);
  // Written as an SVG attribute, so the edge stays sharp at every size.
  const dome = useRef<SVGGElement>(null);
  useMotionValueEvent(zoom, "change", (v) => {
    const s = still ? 1 : ZOOM ** v;
    dome.current?.setAttribute("transform", `translate(500 620) scale(${s.toFixed(4)}) translate(-500 -620)`);
  });
  useEffect(() => {
    if (still) dome.current?.removeAttribute("transform");
  }, [still]);
  const lineY = useTransform(p, [0.5, 0.64], ["60%", "0%"]);
  const lineOpacity = useTransform(p, [0.5, 0.62], [0, 1]);

  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  return (
    <section ref={ref} id="top" className="hero bg-ink" onPointerMove={move}>
      <div className="hero-stick graph relative overflow-clip bg-ink text-white">
        <Beams />
        <div className="wrap relative flex h-svh min-h-[35rem] flex-col pb-14 pt-20 md:pb-0 lg:grid lg:grid-cols-[auto_1fr] lg:items-end lg:gap-x-6">
          <motion.div
            style={still ? undefined : { x: textX, opacity: textOpacity, visibility }}
            data-in=""
            className="hero-text relative z-10 lg:self-center lg:pb-16"
          >
            <p lang="si" className="fade font-display text-[clamp(1.5rem,3.4vw,3rem)] font-semibold leading-snug text-sun">
              සමිත ප්‍රනාන්දු
            </p>
            <h1 className="font-display text-[clamp(3.4rem,19vw,8rem)] font-extrabold uppercase leading-[.8] lg:text-[clamp(6rem,10.6vw,11.5rem)]">
              <Letters text="Samitha" />
              <br />
              <Letters text="Fernando" from={4} />
            </h1>
            <p className="fade mt-5 max-w-[30rem] text-mist sm:text-lg lg:text-xl">
              Mathematics for grades 6 to 11, in Sinhala and English medium. In class at Kiribathgoda, or online.
            </p>
            <div className="fade mt-6 flex flex-wrap gap-2 sm:gap-3">
              <a className="btn btn-sun max-sm:!px-4" href={wa("Hello Sir, I would like to join your mathematics class.")}>
                Join on WhatsApp
              </a>
              <a className="btn btn-ghost max-sm:!px-4 max-[359px]:!hidden" href="#classes">
                See class times
              </a>
            </div>
          </motion.div>

          <div className="relative mt-6 min-h-0 flex-1 lg:mt-0 lg:h-[min(47rem,82svh)] lg:flex-none">
            <div className="absolute bottom-0 left-1/2 aspect-[1/1.06] h-full -translate-x-1/2 lg:h-auto lg:w-full lg:max-w-[min(44rem,78svh)]">
              <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                <g ref={dome}>
                  <path className="dome" d="M0 1000Q500 -920 1000 1000Z" fill="var(--color-sun)" />
                </g>
              </svg>
              <div className="absolute inset-0 overflow-clip">
                <motion.div style={still ? undefined : { y: manY }} className="absolute inset-0">
                  <div className="man absolute inset-0">
                    <Photo
                      name="cutout"
                      eager
                      vw="(min-width: 1024px) 32vw, 62vw"
                      alt="Samitha Fernando smiling, holding a yellow O/L mathematics seminar paper"
                      className="absolute bottom-[-2%] left-1/2 h-[93%] w-auto max-w-none -translate-x-1/2"
                    />
                  </div>
                </motion.div>
              </div>
              <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                <motion.g style={{ x, y, opacity: still ? 1 : ballOpacity }}>
                  <motion.g style={{ rotate }}>
                    <Ball />
                  </motion.g>
                </motion.g>
              </svg>
            </div>
          </div>
        </div>

        {/* Inside the curve */}
        <div className="inside text-ink">
          <motion.p style={still ? undefined : { y: lineY, opacity: lineOpacity }} className="h-xl mx-auto max-w-[11ch] text-center">
            Every topic has a way in
          </motion.p>
          <ul aria-label="O/L mathematics topics" className="inside-list">
            {topics.map((topic, i) => (
              <Topic key={topic[0]} p={p} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
