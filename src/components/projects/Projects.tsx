import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiGithub } from "react-icons/fi";
import { projects } from "../../data/portfolio";
import projectImg from "../../assets/project.png";
import ProjectCartoonMascot from "./ProjectCartoonMascot";
import "./ProjectMascot.css";
import "./Screening.css";

interface ProjectsProps {
  onSelectArchitecture?: (archId: string) => void;
}

const sceneNumber = (i: number) => String(i + 1).padStart(2, "0");

/** Projects presented like a screening room: one big screen, and a film strip to pick the scene. */
function Projects({ onSelectArchitecture }: ProjectsProps) {
  const [active, setActive] = useState(0);
  const [fullCredits, setFullCredits] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const project = projects[active];
  const lines = fullCredits ? project.description : project.description.slice(0, 3);

  const select = (index: number) => {
    setActive((index + projects.length) % projects.length);
    setFullCredits(false);
  };

  // Keep the chosen frame in view without moving the page
  useEffect(() => {
    const strip = stripRef.current;
    const frame = strip?.children[active] as HTMLElement | undefined;
    if (!strip || !frame) return;
    strip.scrollTo({
      left: frame.offsetLeft - (strip.clientWidth - frame.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const onStripKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    select(active + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section className="projects" id="projects">
      <header className="screening-head">
        <div>
          <h2 className="section-title">
            Now <span className="gradient-text">Screening</span>
          </h2>
          <p className="section-subtitle">
            {projects.length} projects, one screen. Pick a scene from the film strip.
          </p>
        </div>
        <img className="screening-host" src={projectImg} alt="Sona sitting on a stack of books" />
      </header>

      <div className="screen">
        <article className="screen-frame" key={project.title}>
          <div className="screen-visual">
            <span className="screen-scene">SCENE {sceneNumber(active)}</span>
            <ProjectCartoonMascot architectureId={project.architectureId} title={project.title} />
            <ul className="screen-tech">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className="screen-story">
            <div className="screen-badges">
              {project.category && <span>{project.category}</span>}
              {project.status && <span className="screen-status">{project.status}</span>}
            </div>
            <h3>{project.title}</h3>
            <p className="screen-tagline">{project.tagline}</p>

            <ul className="screen-lines">
              {lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {project.description.length > 3 && (
              <button
                type="button"
                className="screen-more"
                aria-expanded={fullCredits}
                onClick={() => setFullCredits((v) => !v)}
              >
                {fullCredits ? "Show less" : `Full credits (+${project.description.length - 3})`}
              </button>
            )}

            <div className="screen-actions">
              {project.liveDemo && (
                <a className="screen-btn primary" href={project.liveDemo} target="_blank" rel="noreferrer">
                  Live demo <FiArrowUpRight />
                </a>
              )}
              {project.github && (
                <a className="screen-btn" href={project.github} target="_blank" rel="noreferrer">
                  <FiGithub /> Code
                </a>
              )}
              {project.architectureId && (
                <a
                  className="screen-btn"
                  href="#architecture"
                  onClick={() => onSelectArchitecture?.(project.architectureId!)}
                >
                  View architecture
                </a>
              )}
            </div>
          </div>
        </article>
      </div>

      <div className="reel">
        <button type="button" className="reel-arrow" onClick={() => select(active - 1)} aria-label="Previous project">
          <FiChevronLeft />
        </button>
        <div className="reel-strip" ref={stripRef} onKeyDown={onStripKey}>
          {projects.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className={`reel-frame${i === active ? " active" : ""}`}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              <span className="reel-number">{sceneNumber(i)}</span>
              <span className="reel-title">{item.title}</span>
            </button>
          ))}
        </div>
        <button type="button" className="reel-arrow" onClick={() => select(active + 1)} aria-label="Next project">
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}

export default Projects;
