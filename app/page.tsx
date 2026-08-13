import TraceHero from "./components/TraceHero"
import Reveal from "./components/Reveal"
import { axis, career, education, me, now, projects, stack } from "./data"

const hue: Record<string, string> = {
  ai: "var(--ai)",
  media: "var(--media)",
  platform: "var(--platform)",
  quality: "var(--quality)",
  stack: "var(--stack)",
}

const SPAN = axis.to - axis.from
const pct = (year: number) => ((year - axis.from) / SPAN) * 100

export default function Page() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <a className="brand" href="#top">
            daniel<span>.hergil</span>
          </a>
          <nav className="navlinks">
            <a href="#now">Now</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
          </nav>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </header>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="wrap hero">
          <div className="hero-head">
            <div className="hero-id">
              <div>
                <div className="mono" style={{ color: "var(--ink-faint)" }}>
                  {me.role} · {me.location}
                </div>
                <h1 className="display hero-name">
                  Daniel
                  <br />
                  Hernández Gil
                </h1>
              </div>
              <img className="avatar" src="/avatar.png" alt={me.name} width={128} height={128} />
            </div>
            <p className="hero-role">
              I build systems where several agents each own one job — and I keep them running.{" "}
              <b>Ask the orchestrator below.</b>
            </p>
          </div>

          <TraceHero />
        </section>

        {/* ---------- now ---------- */}
        <section className="wrap section" id="now">
          <div className="eyebrow mono">2024 — present</div>
          <h2 className="display h2">What I&rsquo;m building</h2>
          <p className="lede">
            At Game Strategies I&rsquo;m building a new product around a set of agents with separate
            responsibilities, coordinated with Pydantic AI and connected to the infrastructure the company
            already runs.
          </p>
          <Reveal>
            <div className="cards">
              {now.map((c) => (
                <article className="card" key={c.title}>
                  <span className="tick" style={{ background: hue[c.tone] }} aria-hidden />
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- work ---------- */}
        <section className="wrap section" id="work">
          <div className="eyebrow mono">Selected work</div>
          <h2 className="display h2">Things I shipped</h2>
          <p className="lede">
            These run inside a company, so the repositories stay closed. What follows is the shape of each
            system and what I owned in it — happy to walk through the architecture in a call.
          </p>
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <article className="proj">
                <h3 className="proj-name">
                  {p.name}
                  <span className="pill">{p.status}</span>
                </h3>
                <div>
                  <p>{p.summary}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        {/* ---------- experience ---------- */}
        <section className="wrap section" id="experience">
          <div className="eyebrow mono">2017 — present</div>
          <h2 className="display h2">Nine years, on one axis</h2>
          <p className="lede">
            Each bar is a role placed on the same timeline. Read it top to bottom and you get the short
            version: test automation, then the platform underneath it, then the agents on top.
          </p>

          <div className="axis mono" aria-hidden>
            {[2017, 2019, 2021, 2023, 2025].map((y) => (
              <span key={y} style={{ left: `${pct(y)}%` }}>
                {y}
              </span>
            ))}
            <span style={{ left: "100%" }}>now</span>
          </div>

          {career.map((job) => (
            <Reveal key={job.role + job.company}>
              <article className="job">
                <div className="job-head">
                  <h3 className="job-role">{job.role}</h3>
                  <span className="job-co">{job.company}</span>
                  <span className="job-when mono">{job.period}</span>
                </div>
                <div className="job-track">
                  <span
                    className="job-bar"
                    style={{
                      left: `${pct(job.from)}%`,
                      width: `${pct(job.to) - pct(job.from)}%`,
                      background: hue[job.tone],
                    }}
                  />
                </div>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </section>

        {/* ---------- stack ---------- */}
        <section className="wrap section" id="stack">
          <div className="eyebrow mono">Core stack</div>
          <h2 className="display h2">What I reach for</h2>
          <Reveal>
            <div className="stackgrid">
              {stack.map((g) => (
                <div key={g.group}>
                  <h3>
                    <span className="dot" style={{ background: hue[g.tone] }} aria-hidden />
                    {g.group}
                  </h3>
                  <div className="tags">
                    {g.items.map((i) => (
                      <span className="tag" key={i}>
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- contact ---------- */}
        <section className="wrap" id="contact">
          <Reveal>
            <div className="contact">
              <h2>
                Got an agent
                <br />
                that needs to ship?
              </h2>
              <p>
                I&rsquo;m most useful where agents have to touch real systems and stay up afterwards. Send me
                the problem and I&rsquo;ll tell you straight whether agents are the right tool for it.
              </p>
              <div className="contact-links">
                <a className="btn" href={`mailto:${me.email}`}>
                  {me.email}
                </a>
                <a className="btn btn-ghost" href={me.cv} download>
                  Download CV
                </a>
                <a className="btn btn-ghost" href={me.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="btn btn-ghost" href={me.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="wrap footer mono">
          <span>
            {education.degree} · {education.school} · {education.years}
          </span>
          <span>{education.languages}</span>
        </footer>
      </main>
    </>
  )
}
