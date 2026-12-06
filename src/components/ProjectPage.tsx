import { homelab, type Project } from "../constants/portfolio";
import ProjectPreview from "./ProjectPreview";
import { ButtonLink } from "./ui/Button";
import TagList from "./ui/TagList";

export default function ProjectPage({ project }: { project: Project }) {
  const hasPhoto = Boolean(project.preview && !project.preview.label);

  return (
    <article className="project-page shell" aria-labelledby="project-page-title">
      <ButtonLink href="/#work" variant="plain" className="experience-back" startIcon="arrow_back">
        Back to work
      </ButtonLink>
      <div className={hasPhoto ? "project-page-intro project-page-intro-with-photo" : "project-page-intro"}>
        <header className="project-page-header">
          <p className="section-eyebrow">{project.type}</p>
          <h1 id="project-page-title">{project.title}</h1>
          <p className="project-page-summary">{project.description}</p>
          <TagList tags={project.tags} />
          {(project.url || project.demoUrl) && (
            <div className="project-page-links">
              {project.demoUrl && (
                <ButtonLink href={project.demoUrl} size="touch" endIcon="arrow_outward">
                  View live demo
                </ButtonLink>
              )}
              {project.url && (
                <ButtonLink href={project.url} size="touch" endIcon="arrow_outward">
                  {project.url.startsWith("https://github.com/") ? "View code on GitHub" : "Visit project"}
                </ButtonLink>
              )}
            </div>
          )}
        </header>
        {project.preview && <ProjectPreview preview={project.preview} />}
      </div>
      <section className="project-page-notes" aria-labelledby="project-notes-title">
        <h2 id="project-notes-title">{project.id === homelab.id ? "What I use it for" : "Project notes"}</h2>
        {project.notes.map((note) => <p key={note}>{note}</p>)}
      </section>
    </article>
  );
}
