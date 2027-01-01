"use client"

import { useState } from "react"
import { check } from "../data"

// The same idea as Opozi's first filter: an answer only passes if the article contains it.
export default function Check() {
  const [answer, setAnswer] = useState("Three months")
  const needle = answer.toLowerCase()
  const at = check.article.toLowerCase().indexOf(needle)
  const found = at >= 0

  return (
    <div className="check">
      <fieldset>
        <legend>{check.question}</legend>
        <p className="hint">Choose the answer the AI marked as correct.</p>
        {check.answers.map((a) => (
          <label key={a}>
            <input type="radio" name="answer" checked={a === answer} onChange={() => setAnswer(a)} />
            {a}
          </label>
        ))}
      </fieldset>
      <div className="law">
        <h3>Article 22, Law 39/2015</h3>
        <p>
          {found ? (
            <>
              {check.article.slice(0, at)}
              <mark>{check.article.slice(at, at + needle.length)}</mark>
              {check.article.slice(at + needle.length)}
            </>
          ) : (
            check.article
          )}
        </p>
        <p className="verdict" role="status">
          <strong>{found ? "Passes the first check." : "Rejected."}</strong>{" "}
          {found
            ? "The answer is in the article. Now a second model reviews the question."
            : `“${answer}” is not in the article, so the question is thrown away.`}
        </p>
      </div>
    </div>
  )
}
