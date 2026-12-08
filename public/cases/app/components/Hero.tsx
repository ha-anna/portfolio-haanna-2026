"use client";

import { useState } from "react";
import Flower from "./Flower";

type Card = {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  theme: string;
};

const cards: Card[] = [
  {
    id: 0,
    eyebrow: "01 — EXPERIENCE",
    title: "I’ve met real users.",
    description:
      "I’ve built web and mobile products professionally. People rarely click where you expect.",
    theme: "border-black/5 bg-accent text-black",
  },
  {
    id: 1,
    eyebrow: "02 — CURRENT FOCUS",
    title: "I wonder how machines see.",
    description:
      "So far I’ve shown them chest X-rays and hand signs.",
    theme: "border-black bg-black text-accent",
  },
  {
    id: 2,
    eyebrow: "03 — PLAY",
    title: "Go on, tap it.",
    description:
      "I use NFC stickers to make my websites pop up on people’s phones. They love it, and so do I.",
    theme: "border-zinc-200 bg-white text-black",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  const nextCard = () => {
    setActive((current) => (current + 1) % cards.length);
  };

  return (
    <section id="home" className="relative min-h-[calc(100dvh-7rem)] overflow-hidden px-6 py-6 md:px-10 md:py-8">
      <div className="relative z-10 flex min-h-[calc(100dvh-10rem)] flex-col md:min-h-[calc(100dvh-9.5rem)]">
        {/* Main */}
        <div className="grid flex-1 items-center gap-16 py-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <p className="mb-7 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              <span className="block sm:inline">Software Engineer</span>
              <span className="hidden sm:inline"> · </span>

              <span className="block sm:inline">AI Products &amp; Computer Vision</span>
              <span className="hidden sm:inline"> · </span>

              <span className="block sm:inline">Seoul</span>
            </p>

            <h1 className="max-w-3xl text-[3.25rem] font-extrabold leading-[1.14] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-[4.5rem]">
              I build AI products, especially ones{" "}
              <span className="box-decoration-clone bg-accent px-2">that can see.</span>
            </h1>

            <p className="mt-10 max-w-md text-base leading-7 text-zinc-500 md:text-lg">
              Hi, I’m Anna. I’m a CS student at Sogang with professional software experience, and I like making models usable by actual people.
            </p>
          </div>

          {/* Card deck */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative h-[480px] w-[330px] sm:h-[520px] sm:w-[360px]">
              {cards.map((card, index) => {
                const position = (index - active + cards.length) % cards.length;

                const isFront = position === 0;

                return (
                  <button
                    key={card.id}
                    onClick={isFront ? nextCard : undefined}
                    disabled={!isFront}
                    className={`
                      absolute inset-0 w-full rounded-[2rem]
                      border ${card.theme}
                      overflow-hidden p-7 text-left
                      shadow-2xl
                      will-change-transform
                      transition-[transform,opacity] duration-700 ease-out
                      ${isFront ? "cursor-pointer" : "pointer-events-none"}
                      ${position === 0
                        ? "z-30 rotate-[-3deg] scale-100 opacity-100"
                        : position === 1
                          ? "z-20 translate-x-8 translate-y-5 rotate-[7deg] scale-[0.94] opacity-80"
                          : "z-10 translate-x-16 translate-y-10 rotate-[14deg] scale-[0.88] opacity-50"
                      }
                    `}
                  >
                    <Flower className={`absolute -right-14 -top-14 h-48 w-48 ${card.id === 0 ? "text-white" : "text-accent"}`} />

                    {/* Content */}
                    <div className="relative flex h-full flex-col justify-between">
                      {/* Top */}
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-70">
                          {card.eyebrow}
                        </span>

                      </div>

                      {/* Middle */}
                      <div>
                        <h2 className="max-w-[280px] text-4xl font-extrabold leading-[1] tracking-[-0.04em] sm:text-[2.75rem]">
                          {card.title}
                        </h2>

                        <p className="mt-6 max-w-[270px] text-sm leading-6 opacity-70">
                          {card.description}
                        </p>
                      </div>

                      {/* Bottom */}
                      <div className="flex items-end justify-between">
                        <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">
                          Ha Anna
                        </span>

                        {isFront && (
                          <span className="text-xs opacity-70">
                            click to shuffle ↗
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Deck indicator */}
            <div className="mt-8 flex items-center gap-3">
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  onClick={() => setActive(index)}
                  aria-label={`Show card ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${index === active
                      ? "w-8 bg-zinc-900"
                      : "w-1.5 bg-zinc-300 hover:bg-zinc-500"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex items-end justify-between border-t border-zinc-200/80 pt-4 text-xs text-zinc-500">
          <span>Scroll to explore ↓</span>

          <div className="hidden gap-5 sm:flex">
            <a
              href="https://github.com/ha-anna"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ha-anna"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}