import Flower from "./Flower";
import type { Content } from "../lib/content";

export default function Contact({ t }: { t: Content["contact"] }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-accent px-6 py-24 text-black md:px-10 md:py-40"
    >
      <Flower className="absolute -bottom-24 -right-24 h-80 w-80 text-white" />

      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-black/70">
            {t.label}
          </p>
        </div>

        <div>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-6xl">
            {t.heading}
          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-black/70 md:text-lg">
            {t.text}
          </p>

          <a
            href="mailto:anna@haanna.com"
            className="group mt-10 inline-flex items-center gap-3 border-b border-black pb-1 text-lg font-medium"
          >
            anna@haanna.com&#x2197;&#xFE0E;
          </a>

          <div className="mt-16 flex gap-6 text-sm text-black/70">
            <a
              href={t.cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-black"
            >
              CV&#x2197;&#xFE0E;
            </a>

            <a
              href="https://github.com/ha-anna"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-black"
            >
              GitHub&#x2197;&#xFE0E;
            </a>

            <a
              href="https://www.linkedin.com/in/ha-anna/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-black"
            >
              LinkedIn &#x2197;&#xFE0E;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}