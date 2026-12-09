"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { createCurl, type Curl } from "../lib/pageCurl";
import { fill } from "../lib/fill";
import type { Content } from "../lib/content";

const TURN_MS = 800;

// A clickable area of the current page, as percentages of the frame.
type PageLink = { url: string; left: number; top: number; width: number; height: number };

// dir: 1 = turning to the next page, -1 = bringing the previous page back.
type Turn = {
  dir: 1 | -1;
  sheet: HTMLCanvasElement; // the page that bends
  under: HTMLCanvasElement; // the page lying beneath it
  tilt: number;
  progress: number; // 0 to 1, measured from where this turn started
};

export default function PdfDeck({ file, title, t }: { file: string; title: string; t: Content["cases"]["deck"] }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLCanvasElement>(null);
  const curlRef = useRef<HTMLCanvasElement>(null);
  const curl = useRef<Curl | null>(null);
  const cache = useRef(new Map<string, Promise<HTMLCanvasElement>>());
  const turn = useRef<Turn | null>(null);
  const start = useRef<{ x: number; y: number; time: number } | null>(null);
  const animation = useRef(0);
  const busy = useRef(false);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [width, setWidth] = useState(0);
  const [ratio, setRatio] = useState(16 / 9);
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(false);
  const [turning, setTurning] = useState(false);
  const [links, setLinks] = useState<{ page: number; items: PageLink[] }>({ page: 0, items: [] });

  const total = pdf?.numPages ?? 0;
  const canGo = (dir: 1 | -1) => (dir === 1 ? page < total : page > 1);

  // Don't download the PDF or the viewer until the reader gets close to it.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;

    (async () => {
      try {
        // The minified build avoids a crash in "next dev --webpack".
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.min.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();

        const task = pdfjs.getDocument(file);
        destroy = () => void task.destroy();
        const loaded = await task.promise;
        const first = (await loaded.getPage(1)).getViewport({ scale: 1 });

        if (!cancelled) {
          setRatio(first.width / first.height);
          setPdf(loaded);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [file, near]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(frame);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);

  // Each page is drawn once into an off-screen canvas the size of the frame.
  const render = (number: number) => {
    const key = `${number}-${width}`;
    let result = cache.current.get(key);
    if (!result) {
      result = (async () => {
        const source = await pdf!.getPage(number);
        const base = source.getViewport({ scale: 1 });
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        const buffer = document.createElement("canvas");
        buffer.width = Math.round(width * scale);
        buffer.height = Math.round((width / ratio) * scale);
        const fit = Math.min(buffer.width / base.width, buffer.height / base.height);
        const content = document.createElement("canvas");
        content.width = Math.round(base.width * fit);
        content.height = Math.round(base.height * fit);
        await source.render({ canvas: content, viewport: source.getViewport({ scale: fit }) }).promise;
        const context = buffer.getContext("2d")!;
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, buffer.width, buffer.height);
        context.drawImage(content, (buffer.width - content.width) / 2, (buffer.height - content.height) / 2);
        return buffer;
      })();
      cache.current.set(key, result);
    }
    return result;
  };

  const show = (source: HTMLCanvasElement) => {
    const canvas = baseRef.current;
    if (!canvas) return;
    canvas.width = source.width;
    canvas.height = source.height;
    canvas.getContext("2d")?.drawImage(source, 0, 0);
  };

  // Show the current page and prepare its neighbours.
  useEffect(() => {
    if (!pdf || !width) return;
    let cancelled = false;

    render(page)
      .then((canvas) => {
        if (cancelled) return;
        show(canvas);
        // Set up WebGL now so the first turn doesn't stutter.
        curl.current ??= curlRef.current ? createCurl(curlRef.current) : null;
        curl.current?.clear();
        busy.current = false;
        setTurning(false);

        // Keep only nearby pages. Phones have little memory for canvases.
        for (const [key, cached] of cache.current) {
          const [number, size] = key.split("-").map(Number);
          if (Math.abs(number - page) <= 1 && size === width) continue;
          cache.current.delete(key);
          void cached.then((old) => (old.width = old.height = 0)).catch(() => {});
        }

        for (const next of [page - 1, page + 1]) {
          if (next >= 1 && next <= pdf.numPages) void render(next).catch(() => {});
        }
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
    };
    // render and show only depend on the values listed here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdf, page, width, ratio]);

  // The canvas is only a picture, so lay real links over the places the PDF has them.
  useEffect(() => {
    if (!pdf) return;
    let cancelled = false;

    (async () => {
      const source = await pdf.getPage(page);
      const view = source.getViewport({ scale: 1 });
      const annotations = await source.getAnnotations();
      // The frame is "ratio" wide and 1 tall. The page is centred inside it.
      const fit = Math.min(ratio / view.width, 1 / view.height);
      const offsetX = (ratio - view.width * fit) / 2;
      const offsetY = (1 - view.height * fit) / 2;

      const items = annotations
        .filter((item) => item.subtype === "Link" && item.url)
        .map((item) => {
          const [x1, y1, x2, y2] = view.convertToViewportRectangle(item.rect);
          return {
            url: item.url as string,
            left: ((offsetX + Math.min(x1, x2) * fit) / ratio) * 100,
            top: (offsetY + Math.min(y1, y2) * fit) * 100,
            width: ((Math.abs(x2 - x1) * fit) / ratio) * 100,
            height: Math.abs(y2 - y1) * fit * 100,
          };
        });
      if (!cancelled) setLinks({ page, items });
    })().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [pdf, page, ratio]);

  const paint = () => {
    const current = turn.current;
    if (!current) return;
    // Going back plays the same motion in reverse.
    const amount = current.dir === 1 ? current.progress : 1 - current.progress;
    curl.current?.draw(current.sheet, amount, current.tilt);
  };

  const prepare = async (dir: 1 | -1, tilt: number) => {
    const [here, there] = await Promise.all([render(page), render(page + dir)]);
    curl.current ??= curlRef.current ? createCurl(curlRef.current) : null;
    if (!curl.current) return null;
    return {
      dir,
      tilt,
      progress: 0,
      sheet: dir === 1 ? here : there,
      under: dir === 1 ? there : here,
    } satisfies Turn;
  };

  const begin = (next: Turn) => {
    turn.current = next;
    setTurning(true);
    paint(); // cover the page first, then swap what is underneath
    show(next.under);
  };

  // Animate to the end (turn the page) or back to where it started.
  const settle = (complete: boolean) => {
    const current = turn.current;
    if (!current) return;
    busy.current = true;
    const from = current.progress;
    const to = complete ? 1 : 0;
    const duration = Math.max(TURN_MS * Math.abs(to - from), 150);
    let startTime = 0;

    const step = (time: number) => {
      startTime ||= time;
      const t = Math.min((time - startTime) / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      current.progress = from + (to - from) * eased;
      paint();
      if (t < 1) {
        animation.current = requestAnimationFrame(step);
        return;
      }
      turn.current = null;
      if (complete) {
        setPage((value) => value + current.dir);
      } else {
        render(page).then((canvas) => {
          show(canvas);
          curl.current?.clear();
          busy.current = false;
          setTurning(false);
        });
      }
    };
    animation.current = requestAnimationFrame(step);
  };

  // Used by the buttons and the arrow keys.
  const go = async (dir: 1 | -1) => {
    if (busy.current || turn.current || !canGo(dir)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    busy.current = true;
    const next = still ? null : await prepare(dir, 0.3).catch(() => null);
    if (!next) {
      setPage((value) => value + dir);
      return;
    }
    begin(next);
    settle(true);
  };

  const preparing = useRef(false);
  const latest = useRef(0);

  const drag = async (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = start.current;
    if (!origin || busy.current || !width) return;
    const x = event.clientX - origin.x;
    const y = event.clientY - origin.y;
    if (!turn.current && (Math.abs(x) < 6 || Math.abs(x) < Math.abs(y))) return;
    const dir: 1 | -1 = turn.current?.dir ?? (x < 0 ? 1 : -1);
    if (!canGo(dir)) return;
    latest.current = Math.min(Math.max((dir === 1 ? -x : x) / (width * 0.9), 0), 1);

    if (!turn.current) {
      if (preparing.current) return;
      preparing.current = true;
      const box = event.currentTarget.getBoundingClientRect();
      // Lift from whichever corner is nearer to where the page was grabbed.
      const tilt = origin.y > box.top + box.height / 2 ? 0.3 : -0.3;
      const next = await prepare(dir, tilt).catch(() => null);
      preparing.current = false;
      if (!next || start.current !== origin) return;
      begin(next);
    }
    turn.current!.progress = latest.current;
    paint();
  };

  const release = (event: React.PointerEvent, cancelled: boolean) => {
    const origin = start.current;
    start.current = null;
    if (!origin || busy.current) return;
    const current = turn.current;
    if (!current) {
      // No curl (no WebGL, or a very quick flick): still turn the page.
      const x = event.clientX - origin.x;
      if (!cancelled && Math.abs(x) > 60 && Math.abs(x) > Math.abs(event.clientY - origin.y)) {
        void go(x < 0 ? 1 : -1);
      }
      return;
    }
    const flick = Date.now() - origin.time < 300 && current.progress > 0.04;
    settle(!cancelled && (flick || current.progress > 0.3));
  };

  return (
    <div
      role="group"
      aria-label={fill(t.pageLabel, { title, page, total: total || 1 })}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") void go(-1);
        if (event.key === "ArrowRight") void go(1);
      }}
      className="rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <div className="rounded-[1.5rem] bg-accent p-3 sm:p-6">
        <div
          ref={frameRef}
          style={{ aspectRatio: ratio, touchAction: "pan-y pinch-zoom" }}
          onPointerDown={(event) => {
            if (busy.current || event.button !== 0) return;
            start.current = { x: event.clientX, y: event.clientY, time: Date.now() };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => void drag(event)}
          onPointerUp={(event) => release(event, false)}
          onPointerCancel={(event) => release(event, true)}
          className="keep-light relative w-full cursor-grab select-none overflow-hidden rounded-md bg-white shadow-lg active:cursor-grabbing"
        >
          <canvas ref={baseRef} className="pointer-events-none absolute inset-0 h-full w-full" />
          <canvas ref={curlRef} className="pointer-events-none absolute inset-0 h-full w-full" />
          {!turning &&
            links.page === page &&
            links.items.map((link, index) => (
              <a
                key={`${page}-${index}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fill(t.openLink, { url: link.url.replace(/^https?:\/\//, "") })}
                draggable={false}
                // Keep a click on a link from starting a page drag.
                onPointerDown={(event) => event.stopPropagation()}
                style={{
                  left: `${link.left}%`,
                  top: `${link.top}%`,
                  width: `${link.width}%`,
                  height: `${link.height}%`,
                }}
                className="absolute cursor-pointer rounded-sm hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-black"
              />
            ))}
          {(failed || !pdf) && (
            <p className="absolute inset-0 flex items-center justify-center text-sm text-zinc-500">
              {failed ? t.failed : t.loading}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 text-sm">
        <a href={file} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
          {t.openPdf} &#x2197;&#xFE0E;
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void go(-1)}
            disabled={page <= 1}
            aria-label={t.previous}
            className="h-11 w-11 rounded-full border border-foreground disabled:opacity-30"
          >
            ←
          </button>
          <span aria-live="polite" className="min-w-14 text-center tabular-nums">
            {page} / {total || 1}
          </span>
          <button
            type="button"
            onClick={() => void go(1)}
            disabled={total > 0 && page >= total}
            aria-label={t.next}
            className="h-11 w-11 rounded-full border border-black bg-black text-accent dark:border-accent dark:bg-accent dark:text-black disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
