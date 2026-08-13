import type { Metadata } from "next"
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Daniel Hernández Gil — Agentic AI Developer",
  description:
    "Nine years a software engineer, the last two building multi-agent systems in production with Pydantic AI, on top of text, image, video and 3D pipelines.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Daniel Hernández Gil — Agentic AI Developer",
    description: "Multi-agent systems, generative media pipelines, and the platform work that keeps them up.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
