import { useState } from "react";
import { experiences } from "../../data/portfolio";
import SkillTrain from "./SkillTrain";
import experienceImg from "../../assets/experience.png";
import "./Experience.css";

/** Work history as the ID badges I've worn: tap one to see what I did there. */
function Experience() {
  const [active, setActive] = useState(0);
  const job = experiences[active];

  return (
    <section className="xp" id="experience">
      <h2 className="section-title">
        Work <span className="gradient-text">Experience</span>
      </h2>
      <p className="section-subtitle">Every role gave me a new badge. Tap one to see what I did with it.</p>

      <div className="xp-top">
        <div className="xp-badges">
          {experiences.map((item, i) => (
            <div className="xp-hanger" key={item.role} style={{ "--i": i } as React.CSSProperties}>
              <span className="xp-lanyard" aria-hidden="true" />
              <button
                type="button"
                className={`xp-badge${i === active ? " active" : ""}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className="xp-company">{item.company}</span>
                <span className="xp-role">{item.role}</span>
                <span className="xp-date">{item.duration}</span>
                <span className="xp-type">{item.isCurrent ? "● Active" : item.type}</span>
                <span className="xp-barcode" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <figure className="xp-art">
          <img src={experienceImg} alt="Sona working on a laptop" />
        </figure>
      </div>

      <div className="xp-detail" key={job.role}>
        <header>
          <h3>
            {job.role} <span>@ {job.company}</span>
          </h3>
          <p>
            {job.duration} · {job.type} · {job.location}
          </p>
        </header>

        <ul className="xp-points">
          {job.description.map((point, i) => (
            <li key={point} style={{ "--i": i } as React.CSSProperties}>
              {point}
            </li>
          ))}
        </ul>

        <SkillTrain skills={job.skills} />
      </div>
    </section>
  );
}

export default Experience;
