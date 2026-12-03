"use client";

import { useState } from "react";
import { recommendations, wa, type Recommendation } from "@/data/content";

function Card({ r, tilt = 0 }: { r: Recommendation; tilt?: number }) {
  return (
    <figure className="bg-white p-7 sm:p-9" style={{ rotate: `${tilt}deg` }}>
      <blockquote className="whitespace-pre-line text-xl leading-relaxed [overflow-wrap:anywhere]">{r.text}</blockquote>
      <figcaption className="mt-6 [overflow-wrap:anywhere]">
        <span className="h-md block">{r.name}</span>
        <span className="text-mute">{r.batch}</span>
      </figcaption>
    </figure>
  );
}

export function Recommend() {
  const [form, setForm] = useState<Recommendation>({ name: "", batch: "", text: "" });
  const set = (k: keyof Recommendation) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Recommendation for your website\n\n${form.text}\n\n${form.name}, ${form.batch}\nYou may publish this with my name.`;
    window.open(wa(msg), "_blank", "noopener");
  };

  return (
    <>
      {recommendations.length > 0 && (
        <div className="mb-20 gap-6 md:columns-2 lg:columns-3">
          {recommendations.map((r, i) => (
            <div key={r.name + i} className="mb-6 break-inside-avoid">
              <Card r={r} tilt={[-0.8, 0.5, -0.3, 0.9][i % 4]} />
            </div>
          ))}
        </div>
      )}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
        <form onSubmit={send} className="grid gap-5">
          <label className="grid gap-1.5 font-bold">
            Your name
            <input className="field font-normal" required maxLength={60} autoComplete="name" value={form.name} onChange={set("name")} />
          </label>
          <label className="grid gap-1.5 font-bold">
            Your O/L year
            <input className="field font-normal" required maxLength={30} value={form.batch} onChange={set("batch")} />
          </label>
          <label className="grid gap-1.5 font-bold">
            What do you remember about his classes?
            <textarea className="field font-normal" required rows={5} maxLength={500} value={form.text} onChange={set("text")} />
          </label>
          <button className="btn btn-ink">Send it on WhatsApp</button>
          <p className="text-mute">
            WhatsApp opens with your words ready to send. The message says he may publish them with your name.
          </p>
        </form>
        <div className="bg-sun p-6 sm:p-12" aria-hidden="true">
          <p className="mb-4 font-bold">Your card</p>
          <Card
            tilt={-1}
            r={{
              name: form.name || "Your name",
              batch: form.batch || "Your O/L year",
              text: form.text || "Your words appear here as you type.",
            }}
          />
        </div>
      </div>
    </>
  );
}
