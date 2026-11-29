import { useLayoutEffect, useRef } from "react";
import { experience, profile } from "../constants/portfolio";
import "./experience.css";

export default function Experience() {
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.setAttribute("data-unfolded", "");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -48px 0px" });

    timeline.setAttribute("data-animate", "");
    for (const entry of timeline.children) {
      observer.observe(entry);
    }

    return () => {
      observer.disconnect();
      timeline.removeAttribute("data-animate");
    };
  }, []);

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
        </aside>
      </section>

      <section
        id="experience-history"
        className="experience-history"
        aria-labelledby="history-title"
      >
        <div className="experience-history-heading">
          <h2 id="history-title">Work experience.</h2>
          <p className="experience-history-meta">
            <span>2022–2026</span> · {experience.length} roles across full-time, contract, and freelance work
          </p>
        </div>
        <ol ref={timelineRef} className="experience-timeline" role="list">
          {experience.map((entry) => (
            <li className="experience-entry" key={entry.company}>
              <div
                className={entry.logo ? "experience-entry-brand has-logo" : "experience-entry-brand"}
                aria-hidden="true"
              >
                {entry.logo ? (
                  <img src={entry.logo} alt="" width="36" height="36" />
                ) : (
                  <>{entry.mark}<span>.</span></>
                )}
              </div>
              <article className="experience-entry-details">
                <p className="experience-discipline">{entry.discipline}</p>
                <h3>{entry.role}</h3>
                <p className="experience-entry-company">
                  {entry.company} <span>· {entry.engagement}</span>
                </p>
                <p className="experience-entry-period">{entry.period}</p>
                <p className="experience-entry-summary">{entry.summary}</p>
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
      </section>
    </div>
  );
}
