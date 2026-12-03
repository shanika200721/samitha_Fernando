"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Ball } from "./ball";
import { useStill } from "./still";

const G = 9.8;
const ROPE = 70; // metres
const SCALE = 7.4; // drawing units per metre
const W = 1000;
const GROUND = 470;
const LEFT = 30;
// Celebration: sideways, up and radius for each spark
const BURST = Array.from({ length: 34 }, (_, i) => [
  Math.round(Math.cos(i * 2.4) * (60 + ((i * 37) % 170))),
  -90 - ((i * 53) % 210),
  4 + ((i * 7) % 8),
]);

export function Shot() {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(26);
  const [result, setResult] = useState("Set the angle and the speed, then play.");
  const [busy, setBusy] = useState(false);
  const [six, setSix] = useState(false);
  const still = useStill();
  const t = useMotionValue(0);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  useEffect(() => () => run.current?.stop(), []);

  const rad = (angle * Math.PI) / 180;
  const range = (speed ** 2 * Math.sin(2 * rad)) / G;
  const peak = (speed * Math.sin(rad)) ** 2 / (2 * G);
  const a = G / (2 * (speed * Math.cos(rad)) ** 2);

  const flight = { range, peak };
  const x = useTransform(t, (v) => LEFT + v * flight.range * SCALE);
  const y = useTransform(t, (v) => GROUND - 24 - 4 * flight.peak * SCALE * v * (1 - v));
  const rotate = useTransform(t, (v) => v * 720);

  const change = (set: (n: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(Number(e.target.value));
    t.set(0);
    setSix(false);
    setResult("Ready. Play the shot.");
  };

  const play = async () => {
    const said =
      range >= ROPE
        ? `Six! It carried ${range.toFixed(1)} m, over the ${ROPE} m rope.`
        : `It landed at ${range.toFixed(1)} m, ${(ROPE - range).toFixed(1)} m short of the rope.`;
    setBusy(true);
    setSix(false);
    if (still) {
      t.set(1);
    } else {
      t.set(0);
      run.current = animate(t, 1, { duration: Math.min(2.4, 0.7 + peak / 18), ease: "linear" });
      await run.current;
    }
    setResult(said);
    setSix(range >= ROPE);
    setBusy(false);
  };

  const end = LEFT + range * SCALE;
  const rope = LEFT + ROPE * SCALE;
  const base = GROUND - 24;

  return (
    <div className="relative">
      {six && !still && (
        <p className="six" aria-hidden="true">
          Six!
        </p>
      )}
      <svg
        viewBox={`0 115 ${W} 375`}
        className="block w-full overflow-visible"
        role="img"
        aria-label={`Path of a ball hit at ${angle} degrees and ${speed} metres per second`}
      >
        <line x1="0" x2={W} y1={GROUND} y2={GROUND} stroke="var(--color-mist)" strokeWidth="3" />
        {[20, 40, 60, 80, 100, 120].map((m) => (
          <line key={m} x1={LEFT + m * SCALE} x2={LEFT + m * SCALE} y1={GROUND} y2={GROUND + 14} stroke="var(--color-mist)" strokeWidth="3" />
        ))}
        <rect x={rope - 6} y={GROUND - 46} width="12" height="46" fill="var(--color-sun)" />
        <text x={rope} y={GROUND - 62} textAnchor="middle" fill="var(--color-sun)" className="num text-[38px] font-bold">
          {ROPE} m
        </text>
        <path
          d={`M${LEFT} ${base}Q${(LEFT + end) / 2} ${base - 2 * peak * SCALE} ${end} ${base}`}
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeDasharray="2 14"
          strokeLinecap="round"
        />
        {six &&
          !still &&
          BURST.map(([dx, dy, r], i) => (
            <motion.circle
              key={i}
              cx={end}
              cy={base}
              r={r}
              fill={i % 3 ? "var(--color-sun)" : "#fff"}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: dx, y: [0, dy, dy + 160], opacity: [1, 1, 0] }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          ))}
        <motion.g style={{ x, y }}>
          <motion.g style={{ rotate, scale: 0.8 }}>
            <Ball />
          </motion.g>
        </motion.g>
      </svg>

      <p className="num mt-5 text-center text-[clamp(1.6rem,4.4vw,3rem)] font-semibold">
        y = {Math.tan(rad).toFixed(2)}x − {a.toFixed(4)}x²
      </p>

      <div className="mt-6 grid items-end gap-x-10 gap-y-5 md:grid-cols-[1fr_1fr_auto]">
        <label className="block">
          <span className="flex items-baseline justify-between">
            Angle <b className="num text-2xl">{angle}°</b>
          </span>
          <input type="range" min={15} max={60} value={angle} disabled={busy} onChange={change(setAngle)} />
        </label>
        <label className="block">
          <span className="flex items-baseline justify-between">
            Speed off the bat <b className="num text-2xl">{speed} m/s</b>
          </span>
          <input type="range" min={15} max={34} value={speed} disabled={busy} onChange={change(setSpeed)} />
        </label>
        <button type="button" onClick={play} disabled={busy} className="btn btn-sun">
          Play the shot
        </button>
      </div>
      <p aria-live="polite" className="mt-5 min-h-16 text-xl font-semibold text-sun">
        {result}
      </p>
      <p className="text-mist">No air resistance here, as in the textbook.</p>
    </div>
  );
}
