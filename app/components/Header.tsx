import { cases } from "../lib/cases";
import type { Content } from "../lib/content";
import Flower from "./Flower";
import ThemeToggle from "./ThemeToggle";

export default function Header({ t }: { t: Content["header"] }) {
  const links = [
    { href: "#projects", label: t.projects },
    ...(cases.length ? [{ href: "#cases", label: t.cases }] : []),
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-background/95 px-6 py-4 md:bg-background/90 md:px-10 md:py-6 md:backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <a href="#home" aria-label={t.home} className="w-fit shrink-0 whitespace-nowrap rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900">
          <span className="font-extrabold">HA ANNA</span>
          <Flower className="mx-2 inline-block h-4 w-4 align-[-3px] text-accent" />
          <span className="text-zinc-500">{t.city}</span>
        </a>

        <div className="flex items-center md:gap-6">
          <nav aria-label={t.navLabel} className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm md:gap-x-6">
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

          <div className="absolute -top-2 right-0 flex items-center gap-2 md:static">
            {/* Opens the same page in the other language. */}
            <a
              href={t.switchHref}
              hrefLang={t.switchLang}
              lang={t.switchLang}
              aria-label={t.switchLabel}
              className="flex h-9 shrink-0 items-center rounded-full border border-zinc-200 px-3 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              {t.switchText}
            </a>
            <ThemeToggle label={t.themeLabel} />
          </div>
        </div>
      </div>
    </header>
  );
}
