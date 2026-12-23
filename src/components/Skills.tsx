import { useState } from "react";
import { skillCategories } from "../data/portfolio";
import skillImg from "../assets/skill.png";
import "./Skills.css";

/** Skills as building blocks: pick a category and its blocks drop into place. */
function Skills() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? skillCategories : [skillCategories[active]];

  return (
    <section className="sk" id="skills">
      <h2 className="section-title">
        I&apos;ve <span className="gradient-text">Built With</span>
      </h2>
      <p className="section-subtitle">Pick a block to see what I build with it.</p>

      <div className="sk-layout">
        <figure className="sk-art">
          <img src={skillImg} alt="Sona stacking building blocks" />
        </figure>

        <div className="sk-panel">
          <div className="sk-picker">
            {skillCategories.map((category, i) => (
              <button
                key={category.title}
                type="button"
                className={!showAll && i === active ? "active" : ""}
                aria-pressed={!showAll && i === active}
                onClick={() => {
                  setActive(i);
                  setShowAll(false);
                }}
              >
                {category.title}
              </button>
            ))}
            <button
              type="button"
              className={`sk-all${showAll ? " active" : ""}`}
              aria-pressed={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              Show all
            </button>
          </div>

          {shown.map((category) => (
            <div className="sk-group" key={category.title}>
              <h3>{category.title}</h3>
              {category.description && <p>{category.description}</p>}
              <ul className="sk-blocks">
                {category.skills.map((skill, i) => (
                  <li key={skill} style={{ "--i": i } as React.CSSProperties}>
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
