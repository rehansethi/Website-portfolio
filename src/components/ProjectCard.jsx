import { useState } from "react";

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`project-card ${open ? "open" : ""}`}
      onClick={() => setOpen(!open)}
    >
      <div className="project-header">
        <span className="project-icon">{project.icon}</span>
        <h3>{project.title}</h3>
      </div>

      <ul className="tech-list">
        {project.tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {open && (
        <p className="project-description">
          {project.description}
        </p>
      )}
    </div>
  );
}

export default ProjectCard;
