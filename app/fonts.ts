// Brand fonts (docs/DESIGN-DIRECTION.md §2). Swap these to rebrand; tokens.css maps the variables.
import { Fraunces, Manrope } from "next/font/google";

export const displayFont = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
