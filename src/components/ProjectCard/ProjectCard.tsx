import type { Project } from "../../types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      <div
        className={`project-card__header project-card__header--${project.id}`}
      >
        <span>{project.name}</span>
      </div>
      <h3 className="project-card__name">{project.name}</h3>
      {project.description.map((paragraph) => (
        <p key={paragraph} className="project-card__description">
          {paragraph}
        </p>
      ))}
      <div className="project-card__links">
        <a href={project.githubUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">⌥</span> Code
        </a>
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">↗</span> Live
        </a>
      </div>
    </li>
  );
}
