import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Script from "next/script";

// Runs before the page is drawn, so there is no flash of the wrong theme.
const themeScript = `
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch (e) {}
`;

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  // Wait briefly for the font instead of showing a fallback and swapping.
  display: "block",
});

export const metadata: Metadata = {
  title: "Ha Anna | AI Products & Computer Vision",
  description:
    "Ha Anna is a software engineer in Seoul building AI products and computer vision projects. CS student at Sogang University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
    </html>
  );
}