import { useEffect, useRef } from "react";
import { experience, profile } from "../constants/portfolio";
import { ButtonLink } from "./ui/Button";
import Icon from "./ui/Icon";
import NotePanel from "./ui/NotePanel";
import TagList from "./ui/TagList";
import "./experience.css";

export default function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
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
      <ButtonLink href="/" variant="plain" className="experience-back" startIcon="arrow_back">
        Back to the portfolio
      </ButtonLink>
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
          <ButtonLink href="#experience-history" variant="text" endIcon="arrow_downward" iconSize={13}>
            Explore my experience
          </ButtonLink>
        </div>
        <NotePanel
          as="aside"
          className="experience-summary"
          aria-label="Experience at a glance"
          label="profile.txt"
          headerEnd={<Icon name="code" size={14} />}
          footer={(
              <>
              <span>
                Experience
              </span>
                <span>
                ISO-8859 <Icon name="language" size={12} />
              </span>
              </>
          )}
        >
          <dl className="note-body experience-summary-fields">
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Full-stack development</dd>
            </div>
            <div>
              <dt>Core toolkit</dt>
              <dd>C# / .NET / React</dd>
            </div>
          </dl>
        </NotePanel>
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
                className={entry.logo || entry.icon ? "experience-entry-brand has-artwork" : "experience-entry-brand"}
                aria-hidden="true"
              >
                {entry.logo ? (
                  <img src={entry.logo} alt="" width="36" height="36" />
                ) : entry.icon ? (
                  <Icon name={entry.icon} size={24} />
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
                <TagList tags={entry.tools} />
              </article>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

