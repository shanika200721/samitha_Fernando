"use client";

import { useEffect, useRef, useState } from "react";
import { Title } from "./fx";
import { useStill } from "./still";

type Dot = { x: number; y: number; hx: number; hy: number; tx: number; ty: number; d: number; s: number; lag: number };

/** Loose numbers drift around. Hold the button and they form a word. */
export function Hold() {
  const ref = useRef<HTMLCanvasElement>(null);
  const held = useRef(false);
  const [on, setOn] = useState(false);
  const still = useStill();

  const hold = (v: boolean) => {
    held.current = v;
    setOn(v);
  };

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const dpr = Math.min(devicePixelRatio, 2);
    const font = getComputedStyle(cv).fontFamily;
    let dots: Dot[] = [];
    let sprites: HTMLCanvasElement[][] = [];
    let W = 0;
    let H = 0;
    let k = 0;
    let id = 0;
    let live = true;

    const build = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      const small = W < 700;
      sprites = ["#b7c4e4", "#ffc61a"].map((c) =>
        [..."0123456789"].map((ch) => {
          const s = document.createElement("canvas");
          s.width = s.height = 24 * dpr;
          const g = s.getContext("2d")!;
          g.scale(dpr, dpr);
          g.font = `700 20px ${font}`;
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillStyle = c;
          g.fillText(ch, 12, 12);
          return s;
        }),
      );
      // Read the word's pixels to find where each number should land.
      const o = document.createElement("canvas");
      o.width = W;
      o.height = H;
      const g = o.getContext("2d", { willReadFrequently: true })!;
      g.font = `800 ${Math.min(W * 0.29, H * 0.75)}px ${font}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("SOLVED", W / 2, H / 2, W * 0.94);
      const px = g.getImageData(0, 0, W, H).data;
      const step = small ? 6 : Math.max(9, W / 135);
      dots = [];
      for (let y = step / 2; y < H; y += step)
        for (let x = step / 2; x < W; x += step) {
          if (px[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] < 128) continue;
          const hx = Math.random() * W;
          const hy = Math.random() * H;
          dots.push({
            x: hx, y: hy, hx, hy, tx: x, ty: y,
            d: Math.floor(Math.random() * 10),
            s: step * (1.2 + Math.random() * 0.8),
            lag: 0.05 + Math.random() * 0.1,
          });
        }
    };

    const loop = (ms: number) => {
      const go = held.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      k += ((go ? 1 : 0) - k) * (still ? 1 : 0.08);
      for (const p of dots) {
        const gx = go ? p.tx : p.hx + (still ? 0 : Math.sin(ms / 1700 + p.hy) * 16);
        const gy = go ? p.ty : p.hy + (still ? 0 : Math.cos(ms / 2100 + p.hx) * 16);
        const f = still ? 1 : p.lag;
        p.x += (gx - p.x) * f;
        p.y += (gy - p.y) * f;
        const near = go && Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) < 10;
        ctx.globalAlpha = near ? 1 : 0.35 + 0.5 * k;
        ctx.drawImage(sprites[near ? 1 : 0][p.d], p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
      id = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) id = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(() => {
      if (cv.clientWidth !== W || cv.clientHeight !== H) build();
    });
    // The word is measured with the real headline font, so wait for it.
    document.fonts.load(`800 40px ${font}`, "SOLVED").finally(() => {
      if (!live) return;
      build();
      ro.observe(cv);
      io.observe(cv);
    });
    return () => {
      live = false;
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(id);
    };
  }, [still]);

  const key = (e: React.KeyboardEvent) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!e.repeat) hold(e.type === "keydown");
  };

  return (
    <div className="wrap text-center">
      <Title>Too many numbers?</Title>
      <p className="mx-auto mt-5 max-w-[30rem] text-lg text-mist">Press and hold the button. Watch them fall into place.</p>
      <canvas ref={ref} aria-hidden="true" className="mt-6 block h-[34svh] min-h-52 w-full font-display lg:h-[44svh]" />
      <button
        type="button"
        className="hold"
        data-on={on || undefined}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          hold(true);
        }}
        onPointerUp={() => hold(false)}
        onPointerCancel={() => hold(false)}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={key}
        onKeyUp={key}
        onBlur={() => hold(false)}
      >
        {on ? "Keep holding" : "Hold to solve"}
      </button>
      <span className="sr-only" aria-live="polite">
        {on ? "The numbers form the word solved." : ""}
      </span>
    </div>
  );
}
