export const profile = {
  name: "Sona Pandi",
  role: "AI & Backend Developer",
  tagline:
    "Building scalable backend systems, intelligent automation, and AI-powered applications.",

  github: "https://github.com/Sonaravikumar",
  linkedin: "https://www.linkedin.com/in/sonapandi-ravikumar",

  about: {
    intro:
      "AI & Backend Developer specializing in autonomous Agentic AI orchestration (Claude Sonnet 5.5 & custom MCP tools), scalable backend architectures, and high-throughput media systems.",

    highlights: [
      "Build high-performance APIs with Node.js, Express.js & Python FastAPI",
      "Architect autonomous AI agents using Claude Sonnet 5.5 & custom MCP servers for multi-step backend orchestration",
      "Integrate 14 AI video & 10 AI image models, open-source Qwen LLMs & ComfyUI HDR workflows",
      "Engineer FFmpeg & Z-Depth map video pipelines (WebGPU, WebCodecs & PyTorch) with MongoDB, Redis, RabbitMQ & AWS S3",
    ],

    outro:
      "Passionate about combining backend engineering, autonomous AI agents, and open-source media pipelines to create impactful digital solutions.",
  },
};

export const skillCategories = [
  {
    title: "Backend & Architecture",
    description: "Scalable server systems, queues & API design",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI (Python)",
      "RESTful APIs",
      "RabbitMQ (Queues)",
      "Rate Limiting",
      "Webhooks & Events",
      "JWT Authentication & RBAC",
      "Event-Driven Architecture",
      "aiohttp (Python Services)",
    ]
  },
  {
    title: "AI & Integrations",
    description: "AI services, multi-model APIs & agentic systems",
    skills: [
      "Model Context Protocol (MCP)",
      "14 AI Video Models",
      "10 AI Image Models",
      "Claude API",
      "OpenAI API",
      "BytePlus Seedance 2.5",
      "ElevenLabs",
      "Claid AI",
      "Prompt Engineering",
      "Meta WhatsApp Cloud API",
      "Razorpay Gateway",
      "Email Automation"
    ]
  },
  {
    title: "Open-Source & Custom Pipelines",
    description: "Self-hosted models, ComfyUI workflows & open-source media code",
    skills: [
      "ComfyUI (HDR & Upscaling)",
      "Qwen (Open Source LLMs)",
      "Z-Depth Map Video Generation",
      "FFmpeg",
      "rembg (U2-Net) Background Removal",
      "RobustVideoMatting",
      "Cinematic Color Grading",
      "SDR to HDR Tone Mapping",
      "4K Upscaling",
      "NumPy & Pillow"
    ]
  },
  {
    title: "Databases & Caching",
    description: "Data storage, persistence & fast retrieval",
    skills: [
      "MongoDB",
      "Redis",
      "PostgreSQL"
    ]
  },
  {
    title: "Languages",
    description: "Programming languages & web fundamentals",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "HTML5",
      "CSS3"
    ]
  },
  {
    title: "Frontend Development",
    description: "Basic Modern, responsive client interfaces",
    skills: [
      "React.js",
      "Tailwind CSS",
      "GrapesJS",
      "Responsive Design"
    ]
  },
  {
    title: "Tools & DevOps",
    description: "Development, testing & deployment",
    skills: [
      "Git & GitHub",
      "Postman",
      "VS Code",
      "Antigravity IDE",
      "Electron (Desktop Apps)",
      "Render / Netlify"
    ]
  },
  {
    title: "Backend Concepts",
    skills: [
      "Authentication & Authorization",
      "Caching",
      "Background Jobs",
      "System Design",
      "API Security",
      "Database Optimization"
    ]
  }
];

export const experiences: import("../types/portfolio").Experience[] = [
  {
    role: "Software Developer - Backend",
    company: "Zevotria",
    location: "Madurai, India",
    type: "Full-time",
    duration: "Jan 2025 - Present",
    isCurrent: true,
    description: [
      "Currently building the Kelly Gang desktop application.",
      "Developed and maintained scalable REST APIs using Node.js, Express.js, and MongoDB with authentication and role-based access control.",
      "Integrated 14 AI video models and 10 AI image models (including BytePlus Seedance 2.5, ComfyUI workflows, Claid AI, and OpenAI) into unified multi-model generation pipelines.",
      "Integrated open-source Qwen LLMs alongside commercial AI APIs to optimize inference costs and power script and scene generation pipelines.",
      "Engineered automated ComfyUI node workflows with latent HDR upscaling for high-resolution visual and cinematic storyboard rendering.",
      "Built a standalone Z-Depth map video generator project (Python FastAPI, PyTorch, React.js, Node.js, WebGPU, FFmpeg) for Kelly Gang, synthesizing depth-aware 2.5D parallax camera motion and depth-guided video sequences from static storyboard frames.",
      "Engineered automated FFmpeg media pipelines for video transcoding, frame-to-video rendering, audio-video synchronization, and clip stitching.",
      "Engineered an autonomous AI Agent for Kelly Gang powered by Claude Sonnet 5.5 and custom Model Context Protocol (MCP) tool servers, enabling multi-step reasoning, schema-validated tool execution, and end-to-end coordination across backend microservices and media workers.",
      "Implemented asynchronous background job processing and distributed task queues using RabbitMQ.",
      "Integrated third-party and media services including ElevenLabs voice cloning, Meta WhatsApp Cloud API, and Razorpay.",
      "Developed automation workflows including keyword-based messaging, broadcast campaigns, and scheduled notifications, while improving production reliability, security, and performance."
    ],
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Model Context Protocol (MCP)",
      "14 AI Video Models",
      "10 AI Image Models",
      "FFmpeg",
      "Python",
      "FastAPI",
      "ComfyUI",
      "Z-Depth Map Video",
      "Qwen (Open Source)",
      "Claude Sonnet 5.5",
      "OpenAI API",
      "RabbitMQ",
      "Redis",
      "BytePlus Seedance 2.5",
      "ElevenLabs",
      "Claid AI",
      "Rate Limiting",
      "Meta WhatsApp Cloud API",
      "Razorpay",
      "REST APIs"
    ]
  },
  {
    role: "Web Development Intern",
    company: "Zevotria",
    location: "Madurai, India",
    type: "Internship",
    duration: "Aug 2024 - Dec 2024",
    isCurrent: false,
    description: [
      "Developed and customized responsive, high-converting landing pages using HTML5, Tailwind CSS, and React.js.",
      "Engineered visual drag-and-drop UI components for interactive email builder workflows using GrapesJS.",
      "Collaborated with senior engineers to implement client-side state management and cross-browser responsiveness."
    ],
    skills: [
      "React.js",
      "Tailwind CSS",
      "GrapesJS",
      "HTML5 / CSS3",
      "JavaScript (ES6+)",
      "REST APIs"
    ]
  },
  {
    role: "Frontend Intern",
    company: "Lithi Info Tech",
    location: "Madurai, India",
    type: "Internship",
    duration: "Jan 2024 - Apr 2024",
    isCurrent: false,
    description: [
      "Built reusable, modular UI components using React.js and CSS modules following clean code principles.",
      "Assisted in frontend performance optimization, API data binding, and resolving cross-browser layout defects.",
      "Utilized Git for feature branching, code reviews, and collaborative team sprints."
    ],
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Git & GitHub",
      "UI/UX Design"
    ]
  }
];

export const projects: import("../types/portfolio").Project[] = [
  {
    title: "Kelly Gang",
    category: "AI Movie Production Platform",
    tagline: "Transforming ideas into complete cinematic productions using AI-powered script, storyboard, asset, and video generation workflows.",
    status: "In Development",
    description: [
      "Current focus: building the Kelly Gang desktop application.",
      "Architecting a full-stack AI movie production platform capable of generating scripts, scenes, shots, storyboards, characters, props, worlds, sound, and production assets from natural language prompts.",
      "Orchestrated 14 AI video models and 10 AI image models behind unified generation adapters for multi-style character consistency, scene rendering, and cinematic video synthesis.",
      "Integrated open-source Qwen models alongside commercial LLMs for cost-effective script analysis, character reasoning, and scene prompt expansion.",
      "Engineered automated ComfyUI workflows for HDR-resolution image upscaling, visual consistency, and cinematic storyboard rendering.",
      "Built a Z-Depth map video generator pipeline that estimates scene depth maps and renders smooth 2.5D parallax camera motion and depth-guided video sequences from storyboard frames.",
      "Implemented FFmpeg post-production pipelines for video encoding, frame-to-video assembly, audio-voiceover synchronization, and final scene stitching.",
      "Architected an autonomous AI production agent using Claude Sonnet 5.5 and custom Model Context Protocol (MCP) tool servers that plans multi-step filmmaking workflows, invokes backend Node.js services, validates MongoDB schemas, and coordinates asset, audio, and video generation end-to-end.",
      "Designed backend orchestration workflows for scene management, asset generation, voice cloning, and production pipeline automation using scalable Node.js services."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Claude Sonnet 5.5 & MCP",
      "14 AI Video Models",
      "10 AI Image Models",
      "FFmpeg",
      "Python",
      "FastAPI",
      "ComfyUI",
      "Z-Depth Map Video",
      "Qwen (Open Source)",
      "OpenAI API",
      "BytePlus Seedance 2.5",
      "Claid AI",
      "ElevenLabs",
      "HDR Upscaling",
      "REST APIs"
    ],
    architectureId: "kellygang"
  },
  {
    title: "VFX Studio",
    category: "Personal Desktop App",
    tagline: "My own local-first Web & Desktop studio for color grading, SDR to HDR, relighting, AI background removal and 4K upscaling, with no ComfyUI dependency.",
    status: "Public Repository",
    description: [
      "Built an Electron desktop app (also runs in the browser) with an Express API in front of a Python image-processing engine.",
      "Cinematic color grading with 8 one-click presets, tone and color controls, shadow and highlight balance, film grain and vignette.",
      "SDR to HDR conversion with 32-bit Radiance .HDR export, plus separate subject, backdrop and master lighting layers.",
      "Local AI background removal for images (U2-Net via rembg) and videos (rembg or RobustVideoMatting), with a brush to mark what to keep.",
      "4K, 2x and 4x upscaling, an outputs gallery with rename and download, and Windows and macOS build targets."
    ],
    technologies: [
      "Electron",
      "Python",
      "Node.js",
      "Express.js",
      "NumPy",
      "Pillow",
      "rembg (U2-Net)",
      "RobustVideoMatting",
      "JavaScript"
    ],
    github: "https://github.com/Sonaravikumar/movie-color-grade",
    architectureId: "vfxstudio"
  },
  {
    title: "Z-Depth Map Video Generator",
    category: "Full-Stack & WebGPU Media",
    tagline: "Dual-architecture Image & Video Depth Map Generator built on Depth Anything: in-browser WebGPU + WebCodecs Studio and a full-stack Python FastAPI, Express, MongoDB & S3 pipeline.",
    status: "Private Repository",
    description: [
      "WebGPU Studio (In-Browser): Built a client-side depth video generator running Xenova/depth-anything-small-hf on WebGPU (with WASM fallback) and encoding MP4s directly in Chrome/Edge via WebCodecs VideoEncoder and mp4-muxer.",
      "Media Depth Studio (Python + PyTorch): Engineered a FastAPI inference service using Depth Anything (DPT + DINOv2) supporting vits, vitb, and vitl encoders with CUDA GPU/CPU auto-detection and a standalone CLI (run_video.py) for batch video depth.",
      "Express Orchestration & Cloud Storage: Built REST APIs (/api/depth/generate, /status/:jobId, /cancel/:jobId, /list, /:id) with JWT auth, live frame-by-frame progress tracking, job cancellation, AWS S3 / DigitalOcean Spaces uploads, and MongoDB DepthVideo & DepthImage schemas.",
      "React + Vite Studio UI: Implemented synchronized side-by-side source vs. depth video playback (play, seek, restart), Inferno colormap or grayscale modes, and Depth-Only vs. Side-by-Side image & video export."
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PyTorch",
      "React.js",
      "WebGPU",
      "WebCodecs",
      "mp4-muxer",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS S3"
    ],
    architectureId: "zdepth"
  },
  {
    title: "Voice Prompt Studio (voice_text)",
    category: "Frontend & Browser Speech",
    tagline: "Zero-API-cost, ChatGPT-style voice-to-text prompt studio with simple login, real-time Web Speech API dictation, and Tanglish transliteration — built without AI.",
    status: "Public Repository",
    description: [
      "Zero-AI Real-Time Voice Dictation: Built a browser-native speech-to-transcript studio using the Web Speech API (SpeechRecognition / webkitSpeechRecognition) with continuous interim streaming and zero external AI API costs.",
      "Simple Login & Transcript Recording: Implemented a lightweight login flow alongside recorded transcript history, Enter/Shift+Enter prompt composer controls, one-click clipboard copy, and quick draft/history clearing.",
      "Tanglish Transliteration & Script Detection: Engineered a deterministic Tamil-to-Tanglish romanization utility (ta-IN) preserving English words, numbers, and punctuation, plus automatic script/language detection across Latin, Tamil, Hindi, Telugu, Malayalam, and Kannada.",
      "Searchable Language Picker & HTTPS Dev Server: Added a searchable BCP-47 locale selector (Auto, regional presets, and custom tags) and configured Vite 6 with @vitejs/plugin-basic-ssl for out-of-the-box HTTPS microphone permissions."
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Web Speech API",
      "Tanglish Romanization",
      "Basic SSL (HTTPS)"
    ],
    architectureId: "voicetext"
  },
  {
    title: "CareerPro AI",
    category: "AI Platform & Career Engine",
    tagline: "Multimodal AI career platform for ATS resume generation, LinkedIn optimization & interview simulation.",
    status: "Live Production",
    description: [
      "Engineered backend microservices for an AI career suite enabling automated ATS-friendly resume generation, LinkedIn profile enhancement, and real-time interview coaching.",
      "Integrated OpenAI GPT-4 API with strict JSON schema validation for predictable content synthesis and prompt pipelining.",
      "Implemented asynchronous email delivery workers and optimized database queries with MongoDB indexing."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenAI API",
      "React.js",
      "RESTful APIs"
    ],
    architectureId: "careerpro"
  },
  {
    title: "Inderact WhatsApp Automation",
    category: "Messaging & Event Queues",
    tagline: "High-scale WhatsApp Cloud API automation engine with RabbitMQ worker queues and webhook security.",
    status: "Production Platform",
    description: [
      "Built a production-grade backend for WhatsApp automation using Node.js and Meta WhatsApp Cloud API with HMAC-SHA256 signature verification.",
      "Designed asynchronous RabbitMQ message queues to handle traffic spikes, broadcast drip campaigns, and scheduled delivery without dropping webhook connections.",
      "Implemented keyword auto-replies with Redis conversational state caching and token-bucket API rate limiting."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Meta WhatsApp Cloud API",
      "RabbitMQ",
      "Redis"
    ],
    architectureId: "inderact"
  },
  {
    title: "No-Code Website Builder",
    category: "Full-Stack Web Application",
    tagline: "Modular drag-and-drop web builder with real-time DOM serialization and instant Netlify CDN publishing.",
    status: "Live Demo",
    description: [
      "Built an intuitive website builder enabling non-technical users to design, style, and publish modern websites without writing code.",
      "Integrated GrapesJS visual editor with custom React.js toolbars and a Node.js/Express backend for DOM JSON tree serialization.",
      "Configured automated static asset bundling for lightning-fast deployments to Netlify Global CDN."
    ],
    technologies: [
      "React.js",
      "GrapesJS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS"
    ],
    liveDemo: "https://website-builder-2026.netlify.app",
    architectureId: "websitebuilder"
  },
  {
    title: "AI Gen Studio",
    category: "Generative AI & API Backend",
    tagline: "AI marketing content generation backend with dynamic prompt templating and quota enforcement.",
    status: "API on Render",
    description: [
      "Developed backend REST APIs for multi-channel marketing content synthesis, headline generation, and campaign ideation.",
      "Architected modular prompt template factories with exponential backoff error handling for OpenAI API rate limits.",
      "Deployed containerized services to Render with automated environment secret management and health checks."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "OpenAI API",
      "MongoDB",
      "REST APIs",
      "Render Cloud"
    ],
    liveDemo: "https://aigenstudio-server.onrender.com",
    architectureId: "aigenstudio"
  }
];

export const architectures: import("../types/portfolio").Architecture[] = [
  {
    id: "kellygang",
    title: "Kelly Gang - AI Movie Production Platform",
    tagline:
      "Multi-Agent AI Pipeline for Script Generation, Storyboarding, Asset Creation & Video Production",
    category: "Generative AI & Content Orchestration",
    overview:
      "An Agentic AI movie production platform powered by a custom Claude Sonnet 5.5 & MCP orchestration agent. It transforms natural-language ideas into complete cinematic productions by autonomously planning multi-step workflows, coordinating backend Node.js services, and driving script, storyboard, character, audio, and video pipelines.",
    highlights: [
      "Claude Sonnet 5.5 AI Agent (MCP)",
      "Qwen Open-Source LLM Pipeline",
      "ComfyUI HDR Frame Generation",
      "Z-Depth Map Video Generator",
      "Script & Storyboard Automation",
      "AI Voice Cloning & Soundscapes",
      "AI Video Production Pipeline"
    ],
    decisions: [
      "Autonomous Agentic Orchestration (Claude Sonnet 5.5 + MCP): Designed custom Model Context Protocol (MCP) tool servers with strict input/output schemas so the Claude Sonnet 5.5 agent can autonomously chain multi-step backend actions—inspecting project state, triggering scene/shot pipelines, and coordinating media workers without manual intervention.",
      "Open-Source Inference with Qwen: Utilized Qwen open-source models alongside proprietary LLMs for cost-efficient script breakdown, character logic, and high-fidelity prompt generation.",
      "ComfyUI Node Pipelines: Built dedicated ComfyUI worker workflows for multi-pass HDR upscaling and latent refinement, ensuring production-grade visual resolution.",
      "Z-Depth Map Video Generation: Built a depth-estimation and 2.5D parallax rendering pipeline that converts static storyboard frames into depth-guided cinematic video shots with controlled camera motion.",
      "Modular Production Workflow: Split script generation, scene management, storyboard generation, asset creation, voice cloning, and video production into independent services to improve scalability.",
      "Centralized Asset & Audio Store: Designed shared repositories for characters, props, locations, voice clones, and generated media to ensure strict cinematic continuity across production stages."
    ],
    nodes: [
      {
        layer: "Creator Studio",
        name: "Movie Creation Dashboard",
        type: "client",
        protocol: "HTTPS / SPA",
        detail:
          "Allows creators to generate scripts, manage scenes & shots, create storyboards, generate voice & characters, generate assets, and monitor production workflows."
      },
      {
        layer: "Agentic Orchestration",
        name: "Claude Sonnet 5.5 AI Agent & MCP",
        type: "ai",
        protocol: "Model Context Protocol (MCP)",
        detail:
          "Autonomous AI agent that reasons over production goals, executes multi-step custom MCP tool calls, and coordinates backend services and media pipelines."
      },
      {
        layer: "Backend Orchestration",
        name: "Node.js & Express Workflow Engine",
        type: "backend",
        protocol: "RESTful API",
        detail:
          "Coordinates projects, scripts, scenes, shots, assets, audio, authentication, workflow execution, and generation requests."
      },
      {
        layer: "AI Content Generation",
        name: "Qwen & LLM Orchestration Engine",
        type: "ai",
        protocol: "REST / Local Inference",
        detail:
          "Executes open-source Qwen models and commercial LLMs for script generation, shot breakdowns, and prompt engineering."
      },
      {
        layer: "Media & Visual Generation",
        name: "ComfyUI HDR & Media Services",
        type: "integration",
        protocol: "REST / WebSockets",
        detail:
          "Executes ComfyUI node workflows for HDR image upscaling, Z-Depth map estimation & 2.5D parallax video generation, visual consistency, voice cloning, and AI-generated video sequences."
      },
      {
        layer: "Asset Management",
        name: "MongoDB Media & Production Store",
        type: "database",
        protocol: "Mongoose ODM",
        detail:
          "Stores movie projects, scripts, scenes, shots, generated assets, generated audio, storyboard data, metadata, and production history."
      }
    ],
    flow: [
      "Movie Creation Dashboard",
      "Claude Sonnet 5.5 AI Agent & MCP",
      "Node.js & Express Workflow Engine",
      "Qwen & LLM Orchestration Engine",
      "ComfyUI HDR & Media Services",
      "MongoDB Media & Production Store"
    ]
  },
  {
    id: "vfxstudio",
    title: "VFX Studio - Local-First Desktop Media Engine",
    tagline: "Color Grading, SDR to HDR, Relighting, Background Removal & 4K Upscaling on Your Own Machine",
    category: "Desktop & Media Processing",
    badge: "Personal Project Architecture",
    overview:
      "My own desktop and web studio. An Electron window starts two local services: an Express API that serves the interface and routes requests, and a Python engine that does the image and video processing. Both listen only on 127.0.0.1, with no cloud processing APIs and no ComfyUI.",
    highlights: [
      "Electron Desktop Shell",
      "Express API + Python Engine",
      "Local AI Background Removal",
      "SDR to HDR (32-bit .HDR)",
      "4K Upscaling"
    ],
    decisions: [
      "Two Local Services: Kept the web layer in Node.js and the pixel processing in Python, so each uses the ecosystem it is best at.",
      "One Codebase, Two Targets: The same frontend and backend run in a browser or inside an Electron desktop window.",
      "Local Processing: Images and videos are processed on the user's machine, so no paid API keys or cloud uploads are needed.",
      "Optional AI Upscaling: Uses the 4x-UltraSharp model when it is installed, and otherwise falls back to Lanczos resampling with sharpening."
    ],
    specs: [
      { label: "Pattern", value: "Electron Shell with Local Node.js & Python Services" },
      { label: "Privacy", value: "Services bound to 127.0.0.1, Processing Stays Local" },
      { label: "Fallbacks", value: "Lanczos Upscaling When No AI Model Is Installed" },
      { label: "Persistence", value: "Output Files on Disk with a JSON History" }
    ],
    nodes: [
      {
        layer: "Desktop Shell",
        name: "Electron App",
        type: "client",
        protocol: "Child Processes",
        detail: "Starts the local services, shows a splash screen until they are ready and stops them on exit."
      },
      {
        layer: "Studio UI",
        name: "JavaScript Visualizer",
        type: "client",
        protocol: "HTTP / Multipart",
        detail: "Split before/after view with HDR, grading, lighting, background and 4K controls."
      },
      {
        layer: "Local API",
        name: "Node.js & Express Server",
        type: "gateway",
        protocol: "REST on :3000",
        detail: "Handles uploads with Multer, forwards processing jobs and manages the outputs gallery."
      },
      {
        layer: "Processing Engine",
        name: "Python aiohttp Service",
        type: "backend",
        protocol: "HTTP on :5050",
        detail: "Runs color grading, SDR to HDR, lighting layers and upscaling with NumPy and Pillow."
      },
      {
        layer: "Local AI Models",
        name: "rembg (U2-Net) & RobustVideoMatting",
        type: "ai",
        protocol: "ONNX / PyTorch",
        detail: "Extracts subject masks from images and removes backgrounds from videos."
      },
      {
        layer: "Local Storage",
        name: "Outputs Folder & History",
        type: "database",
        protocol: "File System / JSON",
        detail: "Saves exports and their titles so they can be renamed, downloaded or deleted."
      }
    ],
    flow: [
      "Electron App",
      "Studio UI",
      "Express API",
      "Python Engine",
      "Local AI Models",
      "Outputs Folder"
    ]
  },
  {
    id: "zdepth",
    title: "Z-Depth Map Video Generator - Dual Engine (WebGPU & FastAPI)",
    tagline:
      "One Depth Anything Concept, Two Production Architectures: Client-Side WebGPU + WebCodecs & Server-Side Python FastAPI + S3",
    category: "Open-Source Media & Dual-Engine Depth",
    overview:
      "A dual-implementation image and video depth map generation platform built on Depth Anything (DPT + DINOv2). WebGPU Studio executes zero-server inference directly in Chrome/Edge via WebGPU & WebCodecs (mp4-muxer), while Media Depth Studio scales heavy image/video workloads through Python FastAPI (PyTorch CUDA/CPU), Express.js job polling & cancellation, MongoDB, and AWS S3.",
    highlights: [
      "WebGPU (@huggingface/transformers)",
      "WebCodecs & mp4-muxer",
      "Python FastAPI + PyTorch (vits/vitb/vitl)",
      "Live Frame Progress & Cancel",
      "AWS S3 & MongoDB Persistence"
    ],
    decisions: [
      "Dual Execution Paths (Edge vs. Server): Implemented client-side WebGPU inference (with WASM fallback) + VideoEncoder/mp4-muxer for instant browser rendering, alongside a Python FastAPI/PyTorch (CUDA/CPU) backend for large videos and high-accuracy vitb/vitl models.",
      "Async Job Polling & Cancellation: Designed Express.js orchestration routes (/api/depth/generate, /status/:jobId, /cancel/:jobId) for real-time frame-by-frame progress tracking and clean cancellation of running Python depth jobs.",
      "Cloud Media & Dual-Schema Storage: Persisted source and generated depth media to AWS S3 / DigitalOcean Spaces while indexing user-scoped history in MongoDB using separate DepthVideo and DepthImage schemas."
    ],
    nodes: [
      {
        layer: "React + Vite Studio UI",
        name: "Sync Preview & WebGPU Engine",
        type: "client",
        protocol: "WebGPU / WebCodecs",
        detail:
          "Runs in-browser Xenova/depth-anything-small-hf + VideoEncoder (mp4-muxer) encoding or dispatches server jobs with synced side-by-side playback."
      },
      {
        layer: "Express.js API Gateway",
        name: "Auth, Job Orchestrator & S3",
        type: "backend",
        protocol: "REST / JWT",
        detail:
          "Handles /api/auth/* login & profile lookup, /api/depth/generate, live /status/:jobId polling, /cancel/:jobId, and user-scoped history."
      },
      {
        layer: "Python Inference Service",
        name: "FastAPI + Depth Anything (PyTorch)",
        type: "integration",
        protocol: "HTTP / CUDA & CPU",
        detail:
          "Executes DPT + DINOv2 (vits, vitb, vitl) with Inferno/Grayscale and Depth-Only/Side-by-Side rendering plus standalone CLI batch processing."
      },
      {
        layer: "Cloud Storage & DB",
        name: "AWS S3 & MongoDB Atlas",
        type: "database",
        protocol: "S3 SDK / Mongoose",
        detail:
          "Uploads source & generated depth media to AWS S3 / DigitalOcean Spaces and stores DepthVideo & DepthImage metadata."
      }
    ],
    flow: [
      "Sync Preview & WebGPU Engine",
      "Auth, Job Orchestrator & S3",
      "FastAPI + Depth Anything (PyTorch)",
      "AWS S3 & MongoDB Atlas"
    ]
  },
  {
    id: "voicetext",
    title: "Voice Prompt Studio (voice_text) - Zero-AI Speech Pipeline",
    tagline: "Browser-Native Real-Time Voice Dictation, Tanglish Transliteration & Transcript Composer",
    category: "Frontend & Browser Speech",
    overview:
      "A zero-API-cost voice-to-transcript web application built with React 19, TypeScript, and Vite 6. Uses the browser's built-in Web Speech API over an HTTPS-ready dev server with simple login, real-time interim transcript streaming, deterministic Tamil-to-Tanglish romanization, script detection, and prompt history management — completely without AI models.",
    highlights: [
      "Web Speech API (Zero AI Cost)",
      "Continuous Interim Streaming",
      "Tamil-to-Tanglish Romanization",
      "BCP-47 Language Picker",
      "HTTPS Dev Server (basic-ssl)"
    ],
    decisions: [
      "Zero-AI Browser Speech Engine: Used native SpeechRecognition / webkitSpeechRecognition in useSpeechRecognition.ts to stream live interim and finalized transcripts with zero backend or AI inference cost.",
      "Deterministic Tanglish & Script Detection: Built pure TypeScript utilities (tanglish.ts and languageDetect.ts) to romanize Tamil speech into conversational Tanglish and tag script/language automatically.",
      "HTTPS Microphone Readiness: Enabled @vitejs/plugin-basic-ssl with host: true so Chrome/Edge microphone permissions work seamlessly on localhost and local network devices."
    ],
    nodes: [
      {
        layer: "React 19 + Vite 6 UI",
        name: "VoicePromptTester & Login",
        type: "client",
        protocol: "HTTPS / Local State",
        detail:
          "Provides simple login, ChatGPT-style transcript composer, searchable BCP-47 language popover, and one-click clipboard copy for drafts and history."
      },
      {
        layer: "Speech Lifecycle Hook",
        name: "useSpeechRecognition.ts",
        type: "backend",
        protocol: "continuous + interimResults",
        detail:
          "Manages Web Speech API start/stop lifecycle, appends finalized speech chunks, and surfaces clean microphone/browser error handling."
      },
      {
        layer: "Deterministic Text Utils",
        name: "tanglish.ts & languageDetect.ts",
        type: "integration",
        protocol: "Pure TypeScript",
        detail:
          "Transliterates Tamil (ta-IN) speech into conversational Tanglish while preserving English words/numbers, and tags detected scripts."
      },
      {
        layer: "Browser Native Engine",
        name: "Web Speech API & Clipboard",
        type: "database",
        protocol: "SpeechRecognition",
        detail:
          "Runs built-in Chrome/Edge SpeechRecognition over HTTPS (@vitejs/plugin-basic-ssl) with zero external AI API calls."
      }
    ],
    flow: [
      "VoicePromptTester & Login",
      "useSpeechRecognition.ts",
      "tanglish.ts & languageDetect.ts",
      "Web Speech API & Clipboard"
    ]
  },
  {
    id: "careerpro",
    title: "CareerPro AI - Career & Resume Engine",
    tagline: "Multimodal AI Orchestration & Automated Notification Architecture",
    category: "AI & Content Pipelines",
    overview:
      "Scalable backend architecture that coordinates OpenAI model inference for resume generation, LinkedIn profile optimization, and mock interview coaching, complete with email dispatching and structured JSON validation.",
    highlights: [
      "OpenAI GPT-4 Integration",
      "Structured Prompt Schema",
      "Async Email Workers",
      "RBAC Authorization",
      "MongoDB Atlas Store"
    ],
    decisions: [
      "Deterministic JSON Outputs: Enforced OpenAI JSON-mode structured schema validation to guarantee reliable UI rehydration and avoid parsing errors.",
      "Asynchronous Email Dispatching: Offloaded email notifications and generated career PDF deliverables to asynchronous background jobs for instant UI response.",
      "Optimized MongoDB Indexing: Indexed user profiles and career milestone histories with compound queries for efficient search."
    ],
    nodes: [
      {
        layer: "Client Layer",
        name: "React.js Interactive SPA",
        type: "client",
        protocol: "HTTPS / SPA",
        detail: "Interactive resume builder, career tracking dashboard & real-time streaming UI."
      },
      {
        layer: "API Gateway & Auth",
        name: "Express.js Backend & Rate Limiter",
        type: "backend",
        protocol: "RESTful API",
        detail: "Validates JWT tokens, enforces user quota limits & sanitizes prompt parameters."
      },
      {
        layer: "AI Inference Engine",
        name: "OpenAI GPT-4 API Service",
        type: "ai",
        protocol: "HTTPS / REST",
        detail: "Executes prompt chains for ATS resume optimization & interview simulation."
      },
      {
        layer: "Notification Engine",
        name: "Automated Email Service",
        type: "integration",
        protocol: "SMTP / Webhooks",
        detail: "Dispatches generated career reports and status alerts to candidates."
      },
      {
        layer: "Persistence Layer",
        name: "MongoDB Atlas Database",
        type: "database",
        protocol: "Mongoose Driver",
        detail: "Stores career profiles, generated resumes, and user usage metrics."
      }
    ],
    flow: [
      "React.js Interactive SPA",
      "Express.js Backend & Auth",
      "OpenAI GPT-4 API Service",
      "Automated Email Service",
      "MongoDB Atlas Database"
    ]
  },
  {
    id: "inderact",
    title: "Inderact - WhatsApp Cloud Automation",
    tagline: "Event-Driven Webhook Ingestion & Asynchronous Message Queue Pipeline",
    category: "Asynchronous & Event-Driven",
    overview:
      "Ingests high-frequency WhatsApp Cloud API webhooks with HMAC-SHA256 signature verification, decouples traffic spikes through RabbitMQ message queues, and orchestrates keyword-based automated bot responses and scheduled broadcast drip campaigns with rate limiting.",
    highlights: [
      "Meta Webhook Ingestion",
      "RabbitMQ AMQP Queue",
      "Rate-Limited Outbound",
      "Redis Session Caching",
      "MongoDB Event Logs"
    ],
    decisions: [
      "Decoupled Webhook Ingestion: Used RabbitMQ queues to immediately acknowledge incoming Meta webhooks (<50ms) and process business logic asynchronously, preventing HTTP timeout dropped events.",
      "Strict Rate-Limiting Engine: Built token-bucket rate limiters on outbound broadcast messages to stay compliant with Meta Cloud API Tier-1 throughput constraints.",
      "Stateful Conversation Caching: Stored user conversational context in Redis to enable sub-millisecond keyword auto-reply lookups without hammering the primary database."
    ],
    nodes: [
      {
        layer: "Client & Ingress",
        name: "WhatsApp User / Flutter Dashboard",
        type: "client",
        protocol: "HTTPS / Mobile",
        detail: "Users send inbound chats; managers schedule campaigns from Flutter dashboard."
      },
      {
        layer: "Security & Ingestion",
        name: "Meta Cloud API & Webhook Gate",
        type: "gateway",
        protocol: "HTTPS Webhooks",
        detail: "Verifies HMAC-SHA256 signature and authenticates webhook payload origins."
      },
      {
        layer: "Core API Server",
        name: "Node.js & Express REST Core",
        type: "backend",
        protocol: "REST & JSON",
        detail: "Parses message payloads, applies JWT authorization & routes to workflow handlers."
      },
      {
        layer: "Message Broker",
        name: "RabbitMQ Task Queue Cluster",
        type: "queue",
        protocol: "AMQP Protocol",
        detail: "Buffers bursts, manages broadcast queues & distributes background worker tasks."
      },
      {
        layer: "Persistence & Cache",
        name: "MongoDB & Redis Cluster",
        type: "database",
        protocol: "Mongoose / TCP",
        detail: "Persists conversation history, broadcast analytics & cached session states."
      }
    ],
    flow: [
      "WhatsApp / Flutter App",
      "Meta Cloud Webhook Gate",
      "Node.js & Express REST Core",
      "RabbitMQ Task Queue",
      "MongoDB & Redis Cluster"
    ]
  },
  {
    id: "aigenstudio",
    title: "AI Gen Studio - Marketing Content Engine",
    tagline: "Prompt Chaining, Marketing Copy Ideation & Automated Publishing",
    category: "Generative AI & Microservices",
    overview:
      "Modular backend API engine for multi-channel content generation, social media post ideation, and automated marketing workflows powered by dynamic prompt template factories.",
    highlights: [
      "OpenAI API Prompt Pipelines",
      "RESTful API Architecture",
      "Token Quota Management",
      "Render Cloud Hosting",
      "Mongoose Schema Validation"
    ],
    decisions: [
      "Modular Prompt Factories: Created reusable prompt templating pipelines allowing dynamic injection of tone, industry keywords, and length constraints.",
      "Resilient Error Handling: Implemented exponential backoff retries for third-party AI API timeouts and rate-limit responses.",
      "Stateless Container Deployment: Deployed on Render with zero-downtime rolling updates and environment secret protection."
    ],
    nodes: [
      {
        layer: "Client Dashboard",
        name: "React.js Marketing Dashboard",
        type: "client",
        protocol: "HTTPS / JSON",
        detail: "Visual studio for marketers to configure prompt parameters and preview copy."
      },
      {
        layer: "Backend Gateway",
        name: "Node.js & Express API Server",
        type: "backend",
        protocol: "RESTful API",
        detail: "Applies authentication, validates content quotas & prepares AI prompts."
      },
      {
        layer: "AI Inference",
        name: "OpenAI GPT Engine Integration",
        type: "ai",
        protocol: "REST API",
        detail: "Executes multi-step prompt workflows for social copy, headlines & hashtags."
      },
      {
        layer: "Data Store",
        name: "MongoDB Cloud Database",
        type: "database",
        protocol: "Mongoose ODM",
        detail: "Stores generated creative assets, revisions, and engagement analytics."
      }
    ],
    flow: [
      "React Marketing Dashboard",
      "Node.js API Server",
      "OpenAI GPT Engine",
      "MongoDB Cloud Database"
    ]
  },
  {
    id: "websitebuilder",
    title: "No-Code Website Builder Engine",
    tagline: "Visual DOM Serialization & Instant Static Site Publishing",
    category: "Fullstack Platform Architecture",
    overview:
      "Architecture combining GrapesJS modular canvas with an Express and MongoDB backend for real-time DOM serialization, asset hosting, and instant publishing to global CDN hosting.",
    highlights: [
      "GrapesJS Canvas Engine",
      "DOM JSON Serialization",
      "MongoDB Asset Storage",
      "Netlify Edge Deployment",
      "Cross-Origin API Bridge"
    ],
    decisions: [
      "JSON Component Tree Storage: Stored page components as structured JSON schemas to allow instant editing, version restoration, and clean HTML rehydration.",
      "Optimized Static Export: Generated optimized HTML/CSS bundles upon publish for lightning-fast edge delivery on Netlify.",
      "Scoped CSS Namespacing: Enforced style isolation to prevent builder UI CSS from conflicting with user website designs."
    ],
    nodes: [
      {
        layer: "Builder Studio",
        name: "React.js + GrapesJS Canvas",
        type: "client",
        protocol: "Client DOM Engine",
        detail: "Drag-and-drop page assembly, layout customization & live preview rendering."
      },
      {
        layer: "Backend Core",
        name: "Node.js & Express API",
        type: "backend",
        protocol: "REST / HTTPS",
        detail: "Serializes canvas states, manages project versioning & verifies access tokens."
      },
      {
        layer: "Document Store",
        name: "MongoDB Database",
        type: "database",
        protocol: "Mongoose ODM",
        detail: "Stores component JSON trees, custom styling sheets & website project metadata."
      },
      {
        layer: "Edge Hosting",
        name: "Netlify Global CDN",
        type: "integration",
        protocol: "Static / Edge CDN",
        detail: "Deploys compiled static site assets for instant global delivery."
      }
    ],
    flow: [
      "React + GrapesJS Canvas",
      "Node.js & Express API",
      "MongoDB Database",
      "Netlify Global CDN"
    ]
  }
];

export const certifications: import("../types/portfolio").Certification[] = [
  {
    id: "nodejs-simplilearn",
    title: "Getting Started with NodeJS",
    issuer: "Simplilearn | SkillUp",
    issueDate: "2024",
    category: "Backend & Runtime",
    credentialType: "pdf",
    credentialPath: "/certificates/nodejs_certi_simplilearn.pdf",
    skills: ["Node.js", "Asynchronous JavaScript", "Event Loop", "NPM Modules", "Backend API Architecture"],
    description: "Verified credential certifying mastery of Node.js event-driven non-blocking runtime, async/await concurrency patterns, file stream pipelines, and backend server development.",
    url: "/certificates/nodejs_certi_simplilearn.pdf"
  },
  {
    id: "expressjs-simplilearn",
    title: "Introduction to Express JS",
    issuer: "Simplilearn | SkillUp",
    issueDate: "2024",
    category: "Web Frameworks & APIs",
    credentialType: "pdf",
    credentialPath: "/certificates/expressjs_certi_simplilearn.pdf",
    skills: ["Express.js", "RESTful Routing", "Middleware Pipelines", "Error Handling", "API Security"],
    description: "Verified credential validating proficiency in Express.js server architecture, custom request/response middleware chains, route parameter handling, and scalable REST API development.",
    url: "/certificates/expressjs_certi_simplilearn.pdf"
  },
  {
    id: "ai-for-india",
    title: "AI For India 2.0",
    issuer: "GUVI & Skill India Digital | NSDC",
    issueDate: "Aug 15, 2023",
    category: "Artificial Intelligence",
    credentialType: "image",
    credentialPath: "/certificates/ai_india_certi.jpg",
    skills: ["Artificial Intelligence", "Machine Learning", "Python", "Skill India Digital", "AI Fundamentals"],
    description: "Official Certificate of Completion awarded to Sona Pandi for successfully completing the online skilling course on AI For India 2.0 offered by GUVI through Skill India Digital, authorized by the National Skill Development Corporation (NSDC).",
    url: "/certificates/ai_india_certi.jpg"
  },
  {
    id: "spoken-tutorial-iitb",
    title: "Spoken Tutorial Participant",
    issuer: "IIT Bombay | Ministry of Education, Govt. of India",
    issueDate: "2024",
    category: "Academic Recognition",
    credentialType: "pdf",
    credentialPath: "/certificates/spoken_tutorial_iit_bombay.pdf",
    skills: ["Online Learning", "ICT Education", "Technical Training", "Self-Paced Learning"],
    description: "Participant Certificate awarded by the Spoken Tutorial Project at IIT Bombay — a National Mission on Education through ICT initiative funded by the Ministry of Education, Government of India.",
    url: "/certificates/spoken_tutorial_iit_bombay.pdf"
  }
];