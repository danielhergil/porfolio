import Trace from "./components/Trace"
import { about, career, education, me, projects, stack } from "./data"

export default function Page() {
  return (
    <div className="shell">
      <header className="side">
        <div className="side-in">
          <img className="avatar" src="/avatar.png" alt="Daniel Hernández Gil" width={88} height={88} />
          <h1>{me.name}</h1>
          <p className="role">{me.role}</p>
          <p className="intro">{me.intro}</p>
          <nav aria-label="Sections">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
          </nav>
          <ul className="links">
            <li>
              <a href={me.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${me.email}`}>Email</a>
            </li>
            <li>
              <a href={me.cv} download>
                CV (PDF)
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main>
        <section id="about">
          <h2>About</h2>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.id}>
                <details>
                  <summary>
                    <span className="years">{p.years}</span>
                    <span className="head">
                      <span className="name">{p.name}</span>
                      <span className="line">{p.line}</span>
                      <span className="tags">{p.tags.join(", ")}</span>
                    </span>
                  </summary>
                  <div className="case">
                    {p.paragraphs.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {p.bullets ? (
                      <ul>
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                    {p.trace ? <Trace /> : null}
                    {p.images ? (
                      <div className="shots">
                        {p.images.map((im) => (
                          <img key={im.src} src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </details>
                {p.links.length ? (
                  <p className="proj-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ol className="career">
            {career.map((j) => (
              <li key={j.role + j.period}>
                <span className="years">{j.period}</span>
                <div>
                  <p className="job">
                    {j.role}, {j.company}
                  </p>
                  <p className="note">{j.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack">
          <h2>Stack</h2>
          <dl className="stack">
            {stack.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer>
          <p>
            {education.degree}, {education.school}, {education.years}. {education.languages}.
          </p>
          <p>Screenshots come from the Calypso and OposiPro apps. Font: Figtree (OFL).</p>
        </footer>
      </main>
    </div>
  )
}
