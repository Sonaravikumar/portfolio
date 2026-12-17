import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { skillCategories } from "../data/portfolio";
import skillImg from "../assets/skill.png";

function getCategoryIcon(title: string) {
  switch (title) {
    case "Backend & Architecture":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case "Languages":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "Databases & Caching":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case "AI & Integrations":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "Open-Source & Custom Pipelines":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "Frontend Development":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "Tools & DevOps":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
  }
}

function Skills() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const step = Math.min(360, trackRef.current.clientWidth * 0.85);
    trackRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="skills" id="skills">
      <div className="skills-header-row">
        <div className="skills-header-left">
          <h2 className="section-title">
            I&apos;ve <span className="gradient-text">Built With</span>
          </h2>
          <p className="section-subtitle">
            A curated selection of languages, backend frameworks, databases, and architectural tools that I use to engineer robust digital systems.
          </p>

          <div className="skills-carousel-controls" aria-label="Skills carousel controls">
            <button
              type="button"
              className="skills-carousel-btn"
              onClick={() => scrollCarousel("prev")}
              aria-label="Scroll skills left"
              title="Previous skills"
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              className="skills-carousel-btn"
              onClick={() => scrollCarousel("next")}
              aria-label="Scroll skills right"
              title="Next skills"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div className="skills-mascot-wrap">
          <img
            src={skillImg}
            alt="Sona Pandi — Design, Develop, Deploy"
            className="skills-mascot-image"
          />
        </div>
      </div>

      <div className="skills-carousel-wrapper">
        <div className="skills-container" ref={trackRef}>
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.title}>
              <div className="skill-card-header">
                <div className="skill-card-icon">
                  {getCategoryIcon(category.title)}
                </div>
                <div className="skill-card-info">
                  <h3>{category.title}</h3>
                  {category.description && (
                    <p className="skill-card-desc">{category.description}</p>
                  )}
                </div>
              </div>

              <ul className="skill-list">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <span className="skill-bullet">›</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;