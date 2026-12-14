import { useState } from "react";
import { FiArrowRight, FiGlobe } from "react-icons/fi";
import headerIntroImg from "../assets/header intro.png";
import "./HeaderIntro.css";

interface HeaderIntroProps {
  onExplore: () => void;
}

const introStats = [
  { value: "1+", label: "YEARS\nEXPERIENCE" },
  { value: "24+", label: "AI VIDEO &\nIMAGE MODELS" },
  { value: "7+", label: "PRODUCTION\nSYSTEMS" },
];

function HeaderIntro({ onExplore }: HeaderIntroProps) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 9 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleExploreClick = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    onExplore();
  };

  return (
    <header
      className={`header-intro${isLeaving ? " header-intro-leaving" : ""}`}
      id="intro"
      aria-label="Portfolio Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Theme Glow */}
      <div className="header-intro-glow" aria-hidden="true" />

      {/* Top Micro Header */}
      <div className="header-intro-topbar">
        <div className="header-intro-top-left">
          <span className="header-intro-role-tag">AI &amp; BACKEND DEVELOPER</span>
          <span className="header-intro-role-sub">SYSTEMS &amp; AGENTIC AI</span>
        </div>
        <div className="header-intro-top-right">
          <span>OPEN TO OPPORTUNITIES</span>
          <span className="header-intro-spark" aria-hidden="true">✦</span>
        </div>
      </div>

      {/* Center-Top Intro Block */}
      <div className="header-intro-grid">
        <div className="header-intro-left">
          <p className="header-intro-script">Hello, I&apos;m</p>
          <h1 className="header-intro-name">
            <span>SONA</span>
            <span>PANDI</span>
          </h1>
          <p className="header-intro-subtitle">
            AI &amp; BACKEND DEVELOPER
          </p>
          <p className="header-intro-bio">
            I design and build scalable Node.js &amp; FastAPI backends, multi-model AI
            pipelines, MCP agents, and real-time media platforms.
          </p>
          <div className="header-intro-location">
            <FiGlobe className="header-intro-location-icon" aria-hidden="true" />
            <span>MADURAI, TAMILNADU, INDIA </span>
          </div>
        </div>
      </div>

      {/* Portrait Stage (fills remaining space cleanly without overlapping top text) */}
      <div className="header-intro-stage">
        <div className="header-intro-backdrop-word" aria-hidden="true">
          <span>PORTFOLIO</span>
        </div>

        <div
          className="header-intro-portrait-wrap"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
        >
          <img
            src={headerIntroImg}
            alt="Sona Pandi — AI & Backend Developer"
            className="header-intro-portrait"
          />
        </div>
      </div>

      {/* Bottom-Right Experience & Stats Column */}
      <div className="header-intro-right">
        <div className="header-intro-badge-note">
          <span className="header-intro-badge-star" aria-hidden="true">✦</span>
          <p>
            Turning ideas into<br />
            scalable AI &amp; backend<br />
            experiences.
          </p>
        </div>

        <div className="header-intro-stats">
          {introStats.map((item) => (
            <div key={item.label} className="header-intro-stat-item">
              <span className="header-intro-stat-value">{item.value}</span>
              <span className="header-intro-stat-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Center Highlighted Explore CTA */}
      <button
        type="button"
        className="header-intro-scroll-btn"
        onClick={handleExploreClick}
        aria-label="Explore full portfolio"
      >
        <span>Explore Portfolio</span>
        <FiArrowRight className="header-intro-scroll-icon" aria-hidden="true" />
      </button>
    </header>
  );
}

export default HeaderIntro;
