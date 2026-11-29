import { useEffect, useMemo, useRef, useState } from "react";
import ContactPage from "./components/ContactPage";
import Experience from "./components/Experience";
import { profile, projectFilters, projects, type Project, type ProjectFilter } from "./constants/portfolio";

function Icon({ name, size = 18, ...props }: { name: string; size?: number; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M12 5l7 7-7 7" />
      </>
    ),
    diagonal: (
      <>
        <path d="M6 18 18 6M6 6h12v12" />
      </>
    ),
    down: (
      <>
        <path d="M12 4v16m-6-6 6 6 6-6" />
      </>
    ),
    code: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    moon: <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-5a4 4 0 0 0-1-3c.3-1 .3-2-.1-3-1-.3-3 1-3 1a10 10 0 0 0-6 0s-2-1.3-3-1c-.4 1-.4 2-.1 3a4 4 0 0 0-1 3c0 3.5 3 4.7 6 5a3.5 3.5 0 0 0-1 3v4" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.code}
    </svg>
  );
}

function Sculpture() {
  const faces = useMemo(() => {
    const rotate = (x: number, y: number, z: number) => {
      const a = 0.85,
        b = -0.56;
      const yy = y * Math.cos(a) - z * Math.sin(a);
      const zz = y * Math.sin(a) + z * Math.cos(a);
      return [x * Math.cos(b) + zz * Math.sin(b), yy, -x * Math.sin(b) + zz * Math.cos(b)];
    };
    const point = (u: number, v: number) =>
      rotate(
        (1.45 + 0.61 * Math.cos(v)) * Math.cos(u),
        (1.45 + 0.61 * Math.cos(v)) * Math.sin(u),
        0.61 * Math.sin(v),
      );
    const result = [];
    const U = 100,
      V = 36;
    for (let i = 0; i < U; i++)
      for (let j = 0; j < V; j++) {
        const u = (i / U) * Math.PI * 2,
          v = (j / V) * Math.PI * 2;
        const pts = [
          point(u, v),
          point(u + (Math.PI * 2) / U, v),
          point(u + (Math.PI * 2) / U, v + (Math.PI * 2) / V),
          point(u, v + (Math.PI * 2) / V),
        ];
        const n = rotate(Math.cos(u) * Math.cos(v), Math.sin(u) * Math.cos(v), Math.sin(v));
        const light = Math.max(0, n[0] * -0.45 + n[1] * -0.6 + n[2] * 0.65);
        const shine = Math.pow(light, 8);
        const color = `rgb(${Math.round(24 + light * 74 + shine * 115)},${Math.round(58 + light * 100 + shine * 85)},${Math.round(39 + light * 65 + shine * 100)})`;
        result.push({
          d:
            pts.map((p, k) => `${k ? "L" : "M"}${250 + p[0] * 100},${250 + p[1] * 100}`).join(" ") +
            "Z",
          z: pts.reduce((s, p) => s + p[2], 0),
          color,
        });
      }
    return result.sort((a, b) => a.z - b.z);
  }, []);
  return (
    <div className="sculpture-wrap" aria-hidden="true">
      <div className="orb-glow" />
      <svg className="sculpture" viewBox="0 0 500 500">
        {faces.map((f, i) => (
          <path key={i} d={f.d} fill={f.color} stroke={f.color} strokeWidth=".5" />
        ))}
      </svg>
      <div className="sculpture-caption">
        <span className="tiny-cross">+</span> A LITTLE LOGIC. A LOT OF POSSIBILITY.
      </div>
    </div>
  );
}

function ProjectPreview({
  preview,
  decorative = false,
}: {
  preview: Project["preview"];
  decorative?: boolean;
}) {
  return (
    <div className="project-preview" aria-hidden={decorative || undefined}>
      <div className="browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <div><Icon name="globe" size={8} />{preview.label}</div>
        <Icon name="diagonal" size={10} />
      </div>
      <img
        className="project-screenshot"
        src={preview.image}
        alt={decorative ? "" : preview.alt}
        width={preview.width}
        height={preview.height}
        loading={decorative ? "lazy" : "eager"}
      />
    </div>
  );
}

const projectCount = String(projects.length).padStart(2, "0");

function ProjectGallery({
  onOpen,
  experiencePage = false,
}: {
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
  experiencePage?: boolean;
}) {
  const [filter, setFilter] = useState<ProjectFilter>("All projects");
  const visibleProjects = projects.filter((project) => filter === "All projects" || project.category === filter);

  return (
    <section id="work" className={experiencePage ? "work-section experience-projects shell" : "work-section shell"} aria-labelledby="work-title">
      {!experiencePage && (
        <div className="section-eyebrow">
          <span /> THE SELECTED FEW <span className="section-number">01 / WORK</span>
        </div>
      )}
      <div className="section-heading">
        <div>
          <h2 id="work-title">
            {experiencePage ? "Selected projects" : <>Less talk. <span>More shipped.</span></>}
          </h2>
          {!experiencePage && <p>A few things I’ve built, broken, and made better.</p>}
        </div>
        <div className="filter-tabs" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              {f === "All projects" && <span aria-hidden="true">{projectCount}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <button
              className="preview-button"
              onClick={(event) => onOpen(project, event.currentTarget)}
              aria-label={`View ${project.title} project`}
            >
              <ProjectPreview preview={project.preview} decorative />
              <span className="preview-open">
                <Icon name="diagonal" size={19} />
              </span>
            </button>
            <div className="project-meta">
              <span>{String(projects.indexOf(project) + 1).padStart(2, "0")} <span className="meta-line" /> {project.type}</span>
              {(project.demoUrl || project.url) && (
                <a
                  href={project.demoUrl ?? project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} externally`}
                >
                  <Icon name="diagonal" size={18} />
                </a>
              )}
            </div>
            <button className="project-title" onClick={(event) => onOpen(project, event.currentTarget)}>
              {project.title}
            </button>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <a
        className="github-link"
        href={profile.github}
        target="_blank"
        rel="noreferrer"
      >
        <Icon name="github" size={17} /> There’s more where that came from.
        <span>
          Visit my GitHub <Icon name="diagonal" size={14} />
        </span>
      </a>
    </section>
  );
}

export default function App() {
  const isExperience = document.body.dataset.page === "experience";
  const isContact = document.body.dataset.page === "contact";
  const homePrefix = isExperience || isContact ? "/" : "";
  const [dark, setDark] = useState(() => {
    try {
      return sessionStorage.getItem("portfolio-theme") !== "light";
    } catch {
      return true;
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const modalRef = useRef<HTMLDialogElement>(null);
  const projectTrigger = useRef<HTMLButtonElement>(null);

  const openProject = (project: Project, trigger: HTMLButtonElement) => {
    projectTrigger.current = trigger;
    setSelected(project);
  };
  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    try {
      sessionStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // The theme toggle still works when browser storage is unavailable.
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("light-mode", !dark);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#151b17" : "#f7f7f2");
  }, [dark]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
  }, []);

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tbilisi",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!selected || !modalRef.current) return;
    const dialog = modalRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      projectTrigger.current?.focus();
    };
  }, [selected]);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <div className={`site ${dark ? "dark-mode" : ""}`}>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="header shell">
        <a className="wordmark" href="/" aria-label={`${profile.name} home`}>
          dg<span>.</span>
          <span className="wordmark-line" />
          <span className="wordmark-name">{profile.name}</span>
        </a>
        <nav className={menuOpen ? "navigation open" : "navigation"} aria-label="Main navigation">
          <a href={`${homePrefix}#work`} onClick={() => setMenuOpen(false)}>
            Work <span aria-hidden="true">{projectCount}</span>
          </a>
          <a
            href="/experience/"
            aria-current={isExperience ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Experience
          </a>
          <a href={`${homePrefix}#about`} onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="/contact/" aria-current={isContact ? "page" : undefined} onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            <Icon name={dark ? "sun" : "moon"} size={17} />
          </button>
          <a className="button header-contact" href="/contact/">
            Let’s talk <Icon name="diagonal" size={15} />
          </a>
          <button
            className="mobile-menu theme-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        {isContact ? (
          <ContactPage time={time} copied={copied} onCopy={copyEmail} />
        ) : isExperience ? (
          <>
            <Experience />
            <ProjectGallery onOpen={openProject} experiencePage />
          </>
        ) : (
          <>
            <section className="hero shell">
              <div className="hero-card">
                <div className="hero-grid" aria-hidden="true" />
                <div className="hero-content">
                  <div className="available">
                    <span /> Open to interesting projects <Icon name="diagonal" size={12} />
                  </div>
                  <div className="hero-intro">INDEPENDENT DEVELOPER & CREATIVE THINKER</div>
                  <h1>
                    Good code.
                    <br />
                    Great <span>experiences.</span>
                  </h1>
                  <p>
                    I’m {profile.firstName}, a full-stack developer working with C# and .NET.
                    <br className="desktop-break" /> {profile.intro}
                  </p>
                  <div className="hero-buttons">
                    <a href="#work" className="button button-lime">
                      Explore my work <Icon name="diagonal" size={17} />
                    </a>
                    <a href="/experience/" className="button button-outline-lime">
                      Work experience <Icon name="diagonal" size={17} />
                    </a>
                    <a href="#about" className="hero-about">
                      A little about me <Icon name="arrow" size={15} />
                    </a>
                  </div>
                </div>
                <Sculpture />
                <div className="floating-label label-code">
                  <span className="float-icon">
                    <Icon name="code" size={18} />
                  </span>
                  <div>
                    Built with intention<span>From the first line.</span>
                  </div>
                  <span className="label-plus">+</span>
                </div>
                <div className="floating-label label-detail">
                  <span className="small-spark">✳</span> A thing for the details.
                </div>
                <div className="hero-bottom">
                  <span>
                    <span className="location-mark" /> BASED IN GEORGIA{" "}
                    <span className="hero-divider">/</span> BUILDING EVERYWHERE
                  </span>
                  <a href="#work">
                    SCROLL TO EXPLORE <Icon name="down" size={13} />
                  </a>
                </div>
              </div>
            </section>
            <div className="stack-strip shell">
              <span className="stack-heading">GOOD IDEAS. THE RIGHT TOOLS.</span>
              <div className="stack-items">
                <span>
                  <b className="dotnet">.N</b> .NET
                </span>
                <span>
                  <b className="csharp">C#</b>
                </span>
                <span>
                  <span className="react-mark">⚛</span> React
                </span>
                <span>
                  <b className="ts-mark">TS</b> TypeScript
                </span>
                <span>
                  <Icon name="layers" size={21} /> Blazor
                </span>
                <span>
                  <Icon name="code" size={21} /> Python
                </span>
              </div>
              <span className="stack-end">
                AND ALWAYS LEARNING <Icon name="diagonal" size={13} />
              </span>
            </div>

            <ProjectGallery onOpen={openProject} />

            <section id="about" className="about-section shell">
              <div className="about-main">
                <div className="section-eyebrow">
                  <span /> THE PERSON BEHIND THE PIXELS
                </div>
                <h2>
                  Developer by trade.
                  <br />
                  <span>Curious by default.</span>
                </h2>
                <p>I’m {profile.name}, a software developer based in {profile.location}. I study computer science at Georgian American University.</p>
                <p>I like seeing a project through from the interface to the server it runs on. Outside work, that same curiosity usually leads back to my workbench or homelab.</p>
                <a className="text-link" href="/experience/">
                  A closer look at my experience <Icon name="diagonal" size={16} />
                </a>
              </div>
              <div className="about-notes">
                <div className="note-top">
                  <span className="note-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>workbench.txt</span>
                  <Icon name="code" size={14} />
                </div>
                <div className="note-body">
                  <div>
                    <span>01</span>
                    <code>
                      <i>const</i> workbench = {"{"}
                    </code>
                  </div>
                  <div>
                    <span>02</span>
                    <code>
                      {" "}
                      location: <em>"Tbilisi"</em>,
                    </code>
                  </div>
                  <div>
                    <span>03</span>
                    <code>
                      {" "}
                      build: <em>"FPV drones"</em>,
                    </code>
                  </div>
                  <div>
                    <span>04</span>
                    <code>
                      {" "}
                      print: <em>"3D prototypes"</em>,
                    </code>
                  </div>
                  <div>
                    <span>05</span>
                    <code>
                      {" "}
                      host: <em>"Homelab services"</em>,
                    </code>
                  </div>
                  <div>
                    <span>06</span>
                    <code>
                      {" "}
                      tinker: <em>"Embedded systems"</em>
                    </code>
                  </div>
                  <div>
                    <span>07</span>
                    <code>{"};"}</code>
                  </div>
                  <div className="note-comment">
                    <span>08</span>
                    <code>// Always a work in progress.</code>
                  </div>
                </div>
                <div className="note-footer">
                  <span>
                    <span className="status-dot" /> All systems curious
                  </span>
                  <span>
                    UTF-8 <Icon name="check" size={12} />
                  </span>
                </div>
              </div>
            </section>
          </>
        )}

        {!isContact && (
          <section id="contact" className="contact-section shell">
            <div className="contact-card">
              <div className="contact-glow" />
              <div>
                <div className="section-eyebrow">
                  <span /> NEXT UP: YOUR IDEA
                </div>
                <h2>
                  Something in mind?
                  <br />
                  Let’s make it <span>happen.</span>
                </h2>
                <p>For jobs, contracts, or a project you’d like to discuss.</p>
              </div>
              <div className="contact-right">
                <a className="button button-lime" href="/contact/">
                  Say hello <Icon name="diagonal" size={18} />
                </a>
                <button className="copy-email" onClick={copyEmail}>
                  {profile.email} <Icon name={copied ? "check" : "copy"} size={14} />
                </button>
                <span className="copy-status" role="status">
                  {copied ? "Email copied to clipboard" : "DIRECT EMAIL & INQUIRIES"}
                </span>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="footer shell">
        <div>
          <a className="wordmark" href="/">
            dg<span>.</span>
          </a>
          <span>Thoughtfully designed. Carefully built.</span>
        </div>
        <span className="footer-time">
          TBILISI <span>{time} GET</span>
        </span>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <Icon name="diagonal" size={12} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <Icon name="diagonal" size={12} />
          </a>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#" className="back-top" aria-label="Back to top">
            <Icon name="down" size={15} />
          </a>
        </div>
      </footer>
      {selected && (
        <dialog
          ref={modalRef}
          className="project-modal"
          aria-labelledby="modal-title"
          onCancel={(event) => {
            event.preventDefault();
            setSelected(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              const bounds = event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom
              ) setSelected(null);
            }
          }}
        >
          <button
            autoFocus
            className="modal-close"
            onClick={() => setSelected(null)}
            aria-label="Close project details"
          >
            <Icon name="close" />
          </button>
          <ProjectPreview preview={selected.preview} />
          <div className="modal-content">
            <div className="section-eyebrow">{selected.type}</div>
            <h2 id="modal-title">{selected.title}</h2>
            <p>{selected.description}</p>
            <div className="project-tags">
              {selected.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {(selected.url || selected.demoUrl) && (
              <div className="project-modal-links">
                {selected.demoUrl && (
                  <a className="button" href={selected.demoUrl} target="_blank" rel="noreferrer">
                    View live demo <Icon name="diagonal" size={16} />
                  </a>
                )}
                {selected.url && (
                  <a className="button" href={selected.url} target="_blank" rel="noreferrer">
                    {selected.url.startsWith("https://github.com/") ? "View code on GitHub" : "Visit project"}
                    <Icon name="diagonal" size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
