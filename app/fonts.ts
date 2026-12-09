import { Montserrat } from "next/font/google";

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  // Wait briefly for the font instead of showing a fallback and swapping.
  display: "block",
});
