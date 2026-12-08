"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

export default function PdfDeck({ file, title }: { file: string; title: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [width, setWidth] = useState(0);
  const [ratio, setRatio] = useState(16 / 9);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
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
  }, [file]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !width) return;
    let cancelled = false;
    let task: RenderTask | undefined;

    (async () => {
      try {
        const current = await pdf.getPage(page);
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;

        // Fit the page inside the frame, even if its shape differs from page 1.
        const base = current.getViewport({ scale: 1 });
        const fit = Math.min(width / base.width, width / ratio / base.height);
        const viewport = current.getViewport({
          scale: fit * Math.min(window.devicePixelRatio || 1, 2),
        });

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = `${base.width * fit}px`;
        canvas.style.height = `${base.height * fit}px`;

        task = current.render({ canvas, viewport });
        await task.promise;
      } catch (error) {
        if (!cancelled && (error as Error).name !== "RenderingCancelledException") {
          setFailed(true);
        }
      }
    })();

    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [pdf, page, width, ratio]);

  const total = pdf?.numPages ?? 0;
  const go = (step: number) =>
    setPage((current) => Math.min(Math.max(current + step, 1), total || 1));

  return (
    <div
      role="group"
      aria-label={`${title}, page ${page} of ${total || 1}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
      className="rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      <div className="rounded-[1.5rem] bg-accent p-3 sm:p-6">
        <div
          ref={frameRef}
          style={{ aspectRatio: ratio }}
          onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const moved = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
            touchX.current = null;
          }}
          className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-white"
        >
          <canvas ref={canvasRef} />
          {(failed || !pdf) && (
            <p className="absolute text-sm text-zinc-500">
              {failed ? "The preview could not load. Open the PDF below." : "Loading…"}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 text-sm">
        <a href={file} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
          Open PDF ↗
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className="h-11 w-11 rounded-full border border-black disabled:opacity-30"
          >
            ←
          </button>
          <span className="min-w-14 text-center tabular-nums">
            {page} / {total || 1}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={page >= total}
            aria-label="Next page"
            className="h-11 w-11 rounded-full border border-black bg-black text-accent disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
