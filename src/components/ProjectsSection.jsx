import React, { useMemo } from "react";

export default function ProjectsSection({ projectsData, filter, setFilter }) {
  const allTechs = useMemo(() => ["All", ...new Set(projectsData.flatMap((project) => project.tech))], [projectsData]);

  const filteredProjects = useMemo(
    () => (filter === "All" ? projectsData : projectsData.filter((project) => project.tech.includes(filter))),
    [filter, projectsData]
  );

  return (
    <section id="projects" className="section projects-section">
      <h2>Projects</h2>

      <div className="filter-container">
        {allTechs.map((tech) => (
          <button key={tech} className={`filter-btn ${filter === tech ? "active" : ""}`} onClick={() => setFilter(tech)} type="button">
            {tech}
          </button>
        ))}
      </div>

      <div className="projects">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3><b>{project.title}</b></h3>
            <p className="project-desc">{project.desc}</p>
            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="project-actions">
              {project.links.map((link) => (
                <a key={link.label} className={`btn ${link.outline ? "outline" : ""}`} href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}