import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://haanna.com",
      alternates: { languages: { en: "https://haanna.com", ko: "https://haanna.com/ko" } },
    },
    {
      url: "https://haanna.com/ko",
      alternates: { languages: { en: "https://haanna.com", ko: "https://haanna.com/ko" } },
    },
  ];
}
