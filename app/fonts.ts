// app/fonts.ts
import { Manrope, Unbounded } from "next/font/google"

// Both cover Latin + Cyrillic.
// Unbounded: wide display face for h1/h2. Manrope: everything else.
export const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
})

export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
})
