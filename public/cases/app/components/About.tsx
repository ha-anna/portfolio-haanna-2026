const experience = [
  {
    period: "Jun 2023 – Jan 2024",
    role: "Software Engineer, Learn Korean In Korean",
    text: "Maintained and added features to a Korean learning web service with Vue, Nuxt and Node.js. Helped design and build a new AI conversation app in Flutter, including automated testing and deployment with GitHub Actions.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-24 md:px-10 md:py-40"
    >
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
            03 — About
          </p>
        </div>

        <div className="max-w-3xl">
          <p className="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-4xl md:leading-tight">
            From building products to understanding the systems behind them.
          </p>

          <div className="mt-10 space-y-6 text-base leading-7 text-zinc-500 md:text-lg md:leading-8">
            <p>
              I started out studying English and taught myself to code. That detour turned into professional software work, and eventually sent me back to university to learn what&apos;s underneath.
            </p>

            <p>
              I speak Polish, English and Korean (TOPIK Level 5). I also co-host freeCodeCamp Seoul, so come say hi.
            </p>
          </div>

          <h3 className="mt-16 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Experience
          </h3>

          <ol className="mt-6 border-t border-zinc-200">
            {experience.map((job) => (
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