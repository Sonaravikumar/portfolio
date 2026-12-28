import { useState } from "react";
import { skillCategories } from "../data/portfolio";
import skillImg from "../assets/skill.png";
import "./Skills.css";

/** Skills as a server rack: each category is a unit, and opening it shows what runs on it. */
function Skills() {
  const [open, setOpen] = useState(0);
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="sk" id="skills">
      <h2 className="section-title">
        I&apos;ve <span className="gradient-text">Built With</span>
      </h2>
      <p className="section-subtitle">Open a unit in the rack to see what runs on it.</p>

      <div className="sk-layout">
        <figure className="sk-art">
          <img src={skillImg} alt="Sona stacking building blocks" />
        </figure>

        <div className="sk-rack">
          <div className="sk-rack-head">
            <span>
              skill-rack · {skillCategories.length} units
            </span>
            <button type="button" aria-pressed={showAll} onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Collapse" : "Power on all"}
            </button>
          </div>

          {skillCategories.map((category, i) => {
            const isOpen = showAll || i === open;
            return (
              <div className={`sk-unit${isOpen ? " open" : ""}`} key={category.title}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`sk-unit-${i}`}
                    onClick={() => {
                      setOpen(!showAll && i === open ? -1 : i);
                      setShowAll(false);
                    }}
                  >
                    <span className="sk-slot">U{String(i + 1).padStart(2, "0")}</span>
                    <span className="sk-name">{category.title}</span>
                    <span className="sk-leds" aria-hidden="true">
                      {category.skills.map((skill, led) => (
                        <i key={skill} style={{ "--i": led } as React.CSSProperties} />
                      ))}
                    </span>
                    <span className="sk-count">{category.skills.length}</span>
                  </button>
                </h3>

                <div className="sk-drawer" id={`sk-unit-${i}`} inert={!isOpen}>
                  <div>
                    {category.description && <p>{category.description}</p>}
                    <ul>
                      {category.skills.map((skill, port) => (
                        <li key={skill} style={{ "--i": port } as React.CSSProperties}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
