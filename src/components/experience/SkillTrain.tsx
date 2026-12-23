import "./SkillTrain.css";

/** Streamlined nose of the bullet train, pointing the way it travels. */
function Engine() {
  return (
    <svg className="train-engine" viewBox="0 0 120 46">
      <path d="M118 2H66C38 2 14 18 4 30c-4 5-1 10 6 10h108Z" fill="#8b35e8" />
      <path d="M64 8c-14 1-27 8-34 16h34Z" fill="#08050d" />
      <rect x="74" y="8" width="16" height="13" rx="4" fill="#08050d" />
      <rect x="96" y="8" width="16" height="13" rx="4" fill="#08050d" />
      <path d="M8 31h110v4H7Z" fill="#d8b4fe" />
      <circle cx="11" cy="34" r="2.5" fill="#fff" />
      {[36, 56, 94].map((x) => (
        <circle key={x} cx={x} cy="40" r="5" fill="#08050d" stroke="#d8b4fe" strokeWidth="2" />
      ))}
    </svg>
  );
}

/** A bullet train that carries the skills of one role past, one coach each. */
function SkillTrain({ skills }: { skills: string[] }) {
  return (
    <div className="train" style={{ "--seconds": `${skills.length * 2.2 + 8}s` } as React.CSSProperties}>
      {/* Two identical trains make the loop seamless; screen readers only get the first */}
      {[0, 1].map((copy) => (
        <ul key={copy} className="train-set" aria-hidden={copy === 1}>
          <li className="train-head" aria-hidden="true">
            <Engine />
          </li>
          {skills.map((skill) => (
            <li key={skill} className="train-wagon">
              {skill}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default SkillTrain;
