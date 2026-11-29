import { experience, profile } from "../constants/portfolio";
import "./experience.css";

export default function Experience() {
  return (
    <div className="experience-page shell">
      <a href="/" className="experience-back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5m7-7-7 7 7 7" />
        </svg>
        Back to the portfolio
      </a>
      <section className="experience-intro" aria-labelledby="experience-title">
        <div className="experience-intro-copy">
          <div className="section-eyebrow">
            <span /> THE WORK BEHIND THE WORK
          </div>
          <h1 id="experience-title">
            Built through
            <br />
            <span>experience.</span>
          </h1>
          <p>
            My work as a software developer across production frontends, .NET applications,
            and the APIs and infrastructure behind them.
          </p>
          <a href="#experience-history" className="text-link">
            Explore my experience <span aria-hidden="true">↓</span>
          </a>
        </div>
        <aside className="experience-summary" aria-label="Experience at a glance">
          <div className="experience-summary-top">
            <span className="status-dot" /> AT A GLANCE <span>DG / 01</span>
          </div>
          <div className="experience-summary-monogram" aria-hidden="true">
            dg<span>.</span>
            <span className="experience-summary-cross">+</span>
          </div>
          <dl>
            <div>
              <dt>BASED IN</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>MY FOCUS</dt>
              <dd>Full-stack development</dd>
            </div>
            <div>
              <dt>CORE TOOLKIT</dt>
              <dd>C# / .NET / React</dd>
            </div>
          </dl>
          <div className="experience-summary-bottom">THOUGHTFUL INTERFACES. SOLID FOUNDATIONS.</div>
        </aside>
      </section>

      <section
        id="experience-history"
        className="experience-history"
        aria-labelledby="history-title"
      >
        <div className="section-eyebrow">
          <span /> EMPLOYMENT & CONTRACTS
          <span className="section-number">EXPERIENCE / {String(experience.length).padStart(2, "0")}</span>
        </div>
        <div className="experience-history-heading">
          <h2 id="history-title">
            Work experience.
            <br />
            <span>2022–2026</span>
          </h2>
          <p>
            Roles, responsibilities, and what I shipped.
          </p>
        </div>
        <ol className="experience-timeline" role="list">
          {experience.map((entry, index) => (
            <li className="experience-entry" key={entry.company}>
              <div className="experience-entry-identity">
                <span className="experience-entry-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div
                  className={entry.logo ? "experience-entry-brand has-logo" : "experience-entry-brand"}
                  aria-hidden="true"
                >
                  {entry.logo ? (
                    <img src={entry.logo} alt="" width="32" height="32" />
                  ) : (
                    <>{entry.mark}<span>.</span></>
                  )}
                </div>
                <h3>{entry.company}</h3>
                <p className="experience-project-label">{entry.engagement} · {entry.period}</p>
              </div>
              <article className="experience-entry-details">
                <div className="section-eyebrow">{entry.discipline.toUpperCase()}</div>
                <h4>{entry.role}</h4>
                <p>{entry.summary}</p>
                <ul>
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-tags">
                  {entry.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
        <p className="experience-context">
          B.S. in Computer Science · Georgian American University · 2023–2027
        </p>
      </section>
      <div className="experience-closing">
        <span>ALWAYS SOMETHING NEW TO LEARN.</span>
        <a href="#work">
          See the finished work
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 18 18 6M6 6h12v12" />
          </svg>
        </a>
      </div>
    </div>
  );
}
