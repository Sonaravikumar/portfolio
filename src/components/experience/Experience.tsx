import { experiences } from "../../data/portfolio";
import ExperienceCard from "./ExperienceCard";
import experienceBannerImg from "../../assets/experience section.jpeg";

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2 className="section-title">
        Work <span className="gradient-text">Experience</span>
      </h2>
      <p className="section-subtitle">
        A timeline of my professional career, roles, and accomplishments in building scalable backend systems.
      </p>

      {/* Experience Visual Showcase Banner */}
      <div className="experience-showcase-banner">
        <div className="experience-banner-image-wrap">
          <img
            src={experienceBannerImg}
            alt="Developer Workspace and Engineering Experience"
            className="experience-banner-image"
          />
        </div>
        <div className="experience-banner-info">
          <span className="experience-banner-badge">💼 Engineering Journey</span>
          <h3 className="experience-banner-title">
            Building Production AI &amp; Scalable Backends
          </h3>
          <p className="experience-banner-desc">
            From crafting interactive React UIs to architecting Node.js &amp; Python FastAPI microservices, custom Claude Sonnet 5.5 MCP agents, and multi-model media pipelines.
          </p>
          <div className="experience-banner-pills">
            <span className="exp-banner-pill">⚡ 1+ Year Experience</span>
            <span className="exp-banner-pill">🤖 Agentic AI &amp; MCP</span>
            <span className="exp-banner-pill">🎬 24+ AI Models</span>
            <span className="exp-banner-pill">🚂 Event-Driven Systems</span>
          </div>
        </div>
      </div>

      <div className="experience-container">

        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.role}
            experience={experience}
          />
        ))}

      </div>
    </section>
  );
}

export default Experience;