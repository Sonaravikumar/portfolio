import { useState, useEffect, useRef } from "react";
import { profile } from "../data/portfolio";
import { FiDownload, FiArrowUpRight  } from "react-icons/fi";
import cuteAiRobot from "../assets/CUTE AI ROBOT.png";

const codeLines = [
  { num: 1, text: 'const developer = {', tokens: [{ text: 'const ', cls: 'code-keyword' }, { text: 'developer ', cls: 'code-variable' }, { text: '= {', cls: 'code-punctuation' }] },
  { num: 2, text: '  name: "Sona Pandi",', tokens: [{ text: '  name: ', cls: 'code-key' }, { text: '"Sona Pandi"', cls: 'code-string' }, { text: ',', cls: 'code-punctuation' }] },
  { num: 3, text: '  role: "AI & Backend Engineer",', tokens: [{ text: '  role: ', cls: 'code-key' }, { text: '"AI & Backend Engineer"', cls: 'code-string' }, { text: ',', cls: 'code-punctuation' }] },
  { num: 4, text: '  skills: ["Node.js", "TypeScript", "MongoDB"],', tokens: [{ text: '  skills: [', cls: 'code-key' }, { text: '"Node.js", "TypeScript", "MongoDB"', cls: 'code-string' }, { text: '],', cls: 'code-punctuation' }] },
  { num: 5, text: '  passion: "Scalable Backend Systems"', tokens: [{ text: '  passion: ', cls: 'code-key' }, { text: '"Scalable Backend Systems"', cls: 'code-string' }] },
  { num: 6, text: '};', tokens: [{ text: '};', cls: 'code-punctuation' }] },
];

function Hero() {
  const [activeLine, setActiveLine] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isRobotDancing, setIsRobotDancing] = useState(false);
  const [isCornerRobotJumping, setIsCornerRobotJumping] = useState(false);
  const danceTimerRef = useRef<number | null>(null);
  const cornerTimerRef = useRef<number | null>(null);

  const handleRobotDance = () => {
    setIsRobotDancing(true);
    if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    danceTimerRef.current = window.setTimeout(() => {
      setIsRobotDancing(false);
    }, 3600);
  };

  const handleCornerRobotClick = () => {
    setIsCornerRobotJumping(true);
    if (cornerTimerRef.current) window.clearTimeout(cornerTimerRef.current);
    cornerTimerRef.current = window.setTimeout(() => {
      setIsCornerRobotJumping(false);
    }, 2200);
  };

  useEffect(() => {
    return () => {
      if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
      if (cornerTimerRef.current) window.clearTimeout(cornerTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (activeLine < codeLines.length) {
      const currentLineText = codeLines[activeLine].text;
      if (charIndex < currentLineText.length) {
        const timer = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 35);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setActiveLine((prev) => prev + 1);
          setCharIndex(0);
        }, 250);
        return () => clearTimeout(timer);
      }
    } else {
      const resetTimer = setTimeout(() => {
        setActiveLine(0);
        setCharIndex(0);
      }, 6000);
      return () => clearTimeout(resetTimer);
    }
  }, [activeLine, charIndex]);

  const renderLineContent = (lineObj: typeof codeLines[0], isCurrent: boolean) => {
    if (!isCurrent) {
      return lineObj.tokens.map((tok, i) => (
        <span key={i} className={tok.cls}>{tok.text}</span>
      ));
    }

    const textToRender = lineObj.text.slice(0, charIndex);
    return (
      <>
        <span className="code-variable">{textToRender}</span>
        <span className="typewriter-cursor">|</span>
      </>
    );
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">
          👋 Hello, I'm
        </p>

        <h1>
          <span className="gradient-text">
            {profile.name}
          </span>
        </h1>

        <div className="hero-role-wrap">
          <h2 className="hero-role-heading">
            {profile.role.startsWith("AI & Backend Developer") ? (
              <>
                AI &amp; Backend{" "}
                <span className="hero-role-d">
                  D
                  {/* Cute Mini AI Robot Sitting on Top of D (Click to Dance!) */}
                  <button
                    type="button"
                    className={`hero-role-robot${isRobotDancing ? " dancing" : ""}`}
                    onClick={handleRobotDance}
                    aria-label="Make robot dance"
                    title="Click me to dance!"
                  >
                    <svg viewBox="0 0 40 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-robot-svg">
                      {/* Music Notes when Dancing */}
                      {isRobotDancing && (
                        <g className="hero-robot-notes">
                          <text x="-2" y="10" fontSize="9" fill="#38bdf8" className="robot-note n-1">🎵</text>
                          <text x="32" y="8" fontSize="9" fill="#facc15" className="robot-note n-2">✨</text>
                        </g>
                      )}

                      {/* Antenna */}
                      <line x1="20" y1="9" x2="20" y2="3" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="20" cy="3" r="2.5" fill="#facc15" className="hero-robot-antenna" />

                      {/* Robot Head */}
                      <rect x="9" y="9" width="22" height="14" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
                      {/* Side Ear Bolts */}
                      <rect x="6.5" y="13.5" width="2.5" height="5" rx="1.2" fill="#818cf8" />
                      <rect x="31" y="13.5" width="2.5" height="5" rx="1.2" fill="#818cf8" />
                      {/* Visor Screen */}
                      <rect x="12" y="12" width="16" height="8" rx="3" fill="#030712" />
                      {/* Glowing Eyes */}
                      <g className="hero-robot-eyes">
                        <circle cx="16.5" cy="16" r="1.9" fill="#38bdf8" />
                        <circle cx="23.5" cy="16" r="1.9" fill="#38bdf8" />
                      </g>

                      {/* Robot Torso (seated right on top of D) */}
                      <rect x="12" y="23" width="16" height="10" rx="3.5" fill="#0f172a" stroke="#818cf8" strokeWidth="1.5" />
                      <circle cx="20" cy="28" r="2" fill="#38bdf8" className="hero-robot-core" />

                      {/* Little Arms (raise & groove when dancing!) */}
                      <path d="M 12 25 Q 7 28 11 31" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="hero-robot-arm-l" />
                      <path d="M 28 25 Q 33 28 29 31" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="hero-robot-arm-r" />

                      {/* Bent Sitting Legs Dangling Over D */}
                      <g className="hero-robot-leg-l">
                        <path d="M 16 32 L 13 36 L 14 41.5" stroke="#94a3b8" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <ellipse cx="14.5" cy="42" rx="2.3" ry="1.5" fill="#38bdf8" />
                      </g>
                      <g className="hero-robot-leg-r">
                        <path d="M 24 32 L 27 36 L 26 41.5" stroke="#94a3b8" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <ellipse cx="25.5" cy="42" rx="2.3" ry="1.5" fill="#c084fc" />
                      </g>
                    </svg>
                  </button>
                </span>
                eveloper
              </>
            ) : (
              profile.role
            )}
          </h2>
        </div>

        <p className="hero-description">
          {profile.tagline}
        </p>

        {/* Quick Contact Info */}
        <div className="hero-contact-bar">
          <span className="hero-contact-item">📍 Madurai, Tamil Nadu, India</span>
          <span className="hero-contact-item">✉ sonaravikumar2872@gmail.com</span>
        </div>

        {/* Action Buttons */}
        <div className="hero-actions">
          <a href="#contact" className="hero-btn-primary">
            Build Together <FiArrowUpRight />
          </a>
          <a
            href="/Sona_pandi-Resume.pdf"
            download="Sona_pandi-Resume.pdf"
            className="hero-btn-secondary"
          >
            <FiDownload /> Grab My CV
          </a>
        </div>

        {/* Social Icons */}
        <div className="hero-socials">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hero-social-icon"
            aria-label="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.01 2.05.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.24 2.86.12 3.16.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.69.82.58A12.01 12.01 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hero-social-icon"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            href="mailto:sonaravikumar2872@gmail.com"
            className="hero-social-icon"
            aria-label="Email"
          >
            ✉
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-visual-card">
          <div className="visual-header">
            <div className="visual-dots">
              <span className="visual-dot"></span>
              <span className="visual-dot"></span>
              <span className="visual-dot"></span>
            </div>
            <div className="visual-filename">
              <span className="ts-icon">TS</span> developer.ts
            </div>
          </div>

          <div className="visual-code-body">
            {codeLines.map((lineObj, idx) => {
              if (idx > activeLine) return null;
              const isCurrent = idx === activeLine;
              return (
                <div key={lineObj.num} className="code-line">
                  <span className="code-line-num">{lineObj.num}</span>
                  <div className="code-text-content">
                    {renderLineContent(lineObj, isCurrent)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cute AI Robot Right Next to Code Card */}
        <button
          type="button"
          className={`hero-corner-robot${isCornerRobotJumping ? " cheering" : ""}`}
          onClick={handleCornerRobotClick}
          aria-label="Cute AI Robot"
          title="Hi! I'm Sona's AI Bot!"
        >
          {isCornerRobotJumping && (
            <span className="hero-corner-sparkle" aria-hidden="true">✨ Hi!</span>
          )}
          <img src={cuteAiRobot} alt="Cute AI Robot" className="hero-corner-robot-img" />
        </button>
      </div>
    </section>
  );
}

export default Hero;