// app/fonts.ts
import { Onest } from "next/font/google"

// Onest: one family for Russian and English. Blauer Nue has no Cyrillic glyphs,
// so Russian text was falling back to a system font.
export const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
})
