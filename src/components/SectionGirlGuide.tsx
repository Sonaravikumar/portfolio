import { useState, useEffect } from "react";
import "./SectionGirlGuide.css";

type GuidePose =
  | "waving"
  | "talking"
  | "presenting"
  | "walking"
  | "train"
  | "sitting"
  | "planning"
  | "celebrating"
  | "phone";

interface SectionTip {
  id: string;
  label: string;
  badge: string;
  message: string;
  accent: string;
  pose: GuidePose;
}

const sectionTips: SectionTip[] = [
  {
    id: "hero",
    label: "Welcome",
    badge: "👋 Intro",
    message: "Hi! I'm Sona's guide. Scroll down to explore my backend systems, AI pipelines & projects!",
    accent: "#38bdf8",
    pose: "waving",
  },
  {
    id: "about",
    label: "About Me",
    badge: "👩‍💻 Story",
    message: "I build scalable Node.js & Python FastAPI backends, 24+ AI video/image pipelines & media engines!",
    accent: "#818cf8",
    pose: "talking",
  },
  {
    id: "roadmap",
    label: "Adventure Map",
    badge: "🗺️ Quest",
    message: "Click any level checkpoint or hit Auto-Play to follow my journey from Frontend to Agentic AI!",
    accent: "#f59e0b",
    pose: "walking",
  },
  {
    id: "skills",
    label: "Tech Stack",
    badge: "⚙️ Skills",
    message: "Explore my stack: Claude MCP, 14 AI video & 10 image models, ComfyUI, FFmpeg, MongoDB & S3!",
    accent: "#10b981",
    pose: "sitting",
  },
  {
    id: "experience",
    label: "Experience",
    badge: "🚂 Career",
    message: "All aboard! Check out my backend engineering impact at Zevotria and Lithi Info Tech.",
    accent: "#38bdf8",
    pose: "train",
  },
  {
    id: "projects",
    label: "Projects",
    badge: "🎬 Builds",
    message: "Here are my featured builds — including Kelly Gang and my dual-engine Z-Depth Video Generator!",
    accent: "#c084fc",
    pose: "presenting",
  },
  {
    id: "architecture",
    label: "Architectures",
    badge: "🏗️ Systems",
    message: "Switch tabs to inspect live request pipelines, RabbitMQ queues, WebGPU & FastAPI architectures!",
    accent: "#38bdf8",
    pose: "planning",
  },
  {
    id: "certifications",
    label: "Certifications",
    badge: "🏆 Verified",
    message: "Click any certificate card to preview or download my verified Node.js, Express & AI credentials!",
    accent: "#facc15",
    pose: "celebrating",
  },
  {
    id: "contact",
    label: "Let's Connect",
    badge: "📞 Contact",
    message: "Have an exciting backend or AI project in mind? Call or drop a message right here!",
    accent: "#ec4899",
    pose: "phone",
  },
];

export default function SectionGirlGuide() {
  const [activeSectionId, setActiveSectionId] = useState("hero");
  const [isOpen, setIsOpen] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const detectSection = () => {
      const y = window.scrollY;
      if (y < 260) {
        setActiveSectionId((prev) => {
          if (prev !== "hero") {
            setIsAnimating(true);
            setTimeout(() => setIsAnimating(false), 600);
          }
          return "hero";
        });
        return;
      }

      const triggerY = window.innerHeight * 0.42;
      for (let i = sectionTips.length - 1; i >= 1; i--) {
        const el = document.getElementById(sectionTips[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            const nextId = sectionTips[i].id;
            setActiveSectionId((prev) => {
              if (prev !== nextId) {
                setIsAnimating(true);
                setTimeout(() => setIsAnimating(false), 600);
              }
              return nextId;
            });
            return;
          }
        }
      }
    };

    detectSection();
    window.addEventListener("scroll", detectSection, { passive: true });
    return () => window.removeEventListener("scroll", detectSection);
  }, []);

  if (activeSectionId === "hero") return null;

  const currentTip =
    sectionTips.find((tip) => tip.id === activeSectionId) || sectionTips[0];
  const { pose, accent } = currentTip;

  return (
    <aside
      className={`section-girl-guide${isOpen ? " open" : " minimized"}`}
      aria-label="Interactive section guide"
    >
      {/* Speech Bubble Explaining Current Section (Over the Girl) */}
      {isOpen && (
        <div
          key={currentTip.id}
          className="guide-speech-card"
          style={{ borderColor: accent }}
        >
          <div className="guide-card-top">
            <span
              className="guide-section-badge"
              style={{
                background: `${accent}22`,
                color: accent,
              }}
            >
              {currentTip.badge}
            </span>
            <span className="guide-section-name">{currentTip.label}</span>
            <button
              className="guide-minimize-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize guide message"
              title="Minimize"
            >
              ✕
            </button>
          </div>
          <p className="guide-card-text">{currentTip.message}</p>
          <div
            className="guide-speech-tail"
            style={{ borderTopColor: accent }}
            aria-hidden="true"
          />
        </div>
      )}

      {/* 3D-Styled Big-Eyed Cartoon Girl Avatar with Pose per Section */}
      <button
        type="button"
        className={`guide-avatar-btn pose-${pose}${isAnimating ? " excited" : ""}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Hide section guide" : "Show section guide"}
        title={isOpen ? "Click to hide guide" : "Click to see section guide"}
      >
        {!isOpen && (
          <span
            className="guide-ping-badge"
            style={{ background: accent }}
          >
            💬
          </span>
        )}

        <svg
          className="guide-3d-girl-svg"
          viewBox="0 0 115 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="g3dSkin" cx="42%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#ffe4cc" />
              <stop offset="65%" stopColor="#f8c291" />
              <stop offset="100%" stopColor="#e59866" />
            </radialGradient>
            <radialGradient id="g3dHair" cx="40%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#4a3b5c" />
              <stop offset="55%" stopColor="#23192d" />
              <stop offset="100%" stopColor="#120d18" />
            </radialGradient>
            <linearGradient id="g3dHoodie" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
            <radialGradient id="g3dAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Ground Shadow & Aura */}
          <ellipse cx="55" cy="122" rx="24" ry="5" fill="rgba(0,0,0,0.45)" />
          <circle cx="55" cy="68" r="46" fill="url(#g3dAura)" />

          {/* Holographic Blueprint / Architecture Planning Board Behind Girl */}
          {pose === "planning" && (
            <g className="guide-blueprint-board">
              <rect
                x="12"
                y="12"
                width="118"
                height="78"
                rx="8"
                fill="rgba(8, 47, 73, 0.9)"
                stroke="#38bdf8"
                strokeWidth="1.8"
                strokeDasharray="4 2"
              />
              {/* Blueprint Grid Lines */}
              <line x1="16" y1="32" x2="126" y2="32" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="16" y1="52" x2="126" y2="52" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="16" y1="72" x2="126" y2="72" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1" />

              {/* Connected System Nodes on Blueprint */}
              <rect x="20" y="24" width="22" height="14" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
              <rect x="92" y="22" width="24" height="14" rx="3" fill="#0f172a" stroke="#818cf8" strokeWidth="1.2" />
              <rect x="92" y="54" width="24" height="14" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />

              {/* Animated Blueprint Data Connections */}
              <path d="M 42 31 L 92 29" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 3" className="guide-blueprint-flow" />
              <path d="M 104 36 L 104 54" stroke="#34d399" strokeWidth="1.4" strokeDasharray="3 3" className="guide-blueprint-flow" />

              {/* Thinking / Planning Idea Spark */}
              <text x="108" y="18" fontSize="12" className="guide-idea-bulb">💡</text>
            </g>
          )}
          {pose === "presenting" && (
            <g className="guide-presentation-board">
              {/* Board Stand */}
              <line x1="82" y1="88" x2="72" y2="119" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="104" y1="88" x2="114" y2="119" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="93" y1="88" x2="93" y2="118" stroke="#334155" strokeWidth="2" strokeLinecap="round" />

              {/* Main Presentation Screen */}
              <rect
                x="14"
                y="10"
                width="116"
                height="80"
                rx="8"
                fill="#0b1120"
                stroke={accent}
                strokeWidth="2"
              />
              {/* Screen Top Bar */}
              <rect x="14" y="10" width="116" height="14" rx="8" fill="#1e1b4b" />
              <circle cx="23" cy="17" r="2" fill="#f43f5e" />
              <circle cx="30" cy="17" r="2" fill="#facc15" />
              <circle cx="37" cy="17" r="2" fill="#10b981" />
              <text x="86" y="19.5" fill="#e9d5ff" fontSize="6.5" fontWeight="bold" fontFamily="monospace">
                DEMO.PPTX
              </text>

              {/* Left Slide Mini-Card */}
              <rect x="20" y="30" width="32" height="22" rx="3" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" strokeWidth="1" />
              <line x1="24" y1="37" x2="46" y2="37" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="24" y1="43" x2="40" y2="43" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />

              {/* Right Slide Animated Bar Chart */}
              <rect x="82" y="29" width="41" height="52" rx="4" fill="rgba(192, 132, 252, 0.12)" stroke={accent} strokeWidth="1" />
              <rect x="88" y="60" width="6" height="15" rx="1.5" fill="#38bdf8" className="guide-slide-bar b-1" />
              <rect x="97" y="50" width="6" height="25" rx="1.5" fill={accent} className="guide-slide-bar b-2" />
              <rect x="106" y="40" width="6" height="35" rx="1.5" fill="#34d399" className="guide-slide-bar b-3" />
              <rect x="115" y="46" width="5" height="29" rx="1.5" fill="#facc15" className="guide-slide-bar b-4" />
              <text x="88" y="37" fill="#e9d5ff" fontSize="5.5" fontWeight="bold" fontFamily="monospace">
                BUILDS
              </text>
            </g>
          )}

          {/* Walking Dust Sparks */}
          {pose === "walking" && (
            <g className="guide-walk-dust">
              <circle cx="28" cy="118" r="3" fill={accent} className="guide-dust-1" />
              <circle cx="20" cy="120" r="2" fill="#fde047" className="guide-dust-2" />
            </g>
          )}

          {/* Back Ponytail */}
          <path
            d="M 32 40 C 14 26 6 48 10 64 C 18 64 26 54 32 46 Z"
            fill="url(#g3dHair)"
            className="guide-ponytail"
          />

          {/* LEGS BY POSE */}
          {pose === "train" ? null : pose === "sitting" ? (
            <g className="guide-sitting-setup">
              {/* Floating Tech Stool / Cushion */}
              <rect x="33" y="96" width="44" height="10" rx="5" fill="#1e293b" stroke={accent} strokeWidth="1.5" />
              <rect x="51" y="106" width="8" height="13" rx="3" fill="#334155" />
              <ellipse cx="55" cy="120" rx="14" ry="3" fill="#475569" />
              {/* Bent Sitting Legs */}
              <path d="M 44 95 L 44 103 L 64 103 L 68 115" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <ellipse cx="70" cy="117" rx="6.5" ry="3.8" fill="#f8fafc" stroke={accent} strokeWidth="1.5" />
            </g>
          ) : (
            <g className="guide-legs">
              <g className="guide-leg-l">
                <rect x="44" y="96" width="8" height="19" rx="4" fill="#1e293b" />
                <ellipse cx="47" cy="116" rx="7" ry="4" fill="#f8fafc" stroke={accent} strokeWidth="1.5" />
              </g>
              <g className="guide-leg-r">
                <rect x="57" y="96" width="8" height="19" rx="4" fill="#0f172a" />
                <ellipse cx="62" cy="116" rx="7" ry="4" fill="#f8fafc" stroke={accent} strokeWidth="1.5" />
              </g>
            </g>
          )}

          {/* Torso / 3D Hoodie */}
          <path
            d={
              pose === "sitting"
                ? "M 38 70 C 38 64 72 64 72 70 L 75 93 C 75 96 71 98 66 98 L 44 98 C 39 98 35 96 35 93 Z"
                : "M 38 72 C 38 66 72 66 72 72 L 75 97 C 75 100 71 102 66 102 L 44 102 C 39 102 35 100 35 97 Z"
            }
            fill="url(#g3dHoodie)"
          />
          <path d="M 44 70 Q 55 76 66 70" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />

          {/* ARMS & PROPS BY POSE */}
          {pose === "sitting" && (
            <g className="guide-laptop-pose">
              {/* Both hands typing on glowing mini laptop */}
              <path d="M 38 74 Q 34 84 44 88" stroke="url(#g3dSkin)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <path d="M 72 74 Q 76 84 66 88" stroke="url(#g3dSkin)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <rect x="43" y="81" width="24" height="15" rx="3" fill="#0f172a" stroke={accent} strokeWidth="1.5" />
              <line x1="47" y1="86" x2="62" y2="86" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="47" y1="90" x2="58" y2="90" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}

          {pose === "phone" && (
            <g className="guide-phone-pose">
              {/* Left arm relaxed */}
              <path d="M 38 75 Q 29 86 35 95" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" />
              {/* Right arm holding phone up to ear */}
              <path d="M 72 75 Q 89 72 86 52" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" />
              {/* Smartphone */}
              <rect x="81" y="42" width="10" height="17" rx="2.5" fill="#0f172a" stroke={accent} strokeWidth="1.5" transform="rotate(-10 86 50)" />
              <rect x="83" y="45" width="6" height="10" rx="1" fill={accent} opacity="0.45" transform="rotate(-10 86 50)" />
              {/* Call Signal Waves */}
              <path d="M 94 42 Q 99 47 94 52" stroke={accent} strokeWidth="1.8" strokeLinecap="round" fill="none" className="guide-call-wave w-1" />
              <path d="M 98 38 Q 105 47 98 56" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" fill="none" className="guide-call-wave w-2" />
            </g>
          )}

          {pose === "celebrating" && (
            <g className="guide-celebrate-pose">
              <path d="M 38 75 Q 24 62 24 48" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M 72 75 Q 88 60 90 46" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" />
              {/* Gold Trophy / Star */}
              <text x="84" y="45" fontSize="16" className="guide-trophy-star">🏆</text>
            </g>
          )}

          {pose === "planning" && (
            <g className="guide-planning-pose">
              {/* Left arm holding blueprint tablet */}
              <path d="M 38 75 Q 30 85 40 89" stroke="url(#g3dSkin)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <rect x="34" y="81" width="24" height="16" rx="3" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.4" />
              <line x1="38" y1="86" x2="52" y2="86" stroke="#7dd3fc" strokeWidth="1.3" />
              <line x1="38" y1="90" x2="48" y2="90" stroke="#7dd3fc" strokeWidth="1.3" />

              {/* Right arm sketching/creating with glowing stylus */}
              <g className="guide-sketching-arm">
                <path d="M 72 75 Q 84 68 82 54" stroke="url(#g3dSkin)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                <line x1="80" y1="56" x2="91" y2="43" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="92" cy="42" r="2" fill="#38bdf8" />
              </g>
            </g>
          )}

          {pose === "train" && (
            <g className="guide-train-carriage">
              {/* Puffing Chimney Steam */}
              <circle cx="94" cy="48" r="3.2" fill="#e2e8f0" className="guide-steam s-1" />
              <circle cx="88" cy="39" r="2.4" fill="#38bdf8" className="guide-steam s-2" />
              <circle cx="82" cy="32" r="1.8" fill="#ffffff" className="guide-steam s-3" />

              {/* Left Arm Waving out of Train Cabin */}
              <path d="M 38 75 Q 25 65 24 55" stroke="url(#g3dSkin)" strokeWidth="5.5" strokeLinecap="round" fill="none" className="guide-train-wave" />

              {/* Train Cabin & Locomotive Front */}
              <rect x="26" y="72" width="52" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              {/* Open Cabin Window Frame around Girl */}
              <rect x="34" y="64" width="38" height="20" rx="4" fill="rgba(56, 189, 248, 0.14)" stroke="#7dd3fc" strokeWidth="1.4" />
              {/* Boiler Front */}
              <rect x="76" y="80" width="28" height="26" rx="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.6" />
              {/* Chimney */}
              <rect x="88" y="64" width="9" height="16" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
              <rect x="86" y="61" width="13" height="4" rx="1.5" fill="#38bdf8" />
              {/* Headlight & Beam */}
              <polygon points="104,90 120,82 120,98" fill="rgba(250, 204, 21, 0.35)" className="guide-train-beam" />
              <circle cx="104" cy="90" r="3.5" fill="#facc15" />

              {/* Spinning Wheels */}
              <circle cx="38" cy="112" r="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" className="guide-train-wheel" />
              <circle cx="38" cy="112" r="2.2" fill="#f8fafc" />
              <circle cx="64" cy="112" r="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" className="guide-train-wheel" />
              <circle cx="64" cy="112" r="2.2" fill="#f8fafc" />
              <circle cx="92" cy="112" r="6.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" className="guide-train-wheel" />
              <circle cx="92" cy="112" r="2" fill="#f8fafc" />

              {/* Railroad Track Line */}
              <line x1="12" y1="120" x2="112" y2="120" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" />
              <line x1="12" y1="123" x2="112" y2="123" stroke="#64748b" strokeWidth="2" strokeDasharray="6 6" className="guide-track-ties" />
            </g>
          )}

          {(pose === "waving" || pose === "talking" || pose === "presenting" || pose === "walking") && (
            <g className="guide-default-arms">
              <path d="M 38 75 Q 29 86 35 95" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" className="guide-arm-l" />
              <g className="guide-explaining-hand">
                <path d="M 72 75 Q 88 64 92 54" stroke="url(#g3dSkin)" strokeWidth="6" strokeLinecap="round" fill="none" />
                <circle cx="93" cy="52" r="5.5" fill="url(#g3dSkin)" />
              </g>
            </g>
          )}

          {/* 3D Big Head */}
          <g className="guide-head">
            <circle cx="28" cy="46" r="6" fill="#f3b07c" />
            <circle cx="82" cy="46" r="6" fill="#f3b07c" />
            <ellipse cx="55" cy="43" rx="26" ry="25" fill="url(#g3dSkin)" />
            <ellipse cx="38" cy="51" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.4" />
            <ellipse cx="72" cy="51" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.4" />

            {/* Big Expressive 3D Cartoon Eyes */}
            <g className="guide-eyes">
              <ellipse cx="44" cy="42" rx="7.5" ry="9.5" fill="#ffffff" />
              <ellipse cx="45" cy="43" rx="5.2" ry="6.8" fill="#0f172a" />
              <circle cx="46.8" cy="39.5" r="2.2" fill="#ffffff" />
              <circle cx="43.5" cy="45.5" r="1" fill="#ffffff" opacity="0.8" />
              <path d="M 37 29 Q 44 26 50 29" stroke="#23192d" strokeWidth="2.2" strokeLinecap="round" fill="none" />

              <ellipse cx="66" cy="42" rx="7.5" ry="9.5" fill="#ffffff" />
              <ellipse cx="65" cy="43" rx="5.2" ry="6.8" fill="#0f172a" />
              <circle cx="66.8" cy="39.5" r="2.2" fill="#ffffff" />
              <circle cx="63.5" cy="45.5" r="1" fill="#ffffff" opacity="0.8" />
              <path d="M 60 29 Q 66 26 73 29" stroke="#23192d" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            </g>

            {/* Nose & Pose-Aware Mouth (Talking / Phone animates mouth!) */}
            <ellipse cx="55" cy="49" rx="2.3" ry="1.6" fill="#e59866" />
            {pose === "talking" || pose === "presenting" || pose === "phone" ? (
              <ellipse cx="55" cy="56.5" rx="4.2" ry="3" fill="#be123c" className="guide-talking-mouth" />
            ) : (
              <path d="M 50 56 Q 55 60 60 56" stroke="#be123c" strokeWidth="2" strokeLinecap="round" fill="none" />
            )}

            {/* Styled 3D Hair Crown & Bangs */}
            <path
              d="M 27 42 C 25 18 46 8 60 10 C 76 12 85 24 83 42 C 80 31 72 25 61 25 C 52 25 47 30 40 27 C 33 30 30 35 27 42 Z"
              fill="url(#g3dHair)"
            />
            <path d="M 40 16 Q 55 12 68 18" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" opacity="0.45" fill="none" />
          </g>
        </svg>
      </button>
    </aside>
  );
}
