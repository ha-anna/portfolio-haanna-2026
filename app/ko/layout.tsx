import type { Metadata } from "next";
import RootDocument from "../components/RootDocument";
import { content } from "../lib/content";

const { meta } = content.ko;

export const metadata: Metadata = {
  metadataBase: new URL("https://haanna.com"),
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/ko",
    languages: { en: "/", ko: "/ko", "x-default": "/" },
  },
  openGraph: { locale: meta.ogLocale },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ko">{children}</RootDocument>;
}
