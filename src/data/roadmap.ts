export interface Stage {
  id: number;
  level: string;
  rank: string;
  title: string;
  subtitle: string;
  period: string;
  skills: string[];
  description: string;
  highlight: string;
}

export const stages: Stage[] = [
  {
    id: 1,
    level: "Level 1",
    rank: "Novice Builder",
    title: "The Frontend Haven",
    subtitle: "Pixel Craft & Interactive Canvas",
    period: "Early 2024",
    skills: ["React.js", "Tailwind CSS", "GrapesJS", "HTML5 & Modern CSS", "DOM Serialization"],
    description:
      "Started my journey crafting modern web apps. Engineered drag-and-drop builder components with GrapesJS, responsive landing pages, and interactive client-side state at Lithi & Zevotria.",
    highlight: "Built modular website & email builders with real-time DOM serialization.",
  },
  {
    id: 2,
    level: "Level 2",
    rank: "Backend Alchemist",
    title: "The Server Stronghold",
    subtitle: "APIs, Security & Data Engines",
    period: "Mid 2024",
    skills: ["Node.js", "Express.js", "MongoDB", "JWT Auth & RBAC", "RESTful Architecture"],
    description:
      "Ventured into the core backend realm. Developed scalable REST APIs, role-based access control, cryptographic verification, and optimized MongoDB document indexing.",
    highlight: "Engineered secure backend APIs with strict JWT auth and compound database indexing.",
  },
  {
    id: 3,
    level: "Level 3",
    rank: "Queue Sorcerer",
    title: "Event-Driven Outpost",
    subtitle: "Message Brokers & High Throughput",
    period: "Early 2025",
    skills: ["RabbitMQ", "Redis Caching", "Meta WhatsApp API", "Rate Limiting", "Webhook Security"],
    description:
      "Tamed massive traffic spikes. Built decoupled asynchronous job systems with RabbitMQ, Redis session caching for sub-millisecond lookups, and token-bucket rate limiters.",
    highlight: "Engineered sub-50ms webhook acknowledgment pipelines with RabbitMQ buffering.",
  },
  {
    id: 4,
    level: "Level 4",
    rank: "Neural Craftsman",
    title: "Open-Source GenAI Forge",
    subtitle: "ComfyUI HDR, Qwen & Z-Depth FastAPI",
    period: "2025",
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
    highlight:
      "Automated HDR latent upscaling, multi-model media pipelines, and FastAPI/WebGPU Z-Depth video rendering.",
  },
  {
    id: 5,
    level: "Level 5",
    rank: "Agentic Master (Boss Level)",
    title: "The Autonomous Studio",
    subtitle: "Agentic AI (Claude Sonnet 5.5 + MCP) & Kelly Gang",
    period: "Present",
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
    highlight:
      "Autonomous Agentic AI platform orchestrating Claude Sonnet 5.5 MCP tools, backend services, and media pipelines.",
  },
];
