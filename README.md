# haanna.com

Source for my personal site at **[haanna.com](https://haanna.com)**, available in English and Korean ([/ko](https://haanna.com/ko)).

I'm a Computer Science and Engineering student at Sogang University working on AI products and computer vision. The site collects my projects, case studies, writing and CV.

## What's on it

- **Projects.** Selected work with links to code and demos.
- **Case study viewer.** Case studies are PDF decks rendered in the page with a page-turn animation. The PDF and the viewer only load when you scroll near them.
- **Updates.** Recent posts pulled from Bluesky, refreshed every 30 minutes.
- **CV.** Downloadable in English and Korean.
- **Light and dark themes.** Follows your system setting until you pick one.

## Stack

- Next.js (App Router) with React and TypeScript
- Tailwind CSS
- pdf.js for the case study decks
- Deployed on Vercel, with Vercel Analytics and Speed Insights

English lives at `/` and Korean at `/ko`, with `hreflang` alternates, a sitemap and JSON-LD for search engines.

## Structure

```
app/
  (en)/          English layout and page
  ko/            Korean layout
  components/    Page sections, PdfDeck, ThemeToggle
  lib/           Content, case studies, Bluesky feed, page-curl animation
public/
  cases/         Case study PDFs
```

Site copy for both languages is in `app/lib/content.ts`. To add a case study, put a landscape PDF in `public/cases/` and add an entry to `app/lib/cases.ts`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
