"use client";

import { useEffect, useState } from "react";
import { contact, wa } from "@/data/content";

const links = [
  ["Profile", "#profile"],
  ["Classes", "#classes"],
  ["Seminars", "#seminars"],
  ["Cricket", "#cricket"],
  ["Life", "#life"],
  ["Recommendations", "#recommendations"],
  ["Contact", "#contact"],
];
const join = wa("Hello Sir, I would like to join your mathematics class.");

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-ink text-white">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#top" onClick={() => setOpen(false)} className="py-2 font-display text-2xl font-bold">
            Samitha Fernando
          </a>
          <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="py-2 transition-colors hover:text-sun">
                {label}
              </a>
            ))}
          </nav>
          <a href={join} className="btn btn-sun !hidden !min-h-11 xl:!inline-flex">
            Join a class
          </a>
          <button
            type="button"
            className="-mr-2 min-h-11 px-2 font-bold xl:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div className="progress h-1 bg-sun" aria-hidden="true" />
        <nav
          id="menu"
          data-lenis-prevent
          aria-label="Menu"
          hidden={!open}
          className="h-[calc(100dvh-4.25rem)] overflow-y-auto bg-ink pb-28 pt-4 xl:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="wrap block py-1.5 font-display text-[clamp(2rem,10.5vw,2.6rem)] font-bold uppercase leading-tight"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 bg-ink pb-[env(safe-area-inset-bottom)] font-bold md:hidden">
        <a href={`tel:${contact.phones[0].tel}`} className="grid min-h-14 place-items-center text-white">
          Call
        </a>
        <a href={join} className="grid min-h-14 place-items-center bg-sun text-ink">
          WhatsApp
        </a>
      </div>
    </>
  );
}
