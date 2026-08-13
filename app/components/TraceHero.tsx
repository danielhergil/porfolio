"use client"

import { useEffect, useState } from "react"
import { runAnswer, runQuery, runStats, runTotal, spans } from "../data"

const SPEED = 1.15 // ms of wall clock per ms of trace
const WORD_MS = 32

const barColor: Record<string, string> = {
  agent: "var(--ai-lit)",
  tool: "var(--platform-lit)",
  llm: "var(--media-lit)",
}

const words = runAnswer.split(" ")
const counts = {
  agents: spans.filter((s) => s.kind === "agent").length,
  tools: spans.filter((s) => s.kind === "tool").length,
  llm: spans.filter((s) => s.kind === "llm").length,
}

export default function TraceHero() {
  const [run, setRun] = useState(0)
  const [shown, setShown] = useState(0) // spans revealed
  const [typed, setTyped] = useState(0) // words streamed

  useEffect(() => {
    const finish = () => {
      setShown(spans.length)
      setTyped(words.length)
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish()
      return
    }

    setShown(0)
    setTyped(0)

    const timers = spans.map((s, i) => window.setTimeout(() => setShown(i + 1), s.start * SPEED))
    let stream = 0
    timers.push(
      window.setTimeout(() => {
        stream = window.setInterval(() => {
          setTyped((n) => {
            if (n >= words.length) {
              window.clearInterval(stream)
              return n
            }
            return n + 1
          })
        }, WORD_MS)
      }, runTotal * SPEED),
    )

    return () => {
      timers.forEach(window.clearTimeout)
      window.clearInterval(stream)
    }
  }, [run])

  const streaming = typed > 0 && typed < words.length
  const done = typed >= words.length

  return (
    <div className="slab">
      <div className="slab-bar">
        <span className="slab-dot" aria-hidden />
        <span className="slab-q">{runQuery}</span>
        <button className="slab-replay" onClick={() => setRun((n) => n + 1)}>
          replay
        </button>
      </div>

      <div className="slab-grid">
        <div className="trace">
          {spans.map((s, i) => (
            <div key={s.name} className={`trace-row${i < shown ? " on" : ""}`}>
              <span
                className={`trace-name${s.kind === "tool" ? " tool" : ""}`}
                style={{ paddingLeft: s.depth * 11 }}
                title={s.name}
              >
                {s.kind === "tool" ? "└ " : ""}
                {s.name}
              </span>
              <span className="trace-track">
                {i < shown && (
                  <span
                    className="trace-bar"
                    style={{
                      left: `${(s.start / runTotal) * 100}%`,
                      width: `${Math.max((s.dur / runTotal) * 100, 3)}%`,
                      background: barColor[s.kind],
                      opacity: s.depth === 0 ? 0.35 : 1,
                    }}
                  />
                )}
              </span>
              <span className="trace-ms">{i < shown ? `${s.dur}ms` : ""}</span>
            </div>
          ))}

          <div className={`trace-foot${shown >= spans.length ? " on" : ""}`}>
            <span>{(runTotal / 1000).toFixed(2)}s total</span>
            <span>{counts.agents} agents</span>
            <span>{counts.tools} tools</span>
            <span>{counts.llm} llm call</span>
          </div>
        </div>

        <div className="out">
          <div className="out-label">orchestrator output</div>
          <p className="out-text">
            {words.slice(0, typed).map((w, i) => (
              <i key={i}>{w} </i>
            ))}
            {streaming && <span className="caret" aria-hidden />}
          </p>
          <div className={`out-stats${done ? " on" : ""}`}>
            {runStats.map((s) => (
              <div className="out-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
