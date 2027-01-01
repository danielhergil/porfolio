import type { Metadata } from "next"
import "./figtree.css"
import "./globals.css"

const description =
  "AI product engineer in Madrid. I build multi-agent systems and generative media pipelines at work, and build and run my own products, such as Opozi and Calypso."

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
