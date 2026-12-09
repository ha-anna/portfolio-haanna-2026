import { content, type Lang } from "../lib/content";
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import Cases from "./Cases";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

// The whole page. Both languages use it; only the text differs.
export default function Home({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <main>
      <Header t={t.header} />
      <Hero t={t.hero} />
      <Projects t={t.projects} />
      <Cases t={t.cases} />
      <About t={t.about} />
      <Contact t={t.contact} />
      <Footer />
    </main>
  );
}
