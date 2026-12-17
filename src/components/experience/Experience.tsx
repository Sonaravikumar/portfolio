import { experiences } from "../../data/portfolio";
import ExperienceCard from "./ExperienceCard";
import experienceBannerImg from "../../assets/experience_sona.png";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-header-row">
        <div className="experience-header-text">
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            A timeline of my professional career, roles, and accomplishments in building scalable backend systems.
          </p>
        </div>

        <div className="experience-mascot-wrap">
          <img
            src={experienceBannerImg}
            alt="Sona Pandi — Software Engineer"
            className="experience-mascot-image"
          />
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