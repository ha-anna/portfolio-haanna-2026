"use client";

import { useEffect, useRef, useState } from "react";
import Flower from "./Flower";
import { fill } from "../lib/fill";
import type { Content } from "../lib/content";

const themes = [
  "border-black/5 bg-accent text-black",
  "border-black bg-black text-accent dark:border-white/20",
  "border-zinc-200 bg-white text-black",
];

export default function Hero({ t }: { t: Content["hero"] }) {
  const [active, setActive] = useState(0);
  const cards = t.cards.map((card, id) => ({ ...card, id, theme: themes[id] }));

  const nextCard = () => {
    setActive((current) => (current + 1) % cards.length);
  };

  const prevCard = () => {
    setActive((current) => (current - 1 + cards.length) % cards.length);
  };

  // Swiping. While a finger is down the front card is moved straight on the
  // element (no React re-render per pointer move), and only the final
  // decision goes through state. Vertical drags are left to the browser so
  // the page still scrolls (touch-action: pan-y below).
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const keepFocus = useRef(false);

  // After an arrow key the old front card becomes inert, so focus would be lost.
  // Move it to the new front card so the next arrow key still works.
  useEffect(() => {
    if (!keepFocus.current) return;
    keepFocus.current = false;
    cardEls.current[active]?.querySelector("button")?.focus({ preventScroll: true });
  }, [active]);
  const drag = useRef({ id: -1, x: 0, y: 0, dx: 0, t: 0, active: false, moved: false, raf: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, t: e.timeStamp, active: false, moved: false, raf: 0 };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;

    if (!d.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      d.active = true;
      d.moved = true;
      // Capture only now, so a plain tap on the link inside a card still works.
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.style.userSelect = "none";
      const el = cardEls.current[active];
      if (el) el.style.transition = "none";
    }

    d.dx = dx;
    if (!d.raf) {
      d.raf = requestAnimationFrame(() => {
        d.raf = 0;
        const el = cardEls.current[active];
        if (el) el.style.translate = `${d.dx}px 0`;
      });
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    if (d.raf) cancelAnimationFrame(d.raf);
    d.raf = 0;
    d.id = -1;

    if (!d.active) return;
    d.active = false;
    e.currentTarget.style.userSelect = "";
    // The click that may follow a swipe comes right away; after that, clicks count again.
    window.setTimeout(() => {
      drag.current.moved = false;
    }, 50);

    // Hand the card back to its CSS classes so it animates to wherever it belongs.
    const el = cardEls.current[active];
    if (el) {
      el.style.transition = "";
      el.style.translate = "";
    }

    const speed = Math.abs(d.dx) / Math.max(e.timeStamp - d.t, 1);
    const far = Math.abs(d.dx) > 60 || (Math.abs(d.dx) > 20 && speed > 0.5);
    if (cancelled || !far) return;
    if (d.dx < 0) nextCard();
    else prevCard();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      keepFocus.current = true;
      nextCard();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      keepFocus.current = true;
      prevCard();
    }
  };

  return (
    <section id="home" className="relative min-h-[calc(100dvh-7rem)] overflow-hidden px-6 py-6 md:px-10 md:py-8">
      <div className="relative z-10 mx-auto flex max-w-7xl min-h-[calc(100dvh-10rem)] flex-col md:min-h-[calc(100dvh-9.5rem)]">
        {/* Main */}
        <div className="grid flex-1 items-center gap-16 py-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <p className="mb-7 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              <span className="block sm:inline">{t.eyebrow[0]}</span>
              <span className="hidden sm:inline"> · </span>

              <span className="block sm:inline">{t.eyebrow[1]}</span>
            </p>

            <h1 className="max-w-3xl text-[2.75rem] font-extrabold leading-[1.14] tracking-[-0.05em] sm:text-6xl lg:text-[3.1rem] xl:text-[4.25rem]">
              <span className="block">{t.greeting}</span>
              {t.headlineBefore}{" "}
              <span className="whitespace-nowrap bg-accent px-2 text-black">{t.headlineHighlight}</span>
            </h1>

            <p className="mt-10 max-w-md text-base leading-7 text-zinc-500 md:text-lg">
              {t.intro}
            </p>
          </div>

          {/* Card deck */}
          <div className="flex flex-col items-center justify-center">
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label={t.deckLabel}
              onKeyDown={onKeyDown}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => endDrag(e, false)}
              onPointerCancel={(e) => endDrag(e, true)}
              className="relative h-[480px] w-[330px] touch-pan-y sm:h-[520px] sm:w-[360px]"
            >
              <p className="sr-only" aria-live="polite">
                {fill(t.cardStatus, { n: active + 1, total: cards.length, title: cards[active].title })}
              </p>
              {cards.map((card, index) => {
                const position = (index - active + cards.length) % cards.length;

                const isFront = position === 0;

                return (
                  <div
                    key={card.id}
                    ref={(el) => {
                      cardEls.current[index] = el;
                    }}
                    inert={!isFront}
                    className={`
                      keep-light absolute inset-0 w-full rounded-[2rem]
                      border ${card.theme}
                      overflow-hidden p-7 text-left
                      shadow-2xl
                      will-change-transform
                      transition-[transform,translate,rotate,scale,opacity] duration-700 ease-out motion-reduce:transition-none
                      ${isFront ? "" : "pointer-events-none"}
                      ${position === 0
                        ? "z-30 rotate-[-3deg] scale-100 opacity-100"
                        : position === 1
                          ? "z-20 translate-x-8 translate-y-5 rotate-[7deg] scale-[0.94] opacity-80"
                          : "z-10 translate-x-16 translate-y-10 rotate-[14deg] scale-[0.88] opacity-50"
                      }
                    `}
                  >
                    {/* The whole card shuffles. The link sits above this layer. */}
                    <button
                      onClick={() => {
                        // A swipe ends with a click on some browsers. Ignore that one.
                        if (drag.current.moved) {
                          drag.current.moved = false;
                          return;
                        }
                        if (isFront) nextCard();
                      }}
                      disabled={!isFront}
                      aria-label={t.shuffle}
                      className={`absolute inset-0 ${isFront ? "cursor-pointer" : ""}`}
                    />

                    <Flower className={`pointer-events-none absolute -right-14 -top-14 h-48 w-48 ${card.id === 0 ? "text-white" : "text-accent"}`} />

                    {/* Content */}
                    <div className="pointer-events-none relative flex h-full flex-col justify-between">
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

                        {card.link && (
                          <a
                            href={card.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isFront ? 0 : -1}
                            className="pointer-events-auto mt-4 inline-block py-1 text-sm font-medium"
                          >
                            <span className="underline decoration-accent decoration-4 underline-offset-4">
                              {card.link.label} &#x2197;&#xFE0E;
                            </span>
                          </a>
                        )}
                      </div>

                      {/* Bottom */}
                      <div className="flex items-end justify-between">
                        <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">
                          Ha Anna
                        </span>

                        {isFront && (
                          <span className="text-xs opacity-70">
                            {t.shuffle} &#x2197;&#xFE0E;
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Deck indicator */}
            <div className="mt-8 flex items-center gap-3">
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  onClick={() => setActive(index)}
                  aria-label={fill(t.cardLabel, { n: index + 1 })}
                  aria-current={index === active}
                  className={`h-1.5 rounded-full transition-all duration-500 motion-reduce:transition-none ${index === active
                      ? "w-8 bg-zinc-900"
                      : "w-1.5 bg-zinc-500 hover:bg-zinc-700"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex items-end justify-between border-t border-zinc-200/80 pt-4 text-xs text-zinc-500">
          <span>{t.scroll} ↓</span>

          <div className="hidden gap-5 sm:flex">
            <a
              href={t.cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              CV &#x2197;&#xFE0E;
            </a>

            <a
              href="https://github.com/ha-anna"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              GitHub &#x2197;&#xFE0E;
            </a>

            <a
              href="https://www.linkedin.com/in/ha-anna"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              LinkedIn &#x2197;&#xFE0E;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}