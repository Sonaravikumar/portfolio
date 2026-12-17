import { useState, useEffect } from "react";
import { projects } from "../../data/portfolio";
import type { Project } from "../../types/portfolio";
import ProjectCard from "./ProjectCard";
import ProjectCartoonMascot from "./ProjectCartoonMascot";
import projectCenterImg from "../../assets/project.png";
import "./ProjectsCartoon.css";

interface ProjectsProps {
  onSelectArchitecture?: (archId: string) => void;
}

function Projects({ onSelectArchitecture }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const total = projects.length;

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">
        Featured <span className="gradient-text">Projects</span>
      </h2>
      <p className="section-subtitle">
        Production applications, backend services, and scalable API platforms I&apos;ve engineered from scratch.
      </p>

      {/* Circular Orbit Showcase around project.png */}
      <div className="projects-orbit-stage">

        {/* Centerpiece Image */}
        <div className="projects-orbit-center">
          <div className="projects-center-octagon">
            <div className="projects-center-glow" aria-hidden="true" />
            <img
              src={projectCenterImg}
              alt="Sona Pandi — Projects Showcase"
              className="projects-center-img"
            />
            <div className="projects-center-caption">
              <span className="projects-center-badge">✦ {total} Systems</span>
              <span className="projects-center-label">Projects</span>
            </div>
          </div>
        </div>

        {/* All Project Cards arranged in a Circle */}
        <div className="projects-orbit-cards">
          {projects.map((project, idx) => {
            const angleRad = ((-90 + (360 / total) * idx) * Math.PI) / 180;
            const leftPct = 50 + 40 * Math.cos(angleRad);
            const topPct = 50 + 39 * Math.sin(angleRad);

            return (
              <ProjectCard
                key={project.title}
                project={project}
                onViewMore={setSelectedProject}
                onSelectArchitecture={onSelectArchitecture}
                orbitStyle={
                  {
                    "--orbit-left": `${leftPct.toFixed(2)}%`,
                    "--orbit-top": `${topPct.toFixed(2)}%`,
                    "--orbit-idx": idx,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      </div>

      {/* Full Project Details Dialog Modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="project-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-header">
              <div className="project-modal-badges">
                {selectedProject.category && (
                  <span className="project-category-badge">{selectedProject.category}</span>
                )}
                {selectedProject.status && (
                  <span className="project-status-badge">
                    <span className="status-dot"></span>
                    {selectedProject.status}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>

            <div className="project-modal-body">
              <div className="project-modal-mascot">
                <ProjectCartoonMascot
                  architectureId={selectedProject.architectureId}
                  title={selectedProject.title}
                />
              </div>

              <h3 id="project-modal-title" className="project-modal-title">
                {selectedProject.title}
              </h3>

              {selectedProject.tagline && (
                <p className="project-modal-tagline">{selectedProject.tagline}</p>
              )}

              <div className="project-modal-section">
                <div className="project-tech-label">Key Contributions &amp; Engineering</div>
                <div className="project-desc-group">
                  {selectedProject.description.map((desc, idx) => (
                    <div key={idx} className="project-desc-item">
                      <span className="project-desc-bullet">›</span>
                      <p>{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-modal-section">
                <div className="project-tech-label">Full Tech Stack</div>
                <div className="project-technologies">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="project-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-modal-footer">
              {selectedProject.liveDemo && (
                <a
                  href={selectedProject.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn-primary"
                >
                  <span>Live Application</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              )}

              {selectedProject.architectureId && (
                <a
                  href="#architecture"
                  className="project-btn-secondary"
                  onClick={() => {
                    onSelectArchitecture?.(selectedProject.architectureId!);
                    setSelectedProject(null);
                  }}
                >
                  <span>View Full Architecture</span>
                </a>
              )}

              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn-github"
                  aria-label="View on GitHub"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.01 2.05.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.24 2.86.12 3.16.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.69.82.58A12.01 12.01 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
              )}

              <button
                type="button"
                className="project-btn-secondary project-modal-close-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
