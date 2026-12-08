"use client";

import { useEffect } from "react";

const apply = (dark: boolean) => {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
};

const saved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export default function ThemeToggle({ className = "" }: { className?: string }) {
  // Follow the system setting until the visitor picks a theme.
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => !saved() && apply(system.matches);
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    apply(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${className}`}
    >
      {/* A half-filled circle that turns over with the theme. */}
      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 dark:rotate-180">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
      </svg>
    </button>
  );
}
