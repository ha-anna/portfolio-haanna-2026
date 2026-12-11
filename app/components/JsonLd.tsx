// Structured data so search engines know who the site is about.
export default function JsonLd({ lang }: { lang: "en" | "ko" }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ha Anna",
    alternateName: "하안나",
    url: lang === "ko" ? "https://haanna.com/ko" : "https://haanna.com",
    jobTitle: lang === "ko" ? "프로덕트 엔지니어링 · 응용 AI" : "Product engineering and applied AI",
    address: { "@type": "PostalAddress", addressLocality: "Seoul", addressCountry: "KR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: lang === "ko" ? "서강대학교" : "Sogang University" },
    knowsAbout: ["Computer vision", "FastAPI", "Docker", "Machine learning"],
    sameAs: ["https://github.com/ha-anna", "https://www.linkedin.com/in/ha-anna"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
