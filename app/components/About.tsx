const experience = [
  {
    period: "Aug 2024 – Present",
    role: "Computer Science & Engineering, Sogang University",
    text: "Academic Excellence Award for the top 1% in Fall 2024. Leading the VisionX capstone team and co-hosting freeCodeCamp Seoul. Expected graduation August 2028.",
  },
  {
    period: "Jan – Aug 2024",
    role: "University preparation and community",
    text: "Studied math on my own and prepared my university application. Co-hosted freeCodeCamp Seoul, where I spent a lot of time networking and supporting the community. Also learned Korean Sign Language.",
  },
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
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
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
              I speak Polish (Native), English (C2) and Korean (C1). I also co-host{" "}
              <a
                href="https://www.meetup.com/fccseoul/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-sm focus-visible:outline-2 focus-visible:outline-foreground"
              >
                <span className="text-foreground underline decoration-accent decoration-4 underline-offset-4 group-hover:bg-accent group-hover:text-black">freeCodeCamp Seoul</span>
              </a>
              , so come say hi.
            </p>
          </div>

          <h3 className="mt-16 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Experience &amp; education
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