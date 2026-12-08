import { cases } from "../lib/cases";
import Flower from "./Flower";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#projects", label: "Projects" },
  ...(cases.length ? [{ href: "#cases", label: "Cases" }] : []),
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-background/95 px-6 py-4 md:bg-background/90 md:px-10 md:py-6 md:backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <a href="#home" aria-label="Ha Anna — back to top" className="w-fit shrink-0 whitespace-nowrap rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900">
          <span className="font-extrabold">HA ANNA</span>
          <Flower className="mx-2 inline-block h-4 w-4 align-[-3px] text-accent" />
          <span className="text-zinc-500">SEOUL, KR</span>
        </a>

        <div className="flex items-center md:gap-6">
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm md:gap-x-6">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-sm py-2 text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
              >
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle className="absolute -top-2 right-0 md:static" />
        </div>
      </div>
    </header>
  );
}
