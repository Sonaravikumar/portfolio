import { useEffect, useRef, useState } from "react";
import { stages } from "../data/roadmap";
import level1 from "../assets/roadmap level1.png";
import level2 from "../assets/roadmap level2.png";
import level3 from "../assets/roadmap level3.png";
import level4 from "../assets/roadmap level 4.png";
import level5 from "../assets/roadmap level 5.png";
import "./Roadmap.css";

// One outfit per level: the runner changes as she levels up
const outfits = [level1, level2, level3, level4, level5];
const last = stages.length - 1;

/** Career as a side-scrolling run: scrolling down moves the track past the runner. */
export default function Roadmap() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const idleRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const p = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      section.style.setProperty("--p", String(p));
      setActive(Math.round(p * last));

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setRunning(true);
        if (idleRef.current) window.clearTimeout(idleRef.current);
        idleRef.current = window.setTimeout(() => setRunning(false), 180);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (idleRef.current) window.clearTimeout(idleRef.current);
    };
  }, []);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (distance * index) / last, behavior: "smooth" });
  };

  return (
    <section
      className={`career-run${running ? " running" : ""}`}
      id="roadmap"
      ref={sectionRef}
      style={{ "--count": stages.length } as React.CSSProperties}
    >
      <div className="career-stage">
        <header className="career-head">
          <h2 className="section-title">
            My Career <span className="gradient-text">Run</span>
          </h2>
          <p>Keep scrolling: she runs, the levels come to you.</p>
          <nav className="career-levels" aria-label="Jump to a career level">
            {stages.map((stage, i) => (
              <button
                key={stage.id}
                type="button"
                className={i <= active ? "done" : ""}
                aria-current={i === active ? "step" : undefined}
                onClick={() => jumpTo(i)}
              >
                v{stage.id}.0
              </button>
            ))}
          </nav>
        </header>

        <div className="career-window">
          <ol className="career-track">
            {stages.map((stage, i) => (
              <li key={stage.id} className={`career-card${i === active ? " current" : ""}`}>
                <img className="career-portrait" src={outfits[i]} alt={`Sona at ${stage.level}`} loading="lazy" />
                <span className="career-commit">
                  {stage.level} · {stage.rank} · {stage.period}
                </span>
                <h3>{stage.title}</h3>
                <p className="career-sub">{stage.subtitle}</p>
                <p className="career-desc">{stage.description}</p>
                <p className="career-highlight">✦ {stage.highlight}</p>
                <ul className="career-skills">
                  {stage.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="career-road" aria-hidden="true">
          <div className="career-runner">
            <img src={outfits[active]} alt="" key={active} />
            <span className="career-leg" />
            <span className="career-leg" />
          </div>
        </div>
      </div>
    </section>
  );
}
