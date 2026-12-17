import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
  onViewMore: (project: Project) => void;
  onSelectArchitecture?: (archId: string) => void;
  orbitStyle?: React.CSSProperties;
}

function ProjectCard({
  project,
  onViewMore,
  onSelectArchitecture,
  orbitStyle,
}: ProjectCardProps) {
  const visibleTechs = project.technologies.slice(0, 2);
  const extraTechCount = Math.max(0, project.technologies.length - visibleTechs.length);

  return (
    <article
      className="project-card project-card-orbit"
      style={orbitStyle}
    >
      <div className="project-card-glow"></div>

      <div className="project-card-inner">
        {/* Top Meta Bar */}
        <div className="project-meta-bar">
          {project.category && (
            <span className="project-category-badge">{project.category}</span>
          )}
          {project.status && (
            <span className="project-status-dot-only" title={project.status}>
              <span className="status-dot"></span>
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="project-title">{project.title}</h3>

        {/* Compact Tech Stack Preview */}
        <div className="project-technologies">
          {visibleTechs.map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="project-tech-pill project-tech-more">+{extraTechCount}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="project-links">
          <button
            type="button"
            className="project-btn-primary"
            onClick={() => onViewMore(project)}
          >
            <span>View More</span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>

          {project.architectureId && (
            <a
              href="#architecture"
              className="project-btn-secondary"
              onClick={() => onSelectArchitecture?.(project.architectureId!)}
              title="View Architecture"
            >
              <span>Arch</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
