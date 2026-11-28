// app/fonts.ts
import { Inter } from "next/font/google"

// Inter: one family for Russian and English (Latin + Cyrillic).
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})
