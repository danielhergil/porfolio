import type { Metadata } from "next"

import "./globals.css"

const description =
  "AI product engineer in Madrid. I built and run Opozi and Calypso, and work on agents that turn a brief into a playable game."

export const metadata: Metadata = {
  title: "Daniel Hernández Gil, AI Product Engineer",
  description,
  openGraph: {
    title: "Daniel Hernández Gil, AI Product Engineer",
    description,
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
