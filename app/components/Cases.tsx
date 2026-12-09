"use client";

import { useEffect, useState } from "react";
import { cases } from "../lib/cases";
import PdfDeck from "./PdfDeck";

export default function Cases() {
  const [activeId, setActiveId] = useState(cases[0]?.id);

  // Open the right case when someone follows a #case-<id> link.
  useEffect(() => {
    const openFromLink = () => {
      const match = cases.find((item) => window.location.hash === `#case-${item.id}`);
      if (!match) return;
      setActiveId(match.id);
      document.getElementById("cases")?.scrollIntoView();
    };

    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, []);

  const active = cases.find((item) => item.id === activeId) ?? cases[0];
  if (!active) return null;

  return (
    <section id="cases" className="px-5 pb-24 sm:px-6 md:px-10 md:pb-48">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          02 — Case studies
        </p>

        <h2 className="mb-8 text-4xl font-extrabold tracking-[-0.05em] md:text-6xl">
          {active.title}
        </h2>

        {cases.length > 1 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {cases.map((item) => (
              <a
                key={item.id}
                href={`#case-${item.id}`}
                aria-current={item.id === active.id ? "true" : undefined}
                className={`rounded-full border border-foreground text-sm dark:border-zinc-300 ${
                  item.id === active.id ? "bg-black dark:bg-accent" : ""
                }`}
              >
                <span className={`block px-4 py-2 ${item.id === active.id ? "text-accent dark:text-black" : ""}`}>
                  {item.title}
                </span>
              </a>
            ))}
          </div>
        )}

        {/* Slides are too small to read on a phone, so phones just get the file. */}
        <a
          href={active.file}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-black text-sm font-medium dark:bg-accent md:hidden"
        >
          <span className="block px-6 py-3 text-accent dark:text-black">Read the case study (PDF) &#x2197;&#xFE0E;</span>
        </a>
        <div className="hidden md:block">
          <PdfDeck key={active.file} file={active.file} title={active.title} />
        </div>
      </div>
    </section>
  );
}
