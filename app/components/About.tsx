import type { Content } from "../lib/content";

export default function About({ t }: { t: Content["about"] }) {
  return (
    <section
      id="about"
      className="px-6 py-24 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            {t.label}
          </p>
        </div>

        <div className="max-w-3xl">
          <p className="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-4xl md:leading-tight">
            {t.heading}
          </p>

          <div className="mt-10 space-y-6 text-base leading-7 text-zinc-500 md:text-lg md:leading-8">
            <p>
              {t.intro}
            </p>

            <p>
              {t.languages} <br/> {t.meetupBefore}{" "}
              <a
                href="https://www.meetup.com/fccseoul/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-sm focus-visible:outline-2 focus-visible:outline-foreground"
              >
                <span className="text-foreground underline decoration-accent decoration-4 underline-offset-4 group-hover:bg-accent group-hover:text-black">{t.meetupLink}</span>
              </a>
              {t.meetupAfter}
            </p>
          </div>

          <h3 className="mt-16 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            {t.experienceHeading}
          </h3>

          <ol className="mt-6 border-t border-zinc-200">
            {t.experience.map((job) => (
              <li key={job.period} className="grid gap-2 border-b border-zinc-200 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="text-sm text-zinc-500">{job.period}</span>
                <div>
                  <p className="font-extrabold">{job.role}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-500">{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}