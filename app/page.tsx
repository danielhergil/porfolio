import Check from "./components/Check"
import Trace from "./components/Trace"
import { calypso, career, decisions, education, harness, me, opozi, platform, purrchase, reviewer, stack } from "./data"

const cells = [
  ...Array(reviewer.caught).fill("caught"),
  ...Array(reviewer.missed).fill("missed"),
  ...Array(reviewer.sound).fill("sound"),
]

export default function Page() {
  return (
    <>
      <header className="open wrap">
        <nav aria-label="Main">
          <a className="brand" href="#top" id="top">
            <img src="/avatar.jpg" alt="" width={48} height={48} />
            {me.name}
          </a>
          <div className="menu">
            <a href="#opozi">Projects</a>
            <a href="#experience">Experience</a>
            <a href={me.github}>GitHub</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="pitch">
          <h1>{me.title}</h1>
          <p className="lead">{me.intro}</p>
          <p className="actions">
            <a className="button" href="#opozi">
              See the projects
            </a>
            <a href={me.cv} download>
              Download CV
            </a>
          </p>
        </div>
        <div className="fan">
          <a href="#calypso">
            <img src="/work/app-home.webp" alt="Calypso, live sports streaming" width={760} height={1624} />
          </a>
          <a href="#check">
            <img src="/work/opozi-respuesta.webp" alt="Opozi, an answer with the law behind it" width={600} height={1708} />
          </a>
          <a href="#opozi">
            <img src="/work/opozi-hoy.webp" alt="Opozi, exam preparation" width={600} height={1298} />
          </a>
        </div>
      </header>

      <main>
        <section id="opozi" className="opozi">
          <div className="wrap split">
            <div className="copy">
              <h2>Opozi</h2>
              <p className="lead">{opozi.line}</p>
              {opozi.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <p className="tools">{opozi.stack}</p>
              <p>
                <a href={opozi.href}>Visit opozi.es</a>
              </p>
            </div>
            <div className="shots">
              {opozi.shots.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="check" className="wrap">
          <h2>AI writes the question. Code checks it against the law.</h2>
          <Check />
          <p className="fine">
            A simplified version of Opozi’s first check, running in this page. The question and the article are real,
            translated and shortened.
          </p>
        </section>

        <section className="wrap split measure">
          <div className="copy">
            <h2>I chose the second reviewer by testing it</h2>
            <p>{reviewer.text}</p>
          </div>
          <figure>
            <div className="cells" role="img" aria-label="80 test questions: 50 with a planted defect, of which about 90% were caught, and 30 correct ones">
              {cells.map((c, i) => (
                <i key={i} className={c} />
              ))}
            </div>
            <figcaption>
              <span className="key caught">Defect caught, about 90%</span>
              <span className="key missed">Defect missed</span>
              <span className="key sound">Correct question</span>
            </figcaption>
          </figure>
        </section>

        <section id="calypso" className="calypso">
          <div className="wrap split">
            <div className="copy">
              <h2>Calypso</h2>
              <p className="lead">{calypso.line}</p>
              <p>{calypso.text}</p>
              <p className="tools">{calypso.stack}</p>
              <p>
                <a href={calypso.href}>Visit calypso-app.es</a>
              </p>
            </div>
            <div className="pair">
              {calypso.shots.map((s) => (
                <img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section className="wrap split decisions">
          <img className="crop" src="/work/scoreboard.webp" alt="Calypso on a phone, with the scoreboard controls over a futsal match" width={941} height={1672} loading="lazy" />
          <div className="copy">
            <h2>What I had to solve in Calypso</h2>
            {decisions.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="platform" className="platform">
          <div className="wrap split">
            <div className="copy">
              <h2>Game-creation platform</h2>
              <p className="lead">{platform.line}</p>
              {platform.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Trace />
          </div>
        </section>

        <section className="wrap">
          <h2>How I build Opozi with Claude Code</h2>
          <dl className="rows">
            {harness.map((h) => (
              <div key={h.title}>
                <dt>{h.title}</dt>
                <dd>{h.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap purr">
          <h2>Purrchase</h2>
          <p className="lead">{purrchase.text}</p>
          <p>
            <a href={purrchase.href}>See the code on GitHub</a>
          </p>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          <ol className="career">
            {career.map((j) => (
              <li key={j.role + j.period}>
                <span>{j.period}</span>
                <div>
                  <h3>
                    {j.role}, {j.company}
                  </h3>
                  <p>{j.note}</p>
                </div>
              </li>
            ))}
            <li>
              <span>{education.years}</span>
              <div>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="wrap">
          <h2>What I use</h2>
          <dl className="rows small">
            {stack.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
            <div>
              <dt>Languages</dt>
              <dd>{education.languages}</dd>
            </div>
          </dl>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <img src="/avatar.jpg" alt="Daniel Hernández Gil" width={512} height={512} loading="lazy" />
            <div>
              <h2>Write to me</h2>
              <p>
                <a className="mail" href={`mailto:${me.email}`}>
                  {me.email}
                </a>
              </p>
              <p>{me.contact}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <p>
          Screenshots come from Opozi and Calypso.
        </p>
      </footer>
    </>
  )
}
