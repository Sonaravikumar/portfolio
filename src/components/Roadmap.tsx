import { useState, useEffect, useRef } from "react";
import { FiPlay, FiPause, FiChevronLeft, FiChevronRight, FiAward, FiZap, FiCode, FiArrowUpRight } from "react-icons/fi";
import roadmapLevel1Girl from "../assets/roadmap level1.png";
import roadmapLevel2Girl from "../assets/roadmap level2.png";
import roadmapLevel3Girl from "../assets/roadmap level3.png";
import roadmapLevel4Girl from "../assets/roadmap level 4.png";
import roadmapLevel5Girl from "../assets/roadmap level 5.png";
import "./Roadmap.css";

const levelAvatars: Record<number, { src: string; alt: string }> = {
  1: { src: roadmapLevel1Girl, alt: "Sona - Level 1 Frontend Explorer" },
  2: { src: roadmapLevel2Girl, alt: "Sona - Level 2 Backend & APIs" },
  3: { src: roadmapLevel3Girl, alt: "Sona - Level 3 Cloud & Scale" },
  4: { src: roadmapLevel4Girl, alt: "Sona - Level 4 AI Integrations" },
  5: { src: roadmapLevel5Girl, alt: "Sona - Level 5 Agentic Master" },
};

interface Stage {
  id: number;
  level: string;
  rank: string;
  title: string;
  subtitle: string;
  period: string;
  quote: string;
  mood: "happy" | "focused" | "excited" | "creative" | "boss";
  badgeEmoji: string;
  themeColor: string;
  skills: string[];
  description: string;
  questLoot: string;
  highlight: string;
  targetAnchor?: string;
}

const stages: Stage[] = [
  {
    id: 1,
    level: "Level 1",
    rank: "Novice Builder",
    title: "The Frontend Haven",
    subtitle: "Pixel Craft & Interactive Canvas",
    period: "Early 2024",
    quote: "“Hello World! Turning blank screens into responsive UI and visual drag-and-drop builders!”",
    mood: "happy",
    badgeEmoji: "🎨",
    themeColor: "#8b35e8",
    skills: ["React.js", "Tailwind CSS", "GrapesJS", "HTML5 & Modern CSS", "DOM Serialization"],
    description: "Started my journey crafting modern web apps. Engineered drag-and-drop builder components with GrapesJS, responsive landing pages, and interactive client-side state at Lithi & Zevotria.",
    questLoot: "Visual Canvas Mastery 🖌️",
    highlight: "Built modular website & email builders with real-time DOM serialization.",
    targetAnchor: "#projects"
  },
  {
    id: 2,
    level: "Level 2",
    rank: "Backend Alchemist",
    title: "The Server Stronghold",
    subtitle: "APIs, Security & Data Engines",
    period: "Mid 2024",
    quote: "“Entering the server room! Non-blocking I/O, secure JWT gates, and database schema design!”",
    mood: "focused",
    badgeEmoji: "⚡",
    themeColor: "#b78bff",
    skills: ["Node.js", "Express.js", "MongoDB", "JWT Auth & RBAC", "RESTful Architecture"],
    description: "Ventured into the core backend realm. Developed scalable REST APIs, role-based access control, cryptographic verification, and optimized MongoDB document indexing.",
    questLoot: "API Architect Seal 🛡️",
    highlight: "Engineered secure backend APIs with strict JWT auth and compound database indexing.",
    targetAnchor: "#architecture"
  },
  {
    id: 3,
    level: "Level 3",
    rank: "Queue Sorcerer",
    title: "Event-Driven Outpost",
    subtitle: "Message Brokers & High Throughput",
    period: "Early 2025",
    quote: "“Queues are running! Buffering bursts of webhooks without dropping a single packet!”",
    mood: "excited",
    badgeEmoji: "📨",
    themeColor: "#10b981",
    skills: ["RabbitMQ", "Redis Caching", "Meta WhatsApp API", "Rate Limiting", "Webhook Security"],
    description: "Tamed massive traffic spikes. Built decoupled asynchronous job systems with RabbitMQ, Redis session caching for sub-millisecond lookups, and token-bucket rate limiters.",
    questLoot: "Burst Shield ⚡",
    highlight: "Engineered sub-50ms webhook acknowledgment pipelines with RabbitMQ buffering.",
    targetAnchor: "#architecture"
  },
  {
    id: 4,
    level: "Level 4",
    rank: "Neural Craftsman",
    title: "Open-Source GenAI Forge",
    subtitle: "ComfyUI HDR, Qwen & Z-Depth FastAPI",
    period: "2025",
    quote: "“Local Qwen & FastAPI booted! Running ComfyUI HDR workflows, 24+ AI models & Z-Depth video!”",
    mood: "creative",
    badgeEmoji: "🧪",
    themeColor: "#f59e0b",
    skills: ["ComfyUI", "Python FastAPI", "WebGPU & WebCodecs", "FFmpeg", "Qwen Open Source", "14 Video & 10 Image Models"],
    description: "Stepped into open-source AI and custom media engines. Built ComfyUI node workflows for HDR upscaling, integrated Qwen with 14 AI video & 10 image models, and engineered the dual-engine Z-Depth Map Video Generator (Python FastAPI + PyTorch & in-browser WebGPU) with FFmpeg pipelines.",
    questLoot: "HDR Neural Lens 🔮",
    highlight: "Automated HDR latent upscaling, multi-model media pipelines, and FastAPI/WebGPU Z-Depth video rendering.",
    targetAnchor: "#projects"
  },
  {
    id: 5,
    level: "Level 5",
    rank: "Agentic Master (Boss Level)",
    title: "The Autonomous Studio",
    subtitle: "Agentic AI (Claude Sonnet 5.5 + MCP) & Kelly Gang",
    period: "Present",
    quote: "“Final Boss unlocked! Building an Agentic AI with Claude Sonnet 5.5 & custom MCP tools to direct full movies!”",
    mood: "boss",
    badgeEmoji: "👑",
    themeColor: "#ec4899",
    skills: ["Agentic AI", "Claude Sonnet 5.5", "Model Context Protocol (MCP)", "FastAPI & Node.js", "Z-Depth Map Video", "Kelly Gang Studio"],
    description: "The pinnacle quest! Engineered an Agentic AI orchestration system for Kelly Gang powered by Claude Sonnet 5.5 and custom Model Context Protocol (MCP) tool servers — executing multi-step workflows, coordinating backend Node.js & Python FastAPI services, and automating end-to-end movie production.",
    questLoot: "Agentic Crown of Kelly Gang 👑",
    highlight: "Autonomous Agentic AI platform orchestrating Claude Sonnet 5.5 MCP tools, backend services, and media pipelines.",
    targetAnchor: "#projects"
  }
];

function CartoonGirl({
  isWalking,
  themeColor,
  stageId,
  stageTitle,
}: {
  isWalking: boolean;
  themeColor: string;
  stageId: number;
  stageTitle: string;
}) {
  const avatar = levelAvatars[stageId] ?? levelAvatars[1];

  return (
    <div
      className={`cartoon-girl-figure level-avatar ${isWalking ? "walking" : "idle"}`}
      style={{ filter: `drop-shadow(0 10px 22px ${themeColor}73)` }}
    >
      <img
        src={avatar.src}
        alt={avatar.alt || `Sona - Level ${stageId} ${stageTitle}`}
        className="roadmap-level-girl-img"
      />
    </div>
  );
}

function CartoonSaucerSpotlight({
  themeColor,
  isWalking,
}: {
  themeColor: string;
  isWalking: boolean;
}) {
  return (
    <div className={`cartoon-ufo-spotlight${isWalking ? " tracking" : ""}`} aria-hidden="true">
      <svg
        className="ufo-spotlight-svg"
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ufoBeamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.62" />
            <stop offset="55%" stopColor={themeColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={themeColor} stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="ufoDomeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eef2ff" />
            <stop offset="100%" stopColor="#a5b4fc" />
          </linearGradient>
          <linearGradient id="ufoRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#b78bff" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* Conical Satellite / UFO Spotlight Beam */}
        <polygon
          points="44,36 76,36 112,138 8,138"
          fill="url(#ufoBeamGrad)"
          className="ufo-beam-cone"
        />

        {/* Subtle Horizontal Beam Scanlines */}
        <line x1="40" y1="54" x2="80" y2="54" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="34" y1="74" x2="86" y2="74" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="26" y1="96" x2="94" y2="96" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1" />

        {/* Twinkling Stars & Sparkles around Saucer */}
        <circle cx="20" cy="18" r="1.6" fill="#c7d2fe" className="ufo-star s-1" />
        <circle cx="102" cy="24" r="1.4" fill="#fde047" className="ufo-star s-2" />
        <circle cx="14" cy="44" r="1.3" fill="#fde047" className="ufo-star s-3" />
        <circle cx="106" cy="48" r="1.5" fill="#c7d2fe" className="ufo-star s-4" />

        {/* UFO Saucer Body */}
        <g className="ufo-saucer-body">
          {/* Twin Antennas */}
          <line x1="50" y1="14" x2="43" y2="4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="43" cy="4" r="2.4" fill="#facc15" />
          <line x1="70" y1="14" x2="77" y2="4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="77" cy="4" r="2.4" fill="#facc15" />

          {/* Underside Glow Nodes */}
          <circle cx="52" cy="36" r="2" fill="#facc15" />
          <circle cx="60" cy="37" r="2.2" fill="#facc15" />
          <circle cx="68" cy="36" r="2" fill="#facc15" />

          {/* Lower Hull */}
          <ellipse cx="60" cy="31" rx="18" ry="6" fill="#4f46e5" />

          {/* Main Rim */}
          <ellipse cx="60" cy="25" rx="30" ry="8.5" fill="url(#ufoRimGrad)" stroke="#a5b4fc" strokeWidth="1.2" />

          {/* Golden Porthole Lights */}
          <ellipse cx="36" cy="25" rx="2.4" ry="1.3" fill="#facc15" className="ufo-porthole" />
          <ellipse cx="47" cy="28" rx="2.4" ry="1.3" fill="#fde047" className="ufo-porthole" />
          <ellipse cx="60" cy="29" rx="2.6" ry="1.3" fill="#facc15" className="ufo-porthole" />
          <ellipse cx="73" cy="28" rx="2.4" ry="1.3" fill="#fde047" className="ufo-porthole" />
          <ellipse cx="84" cy="25" rx="2.4" ry="1.3" fill="#facc15" className="ufo-porthole" />

          {/* Glass Cockpit Dome */}
          <path d="M 45 23 C 45 10 75 10 75 23 Z" fill="url(#ufoDomeGrad)" stroke="#c7d2fe" strokeWidth="1" />
          {/* Dome Specular Highlight */}
          <ellipse cx="54" cy="16" rx="4" ry="2" transform="rotate(-20 54 16)" fill="#ffffff" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}

const girlPositions = [10, 30, 50, 70, 90];

export default function Roadmap() {
  const [activeIdx, setActiveIdx] = useState(4); // Default to current Boss level (Level 5)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const walkTimeoutRef = useRef<number | null>(null);

  const currentStage = stages[activeIdx];

  const triggerMove = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    setIsWalking(true);
    setActiveIdx(targetIdx);

    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = window.setTimeout(() => {
      setIsWalking(false);
    }, 1100);
  };

  // Auto-play / Quest runner loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setActiveIdx((current) => {
          const next = (current + 1) % stages.length;
          setIsWalking(true);
          if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
          walkTimeoutRef.current = window.setTimeout(() => {
            setIsWalking(false);
          }, 1100);
          return next;
        });
      }, 4500);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    };
  }, [isPlaying]);

  const handleSelectStage = (idx: number) => {
    setIsPlaying(false);
    triggerMove(idx);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    const prev = activeIdx > 0 ? activeIdx - 1 : stages.length - 1;
    triggerMove(prev);
  };

  const handleNext = () => {
    setIsPlaying(false);
    const next = (activeIdx + 1) % stages.length;
    triggerMove(next);
  };

  return (
    <section className="roadmap-section" id="roadmap">
      <div className="roadmap-header">
        <div className="roadmap-badge-pill">
          <span className="pulse-star">⭐</span>
          <span>Interactive Career Journey</span>
        </div>
        <h2 className="section-title roadmap-title">
          The Developer <span className="gradient-text">Adventure</span>
        </h2>
        <p className="section-subtitle roadmap-subtitle">
          From crafting frontend pixels to orchestrating open-source models & autonomous AI film studios.
          Click any level checkpoint or hit <strong>Auto-Play</strong> to embark on the quest!
        </p>
      </div>

      {/* Quest Control Center */}
      <div className="roadmap-hud">
        <div className="hud-status">
          <span className="hud-dot" style={{ background: currentStage.themeColor }} />
          <span className="hud-level-text">
            <strong>{currentStage.level}</strong>: {currentStage.rank}
          </span>
          <span className="hud-period-badge">{currentStage.period}</span>
        </div>

        <div className="hud-controls">
          <button
            className={`hud-btn hud-play-btn ${isPlaying ? "playing" : ""}`}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? "Pause Quest" : "Auto-Play Quest"}
          >
            {isPlaying ? (
              <>
                <FiPause /> Pause Quest
              </>
            ) : (
              <>
                <FiPlay /> Auto-Play Quest
              </>
            )}
          </button>

          <div className="hud-steppers">
            <button className="hud-step-btn" onClick={handlePrev} title="Previous Level">
              <FiChevronLeft />
            </button>
            <button className="hud-step-btn" onClick={handleNext} title="Next Level">
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage Map with Cartoon Girl on the Road */}
      <div className="roadmap-canvas">
        {/* Winding Cartoon Road & Checkpoint Islands */}
        <div className="roadmap-path-container">
          {/* Animated SVG Path for the Road */}
          <svg className="roadmap-path-svg" viewBox="0 0 1000 120" fill="none" preserveAspectRatio="none">
            <path
              d="M 50 60 Q 250 15, 500 60 T 950 60"
              className="road-track-bg"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 50 60 Q 250 15, 500 60 T 950 60"
              className="road-track-active"
              stroke={`url(#roadGrad-${activeIdx})`}
              strokeWidth="6"
              strokeDasharray="10 12"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id={`roadGrad-${activeIdx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b35e8" />
                <stop offset="50%" stopColor="#b78bff" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>

          {/* CARTOON GIRL DEVELOPER WALKING ALONG THE ROAD */}
          <div
            className="cartoon-girl-walker"
            style={{
              left: `${girlPositions[activeIdx]}%`,
            }}
          >
            {/* Animated Speech Bubble Travelling Above the Girl's Head */}
            <div
              key={activeIdx}
              className={`girl-speech-bubble bubble-pos-${activeIdx}`}
              style={{ borderColor: currentStage.themeColor }}
            >
              <div className="bubble-speaker">
                <span className="speaker-name">👩‍💻 Sona • {currentStage.level}</span>
                <span
                  className="speaker-tag"
                  style={{ background: `${currentStage.themeColor}25`, color: currentStage.themeColor }}
                >
                  {currentStage.rank}
                </span>
              </div>
              <p className="bubble-text">{currentStage.quote}</p>
              <div className="bubble-tail" style={{ borderTopColor: currentStage.themeColor }} />
            </div>

            <CartoonSaucerSpotlight
              themeColor={currentStage.themeColor}
              isWalking={isWalking}
            />

            <CartoonGirl
              isWalking={isWalking}
              themeColor={currentStage.themeColor}
              stageId={currentStage.id}
              stageTitle={currentStage.title}
            />
          </div>

          {/* Interactive Checkpoints along the road */}
          <div className="roadmap-checkpoints">
            {stages.map((stage, idx) => {
              const isSelected = activeIdx === idx;
              const isPast = activeIdx > idx;

              return (
                <button
                  key={stage.id}
                  className={`checkpoint-node ${isSelected ? "selected" : ""} ${isPast ? "passed" : ""}`}
                  onClick={() => handleSelectStage(idx)}
                  style={
                    {
                      "--node-color": stage.themeColor,
                    } as React.CSSProperties
                  }
                  aria-label={`${stage.level}: ${stage.title}`}
                >
                  <div className="checkpoint-island">
                    <span className="checkpoint-emoji">{stage.badgeEmoji}</span>
                    {isSelected && <span className="checkpoint-pin-glow" />}
                  </div>

                  <div className="checkpoint-label">
                    <span className="checkpoint-level-tag">{stage.level}</span>
                    <span className="checkpoint-title-text">{stage.title}</span>
                  </div>

                  {idx === stages.length - 1 && (
                    <span className="checkpoint-boss-tag">BOSS</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Quest Log Card */}
        <div className="stage-quest-card" style={{ borderColor: `${currentStage.themeColor}55` }}>
          <div className="quest-card-header">
            <div className="quest-meta">
              <span className="quest-badge-emoji">{currentStage.badgeEmoji}</span>
              <div>
                <div className="quest-rank-row">
                  <span className="quest-rank-tag" style={{ color: currentStage.themeColor }}>
                    {currentStage.rank}
                  </span>
                  <span className="quest-period">• {currentStage.period}</span>
                </div>
                <h3 className="quest-title">{currentStage.title}</h3>
                <p className="quest-subtitle">{currentStage.subtitle}</p>
              </div>
            </div>

            <div className="quest-loot-box">
              <div className="loot-icon">
                <FiAward />
              </div>
              <div>
                <span className="loot-label">Loot Unlocked</span>
                <span className="loot-name">{currentStage.questLoot}</span>
              </div>
            </div>
          </div>

          <p className="quest-description">{currentStage.description}</p>

          {/* Achievement Box */}
          <div className="quest-highlight-box">
            <div className="highlight-icon">
              <FiZap />
            </div>
            <div className="highlight-text">
              <strong>Key Milestone: </strong>
              <span>{currentStage.highlight}</span>
            </div>
          </div>

          {/* Skills / Tech Loot */}
          <div className="quest-skills-shelf">
            <span className="skills-shelf-title">
              <FiCode /> Technologies Mastered in this Level:
            </span>
            <div className="quest-skill-pills">
              {currentStage.skills.map((skill) => (
                <span
                  key={skill}
                  className="quest-skill-pill"
                  style={{
                    borderColor: `${currentStage.themeColor}40`,
                    background: `${currentStage.themeColor}15`,
                    color: currentStage.themeColor,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Jump Action */}
          {currentStage.targetAnchor && (
            <div className="quest-footer">
              <a href={currentStage.targetAnchor} className="quest-explore-btn">
                <span>Inspect in {currentStage.targetAnchor === "#architecture" ? "Architecture" : "Projects"}</span>
                <FiArrowUpRight />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
