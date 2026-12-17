import { useState, useEffect, useRef } from "react";
import {
  FiPlay,
  FiPause,
  FiChevronLeft,
  FiChevronRight,
  FiAward,
  FiZap,
  FiCode,
  FiArrowUpRight,
} from "react-icons/fi";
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
  badgeEmoji: string;
  skills: string[];
  description: string;
  questLoot: string;
  highlight: string;
  targetAnchor?: string;
  campLabel: string;
  xPct: number;
  yPct: number;
}

const stages: Stage[] = [
  {
    id: 1,
    level: "Level 1",
    rank: "Novice Builder",
    title: "The Frontend Haven",
    subtitle: "Pixel Craft & Interactive Canvas",
    period: "Early 2024",
    campLabel: "Base Camp",
    xPct: 10,
    yPct: 79,
    quote: "“Hello World! Turning blank screens into responsive UI and visual drag-and-drop builders!”",
    badgeEmoji: "🎨",
    skills: ["React.js", "Tailwind CSS", "GrapesJS", "HTML5 & Modern CSS", "DOM Serialization"],
    description:
      "Started my journey crafting modern web apps. Engineered drag-and-drop builder components with GrapesJS, responsive landing pages, and interactive client-side state at Lithi & Zevotria.",
    questLoot: "Visual Canvas Mastery 🖌️",
    highlight: "Built modular website & email builders with real-time DOM serialization.",
    targetAnchor: "#projects",
  },
  {
    id: 2,
    level: "Level 2",
    rank: "Backend Alchemist",
    title: "The Server Stronghold",
    subtitle: "APIs, Security & Data Engines",
    period: "Mid 2024",
    campLabel: "Foothills",
    xPct: 29,
    yPct: 64,
    quote: "“Entering the server room! Non-blocking I/O, secure JWT gates, and database schema design!”",
    badgeEmoji: "⚡",
    skills: ["Node.js", "Express.js", "MongoDB", "JWT Auth & RBAC", "RESTful Architecture"],
    description:
      "Ventured into the core backend realm. Developed scalable REST APIs, role-based access control, cryptographic verification, and optimized MongoDB document indexing.",
    questLoot: "API Architect Seal 🛡️",
    highlight: "Engineered secure backend APIs with strict JWT auth and compound database indexing.",
    targetAnchor: "#architecture",
  },
  {
    id: 3,
    level: "Level 3",
    rank: "Queue Sorcerer",
    title: "Event-Driven Outpost",
    subtitle: "Message Brokers & High Throughput",
    period: "Early 2025",
    campLabel: "Mid Ridge",
    xPct: 49,
    yPct: 49,
    quote: "“Queues are running! Buffering bursts of webhooks without dropping a single packet!”",
    badgeEmoji: "📨",
    skills: ["RabbitMQ", "Redis Caching", "Meta WhatsApp API", "Rate Limiting", "Webhook Security"],
    description:
      "Tamed massive traffic spikes. Built decoupled asynchronous job systems with RabbitMQ, Redis session caching for sub-millisecond lookups, and token-bucket rate limiters.",
    questLoot: "Burst Shield ⚡",
    highlight: "Engineered sub-50ms webhook acknowledgment pipelines with RabbitMQ buffering.",
    targetAnchor: "#architecture",
  },
  {
    id: 4,
    level: "Level 4",
    rank: "Neural Craftsman",
    title: "Open-Source GenAI Forge",
    subtitle: "ComfyUI HDR, Qwen & Z-Depth FastAPI",
    period: "2025",
    campLabel: "High Peak",
    xPct: 69,
    yPct: 33,
    quote: "“Local Qwen & FastAPI booted! Running ComfyUI HDR workflows, 24+ AI models & Z-Depth video!”",
    badgeEmoji: "🧪",
    skills: [
      "ComfyUI",
      "Python FastAPI",
      "WebGPU & WebCodecs",
      "FFmpeg",
      "Qwen Open Source",
      "14 Video & 10 Image Models",
    ],
    description:
      "Stepped into open-source AI and custom media engines. Built ComfyUI node workflows for HDR upscaling, integrated Qwen with 14 AI video & 10 image models, and engineered the dual-engine Z-Depth Map Video Generator (Python FastAPI + PyTorch & in-browser WebGPU) with FFmpeg pipelines.",
    questLoot: "HDR Neural Lens 🔮",
    highlight:
      "Automated HDR latent upscaling, multi-model media pipelines, and FastAPI/WebGPU Z-Depth video rendering.",
    targetAnchor: "#projects",
  },
  {
    id: 5,
    level: "Level 5",
    rank: "Agentic Master (Boss Level)",
    title: "The Autonomous Studio",
    subtitle: "Agentic AI (Claude Sonnet 5.5 + MCP) & Kelly Gang",
    period: "Present",
    campLabel: "Summit",
    xPct: 88,
    yPct: 18,
    quote: "“Final Boss unlocked! Building an Agentic AI with Claude Sonnet 5.5 & custom MCP tools to direct full movies!”",
    badgeEmoji: "👑",
    skills: [
      "Agentic AI",
      "Claude Sonnet 5.5",
      "Model Context Protocol (MCP)",
      "FastAPI & Node.js",
      "Z-Depth Map Video",
      "Kelly Gang Studio",
    ],
    description:
      "The pinnacle quest! Engineered an Agentic AI orchestration system for Kelly Gang powered by Claude Sonnet 5.5 and custom Model Context Protocol (MCP) tool servers — executing multi-step workflows, coordinating backend Node.js & Python FastAPI services, and automating end-to-end movie production.",
    questLoot: "Agentic Crown of Kelly Gang 👑",
    highlight:
      "Autonomous Agentic AI platform orchestrating Claude Sonnet 5.5 MCP tools, backend services, and media pipelines.",
    targetAnchor: "#projects",
  },
];

// Trail segments connecting each checkpoint on the 1000x360 mountain viewBox
const trailSegments = [
  "M 100 285 Q 195 252, 290 230",
  "M 290 230 Q 390 198, 490 175",
  "M 490 175 Q 590 142, 690 118",
  "M 690 118 Q 785 86, 880 66",
];

export default function Roadmap() {
  const [activeIdx, setActiveIdx] = useState(4); // Default to Level 5 Summit
  const [isPlaying, setIsPlaying] = useState(false);
  const [isClimbing, setIsClimbing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const climbTimeoutRef = useRef<number | null>(null);

  const currentStage = stages[activeIdx];
  const currentAvatar = levelAvatars[currentStage.id] ?? levelAvatars[1];
  const progressPct = ((activeIdx + 1) / stages.length) * 100;

  const triggerClimb = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    setIsClimbing(true);
    setActiveIdx(targetIdx);

    if (climbTimeoutRef.current) clearTimeout(climbTimeoutRef.current);
    climbTimeoutRef.current = window.setTimeout(() => {
      setIsClimbing(false);
    }, 950);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setActiveIdx((current) => {
          const next = (current + 1) % stages.length;
          setIsClimbing(true);
          if (climbTimeoutRef.current) clearTimeout(climbTimeoutRef.current);
          climbTimeoutRef.current = window.setTimeout(() => {
            setIsClimbing(false);
          }, 950);
          return next;
        });
      }, 4500);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (climbTimeoutRef.current) clearTimeout(climbTimeoutRef.current);
    };
  }, [isPlaying]);

  const handleSelectStage = (idx: number) => {
    setIsPlaying(false);
    triggerClimb(idx);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    const prev = activeIdx > 0 ? activeIdx - 1 : stages.length - 1;
    triggerClimb(prev);
  };

  const handleNext = () => {
    setIsPlaying(false);
    const next = (activeIdx + 1) % stages.length;
    triggerClimb(next);
  };

  return (
    <section className="roadmap-section" id="roadmap">
      <div className="roadmap-header">
        <div className="roadmap-badge-pill">
          <span className="pulse-star">✦</span>
          <span>Interactive Career Ascent</span>
        </div>
        <h2 className="section-title roadmap-title">
          The Developer <span className="gradient-text">Adventure</span>
        </h2>
        <p className="section-subtitle roadmap-subtitle">
          Climbing from frontend base camp to orchestrating open-source models &amp; autonomous AI film studios.
          Click any mountain camp or hit <strong>Auto-Play</strong> to watch the climb!
        </p>
      </div>

      {/* HUD Controls & Altitude Progress */}
      <div className="roadmap-hud">
        <div className="hud-left">
          <div className="hud-status">
            <span className="hud-dot" />
            <span className="hud-level-text">
              <strong>{currentStage.level}</strong>
              <span className="hud-sep">·</span>
              {currentStage.rank}
            </span>
            <span className="hud-period-badge">{currentStage.campLabel} • {currentStage.period}</span>
          </div>
          <div className="hud-progress-track" aria-hidden="true">
            <div className="hud-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="hud-controls">
          <button
            className={`hud-btn hud-play-btn ${isPlaying ? "playing" : ""}`}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? "Pause Climb" : "Auto-Play Climb"}
          >
            {isPlaying ? (
              <>
                <FiPause /> Pause Climb
              </>
            ) : (
              <>
                <FiPlay /> Auto-Play Climb
              </>
            )}
          </button>

          <div className="hud-steppers">
            <button className="hud-step-btn" onClick={handlePrev} title="Previous Camp" aria-label="Previous Camp">
              <FiChevronLeft />
            </button>
            <button className="hud-step-btn" onClick={handleNext} title="Next Camp" aria-label="Next Camp">
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================
          INTERACTIVE MOUNTAIN CLIMB SCENE
          ============================================================ */}
      <div className="mountain-stage">
        {/* Drifting Fluffy Clouds */}
        <div className="mountain-clouds" aria-hidden="true">
          <svg className="cloud-svg c1" viewBox="0 0 120 50" fill="none">
            <path d="M22 40 H98 C108 40 114 33 114 25 C114 17 107 11 99 12 C96 4 86 0 76 3 C69 -2 55 0 49 8 C40 5 29 10 27 19 C17 19 10 25 10 32 C10 37 15 40 22 40 Z" fill="#ffffff" fillOpacity="0.92" />
          </svg>
          <svg className="cloud-svg c2" viewBox="0 0 120 50" fill="none">
            <path d="M22 40 H98 C108 40 114 33 114 25 C114 17 107 11 99 12 C96 4 86 0 76 3 C69 -2 55 0 49 8 C40 5 29 10 27 19 C17 19 10 25 10 32 C10 37 15 40 22 40 Z" fill="#ffffff" fillOpacity="0.85" />
          </svg>
          <svg className="cloud-svg c3" viewBox="0 0 120 50" fill="none">
            <path d="M22 40 H98 C108 40 114 33 114 25 C114 17 107 11 99 12 C96 4 86 0 76 3 C69 -2 55 0 49 8 C40 5 29 10 27 19 C17 19 10 25 10 32 C10 37 15 40 22 40 Z" fill="#ffffff" fillOpacity="0.88" />
          </svg>
        </div>

        {/* Warm Sun Glow */}
        <div className="mountain-sun" aria-hidden="true" />

        {/* Layered Mountain Range, Grass & Ascent Path SVG */}
        <svg
          className="mountain-svg"
          viewBox="0 0 1000 360"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mtnBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="mtnFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c6a58" />
              <stop offset="55%" stopColor="#635344" />
              <stop offset="100%" stopColor="#463a2f" />
            </linearGradient>
            <linearGradient id="mtnGrassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="45%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <linearGradient id="mtnRidgeGlow" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#fde047" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="trailActiveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
          </defs>

          {/* Far Background Mountains */}
          <polygon
            points="0,360 0,250 155,148 310,235 450,115 610,205 745,84 890,150 1000,95 1000,360"
            fill="url(#mtnBackGrad)"
          />
          {/* Snow Caps on Distant Peaks */}
          <polygon points="155,148 122,174 144,170 158,180 172,169 189,174" fill="#f8fafc" opacity="0.9" />
          <polygon points="450,115 415,146 438,140 452,152 468,139 486,146" fill="#f8fafc" opacity="0.9" />
          <polygon points="745,84 708,118 730,112 746,124 764,111 782,119" fill="#f8fafc" opacity="0.92" />

          {/* Main Foreground Earthy Mountain Slope (matches checkpoint coords) */}
          <polygon
            points="0,360 0,320 100,285 200,260 290,230 390,202 490,175 595,146 690,118 785,90 880,66 945,105 1000,145 1000,360"
            fill="url(#mtnFrontGrad)"
          />

          {/* Shaded Right Mountain Face */}
          <polygon
            points="880,66 945,105 1000,145 1000,360 760,360 820,210"
            fill="rgba(30, 24, 18, 0.28)"
          />

          {/* Summit Snow Cap */}
          <polygon
            points="880,66 828,80 848,90 866,82 885,94 906,84 926,93 945,105"
            fill="#f8fafc"
            opacity="0.95"
          />

          {/* Lush Green Grass Layer along Lower Slopes & Base */}
          <path
            d="M 0 320 Q 100 284, 210 264 Q 330 245, 450 262 Q 610 286, 760 250 Q 890 220, 1000 255 L 1000 360 L 0 360 Z"
            fill="url(#mtnGrassGrad)"
          />

          {/* Rolling Grass Hills Accent */}
          <path
            d="M 0 336 Q 160 302, 340 322 Q 520 342, 700 305 Q 860 278, 1000 310 L 1000 360 L 0 360 Z"
            fill="#16a34a"
            opacity="0.65"
          />

          {/* Mountain Ridge Outline */}
          <polyline
            points="0,320 100,285 200,260 290,230 390,202 490,175 595,146 690,118 785,90 880,66 945,105 1000,145"
            fill="none"
            stroke="url(#mtnRidgeGlow)"
            strokeWidth="2.5"
          />

          {/* Base Dashed Trail (Unclimbed) */}
          {trailSegments.map((d, i) => (
            <path
              key={`base-${i}`}
              d={d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="4"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
          ))}

          {/* Lit Trail (Climbed so far) */}
          {trailSegments.map((d, i) =>
            i < activeIdx ? (
              <path
                key={`lit-${i}`}
                d={d}
                fill="none"
                stroke="url(#trailActiveGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                className="mountain-trail-lit"
              />
            ) : null
          )}
        </svg>

        {/* Animated Waving Summit Flag planted below Level 5 */}
        <div className="summit-flag-marker" aria-hidden="true">
          <svg
            className="summit-flag-svg"
            viewBox="0 0 44 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Pole */}
            <line x1="10" y1="6" x2="10" y2="48" stroke="#f8fafc" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="10" cy="5" r="3" fill="#facc15" />
            {/* Base shadow */}
            <ellipse cx="10" cy="48" rx="6" ry="2.2" fill="#14532d" opacity="0.55" />
            {/* Waving Pennant */}
            <path
              className="flag-cloth-wave"
              d="M11 8 C18 4, 26 13, 38 9 L34 17 L39 24 C27 28, 19 20, 11 24 Z"
              fill="url(#summitFlagGrad)"
              stroke="#fef08a"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="summitFlagGrad" x1="11" y1="8" x2="39" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="60%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Sona Climbing Along the Mountain Slope */}
        <div
          className={`mountain-climber ${isClimbing ? "climbing" : "idle"}`}
          style={{
            left: `${currentStage.xPct}%`,
            top: `${currentStage.yPct}%`,
          }}
        >
          <div className="climber-aura" aria-hidden="true" />
          <img
            src={currentAvatar.src}
            alt={currentAvatar.alt}
            className="climber-avatar-img"
          />
        </div>

        {/* 5 Mountain Camp Checkpoints */}
        {stages.map((stage, idx) => {
          const isSelected = activeIdx === idx;
          const isPassed = activeIdx > idx;
          const isBoss = idx === stages.length - 1;

          return (
            <button
              key={stage.id}
              className={`mountain-checkpoint ${isSelected ? "selected" : ""} ${isPassed ? "passed" : ""}`}
              style={{
                left: `${stage.xPct}%`,
                top: `${stage.yPct}%`,
              }}
              onClick={() => handleSelectStage(idx)}
              aria-label={`${stage.level}: ${stage.title}`}
            >
              <span className="camp-dot">
                <span className="camp-emoji">{stage.badgeEmoji}</span>
                {isSelected && <span className="camp-pulse-ring" />}
              </span>
              <span className="camp-caption">
                <span className="camp-level">
                  {stage.level} {isBoss && <span className="camp-boss-pill">SUMMIT</span>}
                </span>
                <span className="camp-title">{stage.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* ============================================================
          ACTIVE CAMP SPOTLIGHT CARD
          ============================================================ */}
      <div key={currentStage.id} className="stage-quest-card">
        <div className="quest-card-header">
          <div className="quest-meta">
            <span className="quest-badge-emoji">{currentStage.badgeEmoji}</span>
            <div>
              <div className="quest-rank-row">
                <span className="quest-rank-tag">{currentStage.rank}</span>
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

        <blockquote className="climber-quote-banner">
          <span className="quote-who">👩‍💻 Sona • {currentStage.level} ({currentStage.campLabel})</span>
          <p>{currentStage.quote}</p>
        </blockquote>

        <p className="quest-description">{currentStage.description}</p>

        <div className="quest-highlight-box">
          <div className="highlight-icon">
            <FiZap />
          </div>
          <div className="highlight-text">
            <strong>Key Milestone: </strong>
            <span>{currentStage.highlight}</span>
          </div>
        </div>

        <div className="quest-skills-shelf">
          <span className="skills-shelf-title">
            <FiCode /> Technologies Mastered at this Altitude
          </span>
          <div className="quest-skill-pills">
            {currentStage.skills.map((skill) => (
              <span key={skill} className="quest-skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {currentStage.targetAnchor && (
          <div className="quest-footer">
            <a href={currentStage.targetAnchor} className="quest-explore-btn">
              <span>
                Inspect in {currentStage.targetAnchor === "#architecture" ? "Architecture" : "Projects"}
              </span>
              <FiArrowUpRight />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
