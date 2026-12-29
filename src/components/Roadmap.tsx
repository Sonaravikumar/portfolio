import { useEffect, useRef, useState } from "react";
import { stages } from "../data/roadmap";
import level1 from "../assets/roadmap level1.png";
import level2 from "../assets/roadmap level2.png";
import level3 from "../assets/roadmap level3.png";
import level4 from "../assets/roadmap level 4.png";
import level5 from "../assets/roadmap level 5.png";
import "./Roadmap.css";

// One outfit per level: the runner changes as she levels up
const outfits = [level5, level2, level3, level4, level1];
const last = stages.length - 1;

// Each level is its own season; `bit` is what drifts across the sky
const seasons = [
  { id: "spring", name: "Spring", bit: "🌸" },
  { id: "summer", name: "Summer", bit: "✨" },
  { id: "monsoon", name: "Monsoon", bit: "💧" },
  { id: "autumn", name: "Autumn", bit: "🍂" },
  { id: "winter", name: "Winter", bit: "❄️" },
];
const drops = Array.from({ length: 18 }, (_, i) => i);

/** Career as seasons in the clouds: scrolling merges a level's clouds into one, which splits into the next. */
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
      // 0 while resting on a level (clouds apart), 1 halfway to the next one (merged; the level swaps)
      const step = (p * last) % 1;
      const cover = Math.min(1, Math.max(0, (0.44 - Math.abs(step - 0.5)) / 0.34));
      section.style.setProperty("--cover", String(cover));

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
      data-season={seasons[active].id}
      style={{ "--count": stages.length } as React.CSSProperties}
    >
      <div className="career-stage">
        {/* Ambient clouds passing naturally across the sky */}
        <div className="career-passing-clouds" aria-hidden="true">
          <span className="passing-cloud pc-1" />
          <span className="passing-cloud pc-2" />
          <span className="passing-cloud pc-3" />
          <span className="passing-cloud pc-4" />
          <span className="passing-cloud pc-5" />
        </div>

        <div className="career-weather" aria-hidden="true" key={active}>
          {drops.map((n) => (
            <span
              key={n}
              style={{ left: `${(n * 37 + 5) % 100}%`, animationDelay: `${-n * 0.7}s`, animationDuration: `${6 + (n % 5)}s` }}
            >
              {seasons[active].bit}
            </span>
          ))}
        </div>

        <header className="career-head">
          <h2 className="section-title">
            My Career <span className="gradient-text">Run</span>
          </h2>
          <p>Scroll through the levels of my journey.</p>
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
              <li
                key={stage.id}
                className={`career-cloud${i === active ? " current" : ""}`}
                data-season={seasons[i].id}
              >
                <div className="career-bit">
                  <p className="career-season">
                    {seasons[i].bit} {seasons[i].name}
                  </p>
                  <span className="career-commit">
                    {stage.level} · {stage.rank} · {stage.period}
                  </span>
                  <h3>{stage.title}</h3>
                  <p className="career-sub">{stage.subtitle}</p>
                </div>
                <div className="career-bit">
                  <p className="career-desc">{stage.description}</p>
                </div>
                <div className="career-bit">
                  <p className="career-highlight">✦ {stage.highlight}</p>
                </div>
                <div className="career-bit">
                  <ul className="career-skills">
                    {stage.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
                <p className="career-merged" aria-hidden="true">
                  {seasons[i].bit} {seasons[i].name}
                </p>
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
