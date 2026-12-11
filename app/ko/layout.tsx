import type { Metadata, Viewport } from "next";
import RootDocument from "../components/RootDocument";
import { content } from "../lib/content";

const { meta } = content.ko;

export const metadata: Metadata = {
  metadataBase: new URL("https://haanna.com"),
  title: meta.title,
  description: meta.description,
  authors: [{ name: "Ha Anna", url: "https://haanna.com" }],
  alternates: {
    canonical: "/ko",
    languages: { en: "/", ko: "/ko", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "/ko",
    siteName: "Ha Anna",
    title: meta.title,
    description: meta.description,
    locale: meta.ogLocale,
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ko">{children}</RootDocument>;
}
