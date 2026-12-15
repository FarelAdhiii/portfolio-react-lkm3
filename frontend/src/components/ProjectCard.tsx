import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const demoHref = project.demo_url || project.demoUrl || "";
  const sourceHref = project.github_url || project.sourceUrl || "";
  const techItems =
    project.techs?.map((t) => t.name) ??
    project.Techs?.map((t) => t.name) ??
    project.Teches?.map((t) => t.name) ??
    project.stack ??
    [];

  return (
    <article className="project-card">
      <div className="project-card-top">
        {project.status && <span className="card-eyebrow">{project.status}</span>}
        <span className="project-mark" aria-hidden="true">↗</span>
      </div>
      <h3>{project.title}</h3>
      {project.description && <p>{project.description}</p>}
      <ul className="tag-list" aria-label="Teknologi">
        {techItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {(demoHref || sourceHref) && (
        <div className="project-links">
          {demoHref && (
            <a href={demoHref} target="_blank" rel="noreferrer">
              Live demo ↗
            </a>
          )}
          {sourceHref && (
            <a href={sourceHref} target="_blank" rel="noreferrer">
              Source code ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}