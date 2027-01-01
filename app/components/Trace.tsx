"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { trace } from "../data"

// Plays the sample run once: rows appear in order. Reduced motion shows the finished trace.
export default function Trace() {
  const [run, setRun] = useState<number>(0)
  const [shown, setShown] = useState<number>(trace.length)

  useEffect(() => {
    if (run === 0) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setShown(0)
    const timers = trace.map((_, i) => window.setTimeout(() => setShown(i + 1), 260 * (i + 1)))
    return () => timers.forEach(window.clearTimeout)
  }, [run])

  return (
    <figure className="trace">
      <ol>
        {trace.map((s, i) => (
          <li
            key={s.name}
            className={`row row-${s.kind}${i < shown ? " on" : ""}`}
            style={{ "--depth": s.depth } as CSSProperties}
          >
            <span className="row-name">{s.name}</span>
            <span className="row-note">{s.note}</span>
          </li>
        ))}
      </ol>
      <figcaption>
        <span>A sample of how the platform is organised, not a recording of a real run.</span>
        <button type="button" onClick={() => setRun((n) => n + 1)}>
          Play again
        </button>
      </figcaption>
    </figure>
  )
}
