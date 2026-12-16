import { useEffect, useState } from "react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const imageSrc = project.image?.trim() || "";
  const demoHref = project.demo_url || project.demoUrl || "";
  const sourceHref = project.github_url || project.sourceUrl || "";
  const techItems =
    project.techs?.map((t) => t.name) ??
    project.Techs?.map((t) => t.name) ??
    project.Teches?.map((t) => t.name) ??
    project.stack ??
    [];

  useEffect(() => {
    setImgFailed(false);
  }, [imageSrc]);

  const showThumbnail = Boolean(imageSrc && !imgFailed);

  return (
    <article className="project-card">
      {showThumbnail && (
        <div className="project-thumb">
          <img
            src={imageSrc}
            alt={project.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        </div>
      )}
      <div className="project-card-top">
        {project.status && <span className="card-eyebrow">{project.status}</span>}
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