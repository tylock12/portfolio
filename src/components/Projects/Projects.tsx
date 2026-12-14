import { useState } from "react";
import { projects } from "../../data/projects";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import "./Projects.css";

export function Projects() {
  const [numberShown, setNumberShown] = useState(Math.min(projects.length, 3));

  function showMore() {
    setNumberShown(numberShown + 3);
  }

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <ul className="projects__grid">
        {projects.slice(0, numberShown).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
      {projects.length > 3 && numberShown < projects.length && (
        <button className="projects__more" onClick={showMore} type="button">
          Show more
        </button>
      )}
    </section>
  );
}
