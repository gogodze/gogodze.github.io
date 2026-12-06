import {homelab, profile, projects} from "../constants/portfolio";
import {projectPath} from "../site";
import ProjectPreview from "./ProjectPreview";
import {ButtonLink} from "./ui/Button";
import Icon from "./ui/Icon";

export default function ProjectGallery() {
    return (
        <section id="work" className="work-section shell" aria-labelledby="work-title">
            <div className="section-heading">
                <div>
                    <h2 id="work-title">
                        Less talk. <span>More shipped.</span>
                    </h2>
                    <p>A few things I’ve built, broken, and made better.</p>
                </div>
                <ButtonLink
                    href={projectPath(homelab)}
                    variant="accent"
                    size="touch"
                    className="homelab-link"
                    endIcon="arrow_forward"
                    iconSize={16}
                >
                    My homelab
                </ButtonLink>
            </div>
            <div className="project-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.id}>
                        {project.preview && (
                            <a
                                className="preview-button"
                                href={projectPath(project)}
                                aria-label={`Read about ${project.title}`}
                            >
                                <ProjectPreview preview={project.preview} decorative/>
                                <span className="preview-open">
                  <Icon name="arrow_outward" size={19}/>
                </span>
                            </a>
                        )}
                        <div className="project-meta">
                            <h3><a className="project-title" href={projectPath(project)}>{project.title}</a></h3>

                            {(project.demoUrl || project.url) && (
                                <a
                                    href={project.demoUrl ?? project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Open ${project.title} externally`}
                                >
                                    <Icon name="arrow_outward" size={18}/>
                                </a>
                            )}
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
                <Icon name="terminal" size={20}/>
                <span>There’s more where that came from.</span>
                <span className="github-link-action">
          Visit my GitHub <Icon name="arrow_outward" size={16}/>
        </span>
            </a>
        </section>
    );
}
