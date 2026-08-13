"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

// ponytail: IntersectionObserver instead of an animation library. Swap for
// framer-motion only if we ever need orchestrated, interruptible sequences.
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal${on ? " on" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
