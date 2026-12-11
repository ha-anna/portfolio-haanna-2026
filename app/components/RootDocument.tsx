import Script from "next/script";
import { montserrat } from "../fonts";
import "../globals.css";
import type { Lang } from "../lib/content";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import JsonLd from "./JsonLd";

// Runs before the page is drawn, so there is no flash of the wrong theme.
const themeScript = `
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch (e) {}
`;

// The page shell shared by the English and Korean versions.
export default function RootDocument({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd lang={lang} />
      </head>
      <body>{children}</body>

      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-E6T1ZXKRY0"
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-E6T1ZXKRY0');
        `}
      </Script>
      <SpeedInsights />
      <Analytics/>
    </html>
  );
}
