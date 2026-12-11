"use client";

import { useState } from "react";
import Flower from "./Flower";
import type { Content } from "../lib/content";
import { cases } from "../lib/cases";
import Image from "next/image";

// Fixed facts about each project. The wording lives in lib/content.ts.
const projects: {
  number: string;
  tech: string[];
  github?: string;
  demo?: string;
  caseId?: string;
  visual: "knowledge" | "ascii" | "asl" | "cxr";
}[] = [
  {
    number: "01",
    tech: ["Python", "PyTorch", "FastAPI", "Streamlit", "Docker"],
    github: "https://github.com/ha-anna/VisionX_CXR-CAD",
    caseId: "visionx",
    visual: "cxr",
  },
  {
    number: "02",
    tech: ["Python", "FastAPI", "ChromaDB", "Ollama", "Docker"],
    github: "https://github.com/ha-anna/knowledge-agent",
    visual: "knowledge",
  },
  {
    number: "03",
    tech: ["C++", "openFrameworks", "Image Processing"],
    github: "https://github.com/ha-anna/ASCII_art_app",
    demo: "https://asciiartapp-web.vercel.app/",
    visual: "ascii",
  },
  {
    number: "04",
    tech: ["Python", "TensorFlow", "OpenCV", "CNN"],
    github: "https://github.com/ha-anna/asl-alphabet-recognition",
    visual: "asl",
  },
];

export default function Projects({ t }: { t: Content["projects"] }) {
  const [active, setActive] = useState(0);
  const project = { ...projects[active], ...t.items[active] };

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 sm:px-6 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex items-end justify-between sm:mb-20">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              {t.label}
            </p>

            <h2 className="text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl md:text-6xl">
              {t.headingTop}
              <br />
              <span className="text-zinc-500">{t.headingBottom}</span>
            </h2>
          </div>

          <span className="hidden text-xs text-zinc-500 sm:block">
            {project.number} / {projects.length.toString().padStart(2, "0")}
          </span>
        </div>

        {/* Main project area */}
        <div className="grid min-w-0 gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-20 lg:gap-y-12">
          {/* Project list: a column on small screens, a row of four on large ones */}
            <div className="order-2 min-w-0 border-t border-zinc-200 lg:order-1 lg:col-span-2 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:border-t-0">
              {projects.map((item, index) => {
                const isActive = active === index;
                const title = t.items[index].title;

                return (
                  <button
                    key={item.number}
                    onClick={() => setActive(index)}
                    className={`group flex w-full min-w-0 items-center justify-between border-b border-zinc-200 py-4 text-left sm:py-5 lg:items-start lg:border-b-0 lg:border-t-2 lg:pt-5 ${isActive ? "lg:border-t-zinc-900" : "lg:border-t-zinc-200"}`}
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                      <span
                        className={`shrink-0 text-xs transition-colors ${isActive ? "text-zinc-900" : "text-zinc-500"
                          }`}
                      >
                        {item.number}
                      </span>

                      <span
                        className={`truncate text-lg tracking-[-0.03em] lg:whitespace-normal lg:text-xl transition-[color,transform] duration-300 sm:text-xl md:text-2xl ${isActive
                            ? "translate-x-1 font-medium text-zinc-900 sm:translate-x-2"
                            : "text-zinc-500 group-hover:text-zinc-700"
                          }`}
                      >
                        {title}
                      </span>
                    </div>

                    <span
                      className={`ml-3 shrink-0 text-sm transition-[transform,opacity] duration-300 ${isActive
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-2 opacity-0"
                        }`}
                    >
                      &#x2197;&#xFE0E;
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Details */}
            <div className="order-3 min-w-0 max-w-md lg:order-2 lg:max-w-lg">
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-xs">
                {project.type}
              </p>

              <h3 className="mb-4 text-2xl font-medium tracking-[-0.04em] sm:mb-5 sm:text-3xl md:text-4xl">
                {project.title}
              </h3>

              <dl className="space-y-4">
                {[
                  [t.problem, project.problem],
                  [t.work, project.work],
                  [t.status, project.status],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="text-sm font-extrabold">{label}</dt>
                    <dd className="mt-1 text-sm leading-6 text-zinc-500 sm:text-base sm:leading-7">{text}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-200 px-2.5 py-1.5 text-[11px] text-zinc-500 sm:px-3 sm:text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium sm:mt-9">
                {project.caseId && cases.some((item) => item.id === project.caseId) && (
                  <a href={`#case-${project.caseId}`} className="py-1 transition-colors hover:underline">
                    {t.caseLink} ↓
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1 transition-colors hover:underline"
                  >
                    {t.demoLink} &#x2197;&#xFE0E;
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1 transition-colors hover:underline"
                  >
                    {t.repoLink} &#x2197;&#xFE0E;
                  </a>
                )}
              </div>
            </div>

          {/* Visual */}
          <div className="order-1 min-w-0 lg:order-3">
            <ProjectVisual project={project} t={t.visuals} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({
  project,
  t,
}: {
  project: (typeof projects)[number];
  t: Content["projects"]["visuals"];
}) {
  return (
    <div
      className={`keep-light relative flex min-h-[360px] w-full flex-col sm:aspect-[4/3] lg:aspect-auto lg:min-h-[480px] min-w-0 overflow-hidden rounded-[2rem] bg-accent p-3 sm:rounded-[2.5rem] sm:p-5 md:p-8`}
    >
      <Flower className="absolute -right-16 -top-16 h-56 w-56 text-white sm:h-72 sm:w-72" />

      <div className="relative flex w-full min-w-0 flex-1 items-center justify-center py-3">
        {/* Every project gets the same black card. Only the tilt alternates. */}
        <div
          className={`relative flex h-[300px] w-[90%] max-w-[480px] flex-col justify-center overflow-hidden rounded-[1.5rem] bg-black text-white shadow-2xl sm:h-[340px] sm:w-[82%] sm:rounded-[2rem] xl:h-[380px] ${
            Number(project.number) % 2 ? "-rotate-2" : "rotate-2"
          }`}
        >
          {project.visual === "cxr" && <CxrVisual t={t.cxr} />}
          {project.visual === "knowledge" && <KnowledgeVisual />}
          {project.visual === "ascii" && <AsciiVisual label={t.asciiLabel} />}
          {project.visual === "asl" && <AslVisual label={t.aslLabel} pill={t.aslPill} />}
        </div>
      </div>

      <div className="absolute bottom-4 left-5 text-[10px] font-medium text-zinc-700 sm:bottom-6 sm:left-7 sm:text-xs">
        {project.number}
      </div>
    </div>
  );
}

/* -------------------------------
   Knowledge Agent
-------------------------------- */

function KnowledgeVisual() {
  return (
    <div className="p-5 font-mono text-[9px] text-zinc-300 sm:p-8 sm:text-xs">
      <div className="mb-4 flex justify-between sm:mb-6">
        <span className="text-accent">knowledge-agent</span>
        <span className="text-zinc-400">RAG</span>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <div>
          <span className="text-zinc-400">01</span>{" "}
          <span className="text-accent">POST</span> /documents
        </div>

        <div>
          <span className="text-zinc-400">02</span>{" "}
          <span className="text-accent">chunk</span>(document)
        </div>

        <div>
          <span className="text-zinc-400">03</span>{" "}
          <span className="text-accent">embed</span>(chunks)
        </div>

        <div>
          <span className="text-zinc-400">04</span>{" "}
          <span className="text-accent">search</span>(query)
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 sm:mt-8 sm:p-4">
        <span className="text-[8px] text-zinc-400 sm:text-[10px]">
          retrieved context
        </span>

        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-accent/60 sm:mt-3 sm:h-2" />
        <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-accent/40 sm:mt-2 sm:h-2" />
        <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-accent/40 sm:mt-2 sm:h-2" />
      </div>
    </div>
  );
}

/* -------------------------------
   ASCII Camera
-------------------------------- */

const asciiArt = `
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣭⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣹⠄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⡁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡄⠀⠀⠀⣀⣀⣤⠤⢤⣀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣠⠴⠒⢋⣉⣀⣠⣄⣀⣈⡇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣴⣾⣯⠴⠚⠉⠉⠀⠀⠀⠀⣤⠏⣿
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡿⡇⠁⠀⠀⠀⠀⡄⠀⠀⠀⠀⠀⠀⠀⠀⣠⣴⡿⠿⢛⠁⠁⣸⠀⠀⠀⠀⠀⣤⣾⠵⠚⠁
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠰⢦⡀⠀⣠⠀⡇⢧⠀⠀⢀⣠⡾⡇⠀⠀⠀⠀⠀⣠⣴⠿⠋⠁⠀⠀⠀⠀⠘⣿⠀⣀⡠⠞⠛⠁⠂⠁
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡈⣻⡦⣞⡿⣷⠸⣄⣡⢾⡿⠁⠀⠀⠀⣀⣴⠟⠋⠁⠀⠀⠀⠀⠐⠠⡤⣾⣙⣶⡶⠃
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣂⡷⠰⣔⣾⣖⣾⡷⢿⣐⣀⣀⣤⢾⣋⠁⠀⠀⠀⣀⢀⣀⣀⣀⣀⠀⢀⢿⠑⠃
⠀⠀⠀⠀⠀⠀⠠⡦⠴⠴⠤⠦⠤⠤⠤⠤⠤⠴⠶⢾⣽⣙⠒⢺⣿⣿⣿⣿⢾⠶⣧⡼⢏⠑⠚⠋⠉⠉⡉⡉⠉⠉⠹⠈⠁⠉⠀⠨⢾⡂
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠂⠀⠀⠀⠂⠐⠀⠀⠀⠈⣇⡿⢯⢻⣟⣇⣷⣞⡛⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠂
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣠⣆⠀⠀⠀⠀⢠⡷⡛⣛⣼⣿⠟⠙⣧⠅⡄⠀⠀⠀⠀⠀⠀⠰⡆⠀⠀⠀⠀⢠⣾⡄
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣴⢶⠏⠉⠀⠀⠀⠀⠀⠿⢠⣴⡟⡗⡾⡒⠖⠉⠏⠁⠀⠀⠀⠀⣀⢀⣠⣧⣀⣀⠀⠀⠀⠚
⠀⠀⠀⠀⠀⠀⠀⠀⣠⢴⣿⠟⠁⠀⠀⠀⠀⠀⠀⠀⣠⣷⢿⠋⠁⣿⡏⠅⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⣿⢭⠉
⠀⠀⠀⠀⠀⢀⡴⢏⡵⠛⠀⠀⠀⠀⠀⠀⠀⣀⣴⠞⠛⠀⠀⠀⠀⢿⠀⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠂⢿⠘⠀⠆
⠀⠀⠀⣀⣼⠛⣲⡏⠁⠀⠀⠀⠀⠀⠀⢀⣠⡾⠋⠉⠀⠀⠀⠀⠀⠀⢾⡅
⠀⠀⡴⠟⠀⢰⡯⠄⠀⠀⠀⠀⣠⢴⠟⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⣹⠆
⠀⡾⠁⠁⠀⠘⠧⠤⢤⣤⠶⠏⠙⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢾⡃
⠘⣇⠂⢀⣀⣀⠤⠞⠋⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⠇
⠀⠈⠉⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠾⡇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢼⡆
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⡇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠛
`;

// Put the video in public/ and set this to "/ascii-camera.mp4".
// While it is empty, the ASCII drawing is shown instead.
const asciiGif: string = "/ascii-art.gif";

function AsciiVisual({ label }: { label: string }) {
  if (asciiGif) {
    return (
      <div className="relative w-full max-w-[700px] h-full">
        <Image
          src={asciiGif}
          alt={label}
          fill={true}
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className="group relative flex h-full w-full items-center justify-center overflow-hidden">
      <pre
        className="
          relative z-10
          max-w-full
          select-none
          whitespace-pre
          font-mono
          text-[5px]
          leading-[5px]
          tracking-[-0.1px]
          text-accent
          will-change-transform
          transition-[transform,color,filter]
          duration-1000
          ease-out
          group-hover:scale-[1.08]
          group-hover:text-white
          sm:text-[7px]
          sm:leading-[7px]
          xl:text-[10px]
          xl:leading-[10px]
        "
      >
        {asciiArt}
      </pre>

      <div className="absolute bottom-4 left-4 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.12em] text-accent backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-3 sm:text-[9px] sm:tracking-[0.15em]">
        live camera → ASCII
      </div>
    </div>
  );
}

/* -------------------------------
   ASL Recognition
-------------------------------- */

// A hand signing the ASL letter L, drawn as a grid of "pixels".
// Each entry is column,row,radius,opacity.
const aslDots = "16,3,0.35,0.73 17,3,0.42,0.9 18,3,0.38,0.8 19,3,0.18,0.45 15,4,0.34,0.7 16,4,0.46,1.0 17,4,0.46,1.0 18,4,0.46,1.0 19,4,0.4,0.85 15,5,0.41,0.85 16,5,0.46,1.0 17,5,0.46,1.0 18,5,0.46,1.0 19,5,0.45,0.96 15,6,0.41,0.86 16,6,0.46,1.0 17,6,0.46,1.0 18,6,0.46,1.0 19,6,0.44,0.95 15,7,0.41,0.86 16,7,0.46,1.0 17,7,0.46,1.0 18,7,0.46,1.0 19,7,0.44,0.95 15,8,0.41,0.86 16,8,0.46,1.0 17,8,0.46,1.0 18,8,0.46,1.0 19,8,0.44,0.95 15,9,0.41,0.86 16,9,0.46,1.0 17,9,0.46,1.0 18,9,0.46,1.0 19,9,0.44,0.95 15,10,0.41,0.86 16,10,0.46,1.0 17,10,0.46,1.0 18,10,0.46,1.0 19,10,0.44,0.95 15,11,0.41,0.86 16,11,0.46,1.0 17,11,0.46,1.0 18,11,0.46,1.0 19,11,0.44,0.95 15,12,0.41,0.86 16,12,0.46,1.0 17,12,0.46,1.0 18,12,0.46,1.0 19,12,0.44,0.95 15,13,0.41,0.86 16,13,0.46,1.0 17,13,0.46,1.0 18,13,0.46,1.0 19,13,0.44,0.95 12,14,0.2,0.47 13,14,0.28,0.59 14,14,0.2,0.47 15,14,0.41,0.86 16,14,0.46,1.0 17,14,0.46,1.0 18,14,0.46,1.0 19,14,0.44,0.95 8,15,0.21,0.49 9,15,0.33,0.68 10,15,0.3,0.62 11,15,0.22,0.5 12,15,0.4,0.84 13,15,0.41,0.86 14,15,0.33,0.69 15,15,0.41,0.86 16,15,0.46,1.0 17,15,0.46,1.0 18,15,0.46,1.0 19,15,0.44,0.95 5,16,0.16,0.43 6,16,0.21,0.49 8,16,0.37,0.76 9,16,0.38,0.8 10,16,0.35,0.73 11,16,0.31,0.65 12,16,0.41,0.86 13,16,0.41,0.86 14,16,0.33,0.69 15,16,0.41,0.86 16,16,0.46,1.0 17,16,0.46,1.0 18,16,0.46,1.0 19,16,0.44,0.95 4,17,0.19,0.46 5,17,0.35,0.72 6,17,0.35,0.73 7,17,0.25,0.54 8,17,0.38,0.79 9,17,0.38,0.8 10,17,0.36,0.75 11,17,0.3,0.63 12,17,0.41,0.86 13,17,0.41,0.86 14,17,0.33,0.69 15,17,0.41,0.86 16,17,0.46,1.0 17,17,0.46,1.0 18,17,0.46,1.0 19,17,0.44,0.95 4,18,0.27,0.57 5,18,0.35,0.73 6,18,0.35,0.73 7,18,0.25,0.55 8,18,0.37,0.77 9,18,0.38,0.8 10,18,0.37,0.76 11,18,0.29,0.61 12,18,0.41,0.86 13,18,0.41,0.86 14,18,0.33,0.69 15,18,0.41,0.86 16,18,0.46,1.0 17,18,0.46,1.0 18,18,0.46,1.0 19,18,0.44,0.95 25,18,0.29,0.6 26,18,0.29,0.61 4,19,0.24,0.52 5,19,0.35,0.73 6,19,0.35,0.73 7,19,0.27,0.57 8,19,0.36,0.74 9,19,0.38,0.8 10,19,0.37,0.77 11,19,0.28,0.6 12,19,0.41,0.86 13,19,0.41,0.86 14,19,0.33,0.69 15,19,0.41,0.86 16,19,0.46,1.0 17,19,0.46,1.0 18,19,0.46,1.0 19,19,0.44,0.96 23,19,0.22,0.5 24,19,0.41,0.86 25,19,0.44,0.95 26,19,0.44,0.95 27,19,0.41,0.86 4,20,0.19,0.46 5,20,0.35,0.73 6,20,0.35,0.73 7,20,0.29,0.6 8,20,0.34,0.7 9,20,0.38,0.8 10,20,0.37,0.78 11,20,0.28,0.58 12,20,0.41,0.86 13,20,0.41,0.86 14,20,0.34,0.71 15,20,0.39,0.82 16,20,0.46,1.0 17,20,0.46,1.0 18,20,0.46,1.0 19,20,0.44,0.94 22,20,0.29,0.6 23,20,0.43,0.92 24,20,0.44,0.95 25,20,0.44,0.95 26,20,0.44,0.95 27,20,0.44,0.95 28,20,0.3,0.63 5,21,0.35,0.72 6,21,0.35,0.73 7,21,0.3,0.64 8,21,0.32,0.66 9,21,0.38,0.8 10,21,0.38,0.79 11,21,0.27,0.58 12,21,0.41,0.86 13,21,0.41,0.86 14,21,0.39,0.82 15,21,0.3,0.62 16,21,0.45,0.96 17,21,0.46,1.0 18,21,0.46,0.99 19,21,0.33,0.68 21,21,0.35,0.72 22,21,0.44,0.94 23,21,0.44,0.95 24,21,0.44,0.95 25,21,0.44,0.95 26,21,0.44,0.95 27,21,0.44,0.95 28,21,0.31,0.64 5,22,0.34,0.7 6,22,0.35,0.73 7,22,0.32,0.67 8,22,0.3,0.62 9,22,0.38,0.8 10,22,0.38,0.79 11,22,0.27,0.57 12,22,0.4,0.85 13,22,0.41,0.86 14,22,0.41,0.86 15,22,0.34,0.71 16,22,0.25,0.54 17,22,0.32,0.67 18,22,0.27,0.57 19,22,0.19,0.46 20,22,0.39,0.82 21,22,0.44,0.95 22,22,0.44,0.95 23,22,0.44,0.95 24,22,0.44,0.95 25,22,0.44,0.95 26,22,0.44,0.95 27,22,0.42,0.88 28,22,0.17,0.43 5,23,0.31,0.65 6,23,0.35,0.73 7,23,0.34,0.71 8,23,0.25,0.55 9,23,0.38,0.79 10,23,0.38,0.8 11,23,0.3,0.63 12,23,0.32,0.66 13,23,0.4,0.84 14,23,0.39,0.82 15,23,0.27,0.58 16,23,0.37,0.77 17,23,0.34,0.7 18,23,0.29,0.61 19,23,0.42,0.89 20,23,0.44,0.95 21,23,0.44,0.95 22,23,0.44,0.95 23,23,0.44,0.95 24,23,0.44,0.95 25,23,0.44,0.95 26,23,0.38,0.79 27,23,0.17,0.44 5,24,0.18,0.45 6,24,0.32,0.66 7,24,0.32,0.67 8,24,0.22,0.5 9,24,0.26,0.56 10,24,0.29,0.6 11,24,0.26,0.55 12,24,0.3,0.63 13,24,0.28,0.58 14,24,0.28,0.59 15,24,0.36,0.75 16,24,0.32,0.67 17,24,0.33,0.69 18,24,0.43,0.93 19,24,0.44,0.95 20,24,0.44,0.95 21,24,0.44,0.95 22,24,0.44,0.95 23,24,0.44,0.95 24,24,0.44,0.94 25,24,0.33,0.69 6,25,0.19,0.46 7,25,0.3,0.64 8,25,0.37,0.78 9,25,0.39,0.81 10,25,0.37,0.78 11,25,0.39,0.82 12,25,0.4,0.83 13,25,0.4,0.83 14,25,0.38,0.8 15,25,0.29,0.6 16,25,0.37,0.78 17,25,0.44,0.95 18,25,0.44,0.95 19,25,0.44,0.95 20,25,0.44,0.95 21,25,0.44,0.95 22,25,0.44,0.95 23,25,0.42,0.9 24,25,0.27,0.57 7,26,0.37,0.78 8,26,0.4,0.83 9,26,0.4,0.83 10,26,0.4,0.83 11,26,0.4,0.83 12,26,0.4,0.83 13,26,0.4,0.83 14,26,0.29,0.6 15,26,0.4,0.85 16,26,0.44,0.95 17,26,0.44,0.95 18,26,0.44,0.95 19,26,0.44,0.95 20,26,0.44,0.95 21,26,0.44,0.95 22,26,0.4,0.84 23,26,0.2,0.47 7,27,0.25,0.54 8,27,0.39,0.83 9,27,0.4,0.83 10,27,0.4,0.83 11,27,0.4,0.83 12,27,0.4,0.83 13,27,0.38,0.8 14,27,0.31,0.65 15,27,0.44,0.95 16,27,0.44,0.95 17,27,0.44,0.95 18,27,0.44,0.95 19,27,0.44,0.95 20,27,0.44,0.94 21,27,0.36,0.74 8,28,0.35,0.72 9,28,0.4,0.83 10,28,0.4,0.83 11,28,0.4,0.83 12,28,0.4,0.83 13,28,0.38,0.8 14,28,0.31,0.65 15,28,0.44,0.95 16,28,0.44,0.95 17,28,0.44,0.95 18,28,0.44,0.95 19,28,0.43,0.92 20,28,0.3,0.63 8,29,0.29,0.61 9,29,0.4,0.83 10,29,0.4,0.83 11,29,0.4,0.83 12,29,0.4,0.83 13,29,0.4,0.83 14,29,0.28,0.59 15,29,0.41,0.86 16,29,0.44,0.95 17,29,0.44,0.95 18,29,0.42,0.89 19,29,0.23,0.52 8,30,0.31,0.64 9,30,0.4,0.83 10,30,0.4,0.83 11,30,0.4,0.83 12,30,0.4,0.83 13,30,0.4,0.83 14,30,0.38,0.8 15,30,0.28,0.59 16,30,0.32,0.66 17,30,0.32,0.66 18,30,0.17,0.43 8,31,0.33,0.68 9,31,0.4,0.83 10,31,0.4,0.83 11,31,0.4,0.83 12,31,0.4,0.83 13,31,0.4,0.83 14,31,0.4,0.83 15,31,0.39,0.83 16,31,0.38,0.79 17,31,0.34,0.71 8,32,0.34,0.71 9,32,0.4,0.83 10,32,0.4,0.83 11,32,0.4,0.83 12,32,0.4,0.83 13,32,0.4,0.83 14,32,0.4,0.83 15,32,0.4,0.83 16,32,0.4,0.83 17,32,0.35,0.73 8,33,0.36,0.74 9,33,0.4,0.83 10,33,0.4,0.83 11,33,0.4,0.83 12,33,0.4,0.83 13,33,0.4,0.83 14,33,0.4,0.83 15,33,0.4,0.83 16,33,0.4,0.83 17,33,0.34,0.7 8,34,0.37,0.77 9,34,0.4,0.83 10,34,0.4,0.83 11,34,0.4,0.83 12,34,0.4,0.83 13,34,0.4,0.83 14,34,0.4,0.83 15,34,0.4,0.83 16,34,0.4,0.83 17,34,0.32,0.67 8,35,0.38,0.79 9,35,0.4,0.83 10,35,0.4,0.83 11,35,0.4,0.83 12,35,0.4,0.83 13,35,0.4,0.83 14,35,0.4,0.83 15,35,0.4,0.83 16,35,0.4,0.83 17,35,0.3,0.63"
  .split(" ")
  .map((dot) => dot.split(",").map(Number));

function AslVisual({ label, pill }: { label: string; pill: string }) {
  return (
    <div className="group relative flex h-full w-full items-center justify-center">
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 30 36"
        className="mb-9 h-[74%] translate-x-1 fill-accent transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
      >
        {aslDots.map(([x, y, radius, opacity]) => (
          <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={radius} fillOpacity={opacity} />
        ))}
      </svg>

      <div className="absolute bottom-4 left-4 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.12em] text-accent sm:bottom-5 sm:left-5 sm:px-3 sm:text-[9px] sm:tracking-[0.15em]">
        {pill}
      </div>
    </div>
  );
}

function CxrVisual({ t }: { t: Content["projects"]["visuals"]["cxr"] }) {
  return (
    <div className="flex h-full w-full">
      {/* The real heatmap view from the dashboard. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/visionx-heatmap.jpg"
        alt={t.alt}
        width={600}
        height={644}
        loading="lazy"
        className="h-full w-[46%] shrink-0 object-cover object-top"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-accent sm:text-xs">{t.label}</p>
          <h4 className="mt-3 text-xl font-medium leading-tight tracking-tight sm:mt-4 sm:text-3xl">
            {t.headline[0]}<br />{t.headline[1]}
          </h4>
        </div>
        <p className="text-[10px] leading-4 text-zinc-400 sm:text-xs sm:leading-5">
          {t.captionBefore}
          <a
            href="https://commons.wikimedia.org/wiki/File:Effusion.png"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {t.captionLink}
          </a>
          {t.captionAfter}
        </p>
      </div>
    </div>
  );
}
