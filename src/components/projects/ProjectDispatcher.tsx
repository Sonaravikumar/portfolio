import React, { useState } from "react";
import projectsPresentationImg from "../../assets/Developer Projects Presentation.png";

interface ProjectDispatcherProps {
  activeFilter: string;
  onFilterChange: (category: string) => void;
  categories: string[];
}

const filterVoiceLines: Record<string, { quote: string; mood: string; icon: string }> = {
  "All Projects": {
    quote: "All 7 production systems online! Pick any blueprint below to inspect full architectures!",
    mood: "✨ Ready for Inspection",
    icon: "🚀"
  },
  "AI & Automation": {
    quote: "Neural pipelines booted! Open-source Qwen models, ComfyUI HDR nodes, and Claude MCP active!",
    mood: "🧠 GenAI Workflows Active",
    icon: "⚡"
  }
};

export const ProjectDispatcher: React.FC<ProjectDispatcherProps> = ({
  activeFilter,
  onFilterChange,
  categories
}) => {
  const [isCelebration, setIsCelebration] = useState(false);

  const currentDialogue = filterVoiceLines[activeFilter] || filterVoiceLines["All"] || filterVoiceLines["All Projects"];

  const handleTurboClick = () => {
    setIsCelebration(true);
    setTimeout(() => setIsCelebration(false), 2400);
  };

  return (
    <div className={`project-dispatcher-deck ${isCelebration ? "dispatcher-celebrating" : ""}`}>
      {/* Top Status Header */}
      <div className="dispatcher-top-bar">
        <div className="dispatcher-live-status">
          <span className="live-radar-dot"></span>
          <span className="live-status-text">PROJECT COMMAND LAB // SECTOR: {activeFilter.toUpperCase()}</span>
        </div>
        <button
          type="button"
          className="dispatcher-turbo-btn"
          onClick={handleTurboClick}
          title="Trigger Dev Cheer"
        >
          <span>🎉</span> Dev Cheer!
        </button>
      </div>

      <div className="dispatcher-stage">
        {/* Left: Developer Projects Presentation Illustration */}
        <div className="dispatcher-avatar-zone">
          <img
            src={projectsPresentationImg}
            alt="Developer Projects Presentation"
            className="dispatcher-presentation-img"
          />
        </div>

        {/* Center-Left: Flying Companion Robot Drone 'Byte' */}
        <div className="dispatcher-drone-zone" aria-hidden="true">
          <div className="companion-drone">
            {/* Spinning Rotor Blades */}
            <div className="drone-rotor"></div>
            {/* Drone Head / Body */}
            <div className="drone-body">
              <span className="drone-visor">( ^ _ ^ )</span>
            </div>
            {/* Mini Thruster glow */}
            <div className="drone-thruster"></div>
          </div>
        </div>

        {/* Right: Dynamic Cartoon Speech Bubble */}
        <div className="dispatcher-speech-bubble">
          <div className="speech-mood-badge">
            <span className="mood-icon">{currentDialogue.icon}</span>
            <span className="mood-title">{currentDialogue.mood}</span>
          </div>
          <p className="speech-quote" key={activeFilter}>
            “{currentDialogue.quote}”
          </p>
        </div>
      </div>

      {/* Filter Tabs embedded right into the Dispatcher Console */}
      <div className="project-filters dispatcher-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`project-filter-btn ${activeFilter === category ? "active" : ""}`}
            onClick={() => onFilterChange(category)}
          >
            {(category === "All Projects") && "🌐 "}
            {(category === "AI & Automation") && "🤖 "}
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectDispatcher;
