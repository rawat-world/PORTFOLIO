export interface NavItem {
  id: string;
  label: string;
}

export interface InterestItem {
  title: string;
  subtitle: string;
  tag: string;
  iconKey:
    | "globe"
    | "code"
    | "sparkles"
    | "film"
    | "gamepad"
    | "cpu"
    | "layers"
    | "shield";
}

export interface SkillItem {
  name: string;
  code: string;
  layer: string;
  focusLabel: string;
  summary: string;
  stageTag: "CORE STACK" | "ACTIVE FOCUS" | "EXPLORING";
  signalPattern: number[];
}

export interface SkillCategory {
  id: string;
  label: string;
  eyebrow: string;
  layerBadge: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: "CONCEPT ARCHITECTURE" | "LIVE EXPERIENCE";
  shortDescription: string;
  fullVision: string;
  highlights: string[];
  tags: string[];
  previewVariant:
    | "ai-assistant"
    | "esports-arena"
    | "card-store"
    | "delivery-hub"
    | "music-studio"
    | "portfolio-cinema";
  accentHex: string;
  repoUrl?: string;
  liveAnchor?: string;
}

export interface JourneyMilestone {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export interface YouTubeChannel {
  id: string;
  name: string;
  handle: string;
  focus: string;
  description: string;
  url: string;
}

export const SITE_CONFIG = {
  brand: "RAWAT",
  title: "RAWAT — Creative Developer & Digital Creator",
  tagline: "BUILDING IDEAS INTO DIGITAL EXPERIENCES.",
  description:
    "Personal digital portfolio of RAWAT — independent creator, creative developer, and digital innovator exploring web development, AI, and modern digital experiences.",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "bsfrawat01@gmail.com",
  isEmailPlaceholder: false,
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "",
  instagram: {
    handle: "@itsmeparam2026",
    url: "https://www.instagram.com/itsmeparam2026/",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "content", label: "Content" },
  { id: "social", label: "Social" },
  { id: "contact", label: "Contact" },
];

export const HERO_COPY = {
  topLabel: "INDEPENDENT CREATOR • DEVELOPER • DIGITAL INNOVATOR",
  mainHeading: "HI, I'M RAWAT.",
  secondHeadingLeading: "I BUILD DIGITAL",
  secondHeadingAccent: "EXPERIENCES.",
  supportingText:
    "Turning creative ideas into meaningful digital experiences through code, technology, design, and innovation.",
  primaryCta: "EXPLORE MY WORK",
  secondaryCta: "LET'S CONNECT",
};

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT THE CREATOR",
  heading: "BEHIND THE CODE.",
  paragraphs: [
    "I'm Rawat, a passionate technology enthusiast, creative developer, and digital creator. I love exploring technology, building websites, experimenting with AI, editing videos, and turning ideas into real digital experiences.",
    "My interests include web development, programming, artificial intelligence, gaming, content creation, and modern digital technologies.",
    "I believe in learning by building, experimenting with new ideas, and continuously improving my skills.",
  ],
  interests: [
    {
      title: "Web Development",
      subtitle: "Modern responsive interfaces & full-stack web craft",
      tag: "WEB",
      iconKey: "globe",
    },
    {
      title: "Programming",
      subtitle: "Clean problem-solving logic & software architecture",
      tag: "CODE",
      iconKey: "code",
    },
    {
      title: "Artificial Intelligence",
      subtitle: "Exploring LLM workflows, APIs, and intelligent tools",
      tag: "AI LAB",
      iconKey: "sparkles",
    },
    {
      title: "Video Editing",
      subtitle: "Cinematic pacing, visual rhythm, and story framing",
      tag: "MOTION",
      iconKey: "film",
    },
    {
      title: "Gaming",
      subtitle: "Competitive gaming ecosystems & community media",
      tag: "ARENA",
      iconKey: "gamepad",
    },
    {
      title: "Creative Technology",
      subtitle: "Blending aesthetics, motion, and interactive code",
      tag: "CRAFT",
      iconKey: "cpu",
    },
    {
      title: "Digital Projects",
      subtitle: "Turning ambitious product concepts into prototypes",
      tag: "BUILD",
      iconKey: "layers",
    },
    {
      title: "Ethical Cybersecurity Learning",
      subtitle: "Understanding system security & safe digital practices",
      tag: "SECURITY",
      iconKey: "shield",
    },
  ] satisfies InterestItem[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "FRONTEND",
    eyebrow: "01 / INTERFACE CRAFT",
    layerBadge: "CLIENT LAYER",
    description:
      "Building responsive, tactile, motion-driven web experiences with visual clarity.",
    items: [
      {
        name: "HTML",
        code: "HTM",
        layer: "MARKUP",
        focusLabel: "Semantic Structure",
        summary: "Accessible landmarks, clean document hierarchy, and SEO-friendly markup.",
        stageTag: "CORE STACK",
        signalPattern: [0.55, 0.85, 0.72, 0.95, 0.68],
      },
      {
        name: "CSS",
        code: "CSS",
        layer: "STYLING",
        focusLabel: "Layout & Motion Styling",
        summary: "Grid/Flexbox systems, glass layers, custom properties, and keyframe polish.",
        stageTag: "CORE STACK",
        signalPattern: [0.7, 0.92, 0.8, 0.65, 0.9],
      },
      {
        name: "JavaScript",
        code: "JS",
        layer: "INTERACTION",
        focusLabel: "Interactive Logic",
        summary: "DOM manipulation, event choreography, async flows, and browser APIs.",
        stageTag: "CORE STACK",
        signalPattern: [0.62, 0.78, 0.94, 0.82, 0.74],
      },
      {
        name: "Responsive Web Design",
        code: "RWD",
        layer: "ADAPTIVE",
        focusLabel: "Multi-Device Precision",
        summary: "Fluid typography and adaptive breakpoints from mobile phones to widescreens.",
        stageTag: "CORE STACK",
        signalPattern: [0.8, 0.66, 0.88, 0.92, 0.72],
      },
      {
        name: "UI/UX Fundamentals",
        code: "UX",
        layer: "SYSTEMS",
        focusLabel: "Hierarchy & Flow",
        summary: "Clear visual contrast, intentional spacing, and friction-free user journeys.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.68, 0.9, 0.76, 0.84, 0.95],
      },
    ],
  },
  {
    id: "backend",
    label: "BACKEND AND PROGRAMMING",
    eyebrow: "02 / SYSTEMS & LOGIC",
    layerBadge: "SERVER & DATA",
    description:
      "Exploring server logic, data modeling, and connected application workflows.",
    items: [
      {
        name: "Python",
        code: "PY",
        layer: "SCRIPTING",
        focusLabel: "Scripting & Automation",
        summary: "Clean utility scripting, workflow automation, and AI experimentation.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.75, 0.9, 0.68, 0.86, 0.8],
      },
      {
        name: "JavaScript",
        code: "ES",
        layer: "RUNTIME",
        focusLabel: "Runtime & Async Flow",
        summary: "Full-stack fetch pipelines, API handlers, and modular logic across app routes.",
        stageTag: "CORE STACK",
        signalPattern: [0.68, 0.84, 0.92, 0.74, 0.88],
      },
      {
        name: "Backend Development",
        code: "SRV",
        layer: "ARCHITECTURE",
        focusLabel: "Application Architecture",
        summary: "Request validation, route handlers, auth flows, and service boundaries.",
        stageTag: "EXPLORING",
        signalPattern: [0.6, 0.78, 0.85, 0.72, 0.9],
      },
      {
        name: "API Integration",
        code: "API",
        layer: "REST / JSON",
        focusLabel: "Connected Services",
        summary: "Integrating external REST endpoints, webhooks, and AI model interfaces.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.82, 0.72, 0.94, 0.8, 0.76],
      },
      {
        name: "Database Fundamentals",
        code: "DB",
        layer: "PERSISTENCE",
        focusLabel: "Structured Persistence",
        summary: "Relational tables, user records, and structured query concepts.",
        stageTag: "EXPLORING",
        signalPattern: [0.66, 0.82, 0.74, 0.88, 0.7],
      },
    ],
  },
  {
    id: "tools",
    label: "TOOLS AND PLATFORMS",
    eyebrow: "03 / ENVIRONMENT & WORKFLOW",
    layerBadge: "DEV INFRASTRUCTURE",
    description:
      "Modern developer tooling, version control, cloud platforms, and mobile terminals.",
    items: [
      {
        name: "Git",
        code: "GIT",
        layer: "VERSIONING",
        focusLabel: "Version Tracking",
        summary: "Branching, clean commit history, and safe repository workflows.",
        stageTag: "CORE STACK",
        signalPattern: [0.72, 0.88, 0.78, 0.92, 0.7],
      },
      {
        name: "GitHub",
        code: "GH",
        layer: "HOSTING",
        focusLabel: "Code Hosting & Flow",
        summary: "Remote repository management, version backups, and project collaboration.",
        stageTag: "CORE STACK",
        signalPattern: [0.84, 0.74, 0.9, 0.8, 0.86],
      },
      {
        name: "VS Code",
        code: "VSC",
        layer: "WORKSPACE",
        focusLabel: "Primary Workspace",
        summary: "Daily coding environment with linting, TypeScript checks, and extensions.",
        stageTag: "CORE STACK",
        signalPattern: [0.9, 0.82, 0.94, 0.78, 0.88],
      },
      {
        name: "Firebase",
        code: "FB",
        layer: "CLOUD BAAS",
        focusLabel: "Realtime & Auth Exploration",
        summary: "Authentication flows, cloud storage, and app prototyping concepts.",
        stageTag: "EXPLORING",
        signalPattern: [0.68, 0.86, 0.74, 0.9, 0.72],
      },
      {
        name: "Supabase",
        code: "SB",
        layer: "POSTGRES",
        focusLabel: "Postgres & Backend Platform",
        summary: "Exploring SQL-backed auth, tables, and serverless application APIs.",
        stageTag: "EXPLORING",
        signalPattern: [0.76, 0.9, 0.82, 0.7, 0.88],
      },
      {
        name: "Vercel",
        code: "VCL",
        layer: "DEPLOYMENT",
        focusLabel: "Web Deployment Platform",
        summary: "Fast preview builds and modern Next.js production hosting.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.82, 0.76, 0.92, 0.86, 0.78],
      },
      {
        name: "Termux",
        code: "TMX",
        layer: "SHELL CLI",
        focusLabel: "Mobile Linux Environment",
        summary: "Running terminal utilities, Git, and CLI tooling directly on Android.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.7, 0.84, 0.76, 0.88, 0.92],
      },
    ],
  },
  {
    id: "ai-creative",
    label: "AI AND CREATIVE TECHNOLOGY",
    eyebrow: "04 / INTELLIGENCE & MEDIA",
    layerBadge: "INTELLIGENCE & MEDIA",
    description:
      "Combining generative AI workflows, prompt craft, and cinematic visual editing.",
    items: [
      {
        name: "AI Tools",
        code: "AI",
        layer: "WORKFLOW",
        focusLabel: "Applied Productivity",
        summary: "Leveraging modern AI copilots to prototype, debug, and accelerate builds.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.86, 0.74, 0.94, 0.88, 0.82],
      },
      {
        name: "Gemini API",
        code: "GEM",
        layer: "GEN AI SDK",
        focusLabel: "AI Integration Exploration",
        summary: "Building intelligent conversational features and assistant concept prototypes.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.78, 0.92, 0.84, 0.95, 0.76],
      },
      {
        name: "AI Assistant Concepts",
        code: "BOT",
        layer: "ASSISTANT",
        focusLabel: "Conversational Design",
        summary: "Designing context-aware personal assistant workflows like Liza AI.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.84, 0.88, 0.74, 0.9, 0.86],
      },
      {
        name: "Prompt Engineering",
        code: "PRM",
        layer: "REASONING",
        focusLabel: "Structured Reasoning",
        summary: "Crafting clear system instructions, schemas, and reliable model outputs.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.88, 0.78, 0.92, 0.82, 0.9],
      },
      {
        name: "Video Editing",
        code: "VID",
        layer: "POST MEDIA",
        focusLabel: "Visual Storytelling",
        summary: "Pacing cuts, kinetic typography, gaming edits, and motion composition.",
        stageTag: "CORE STACK",
        signalPattern: [0.8, 0.94, 0.76, 0.86, 0.9],
      },
      {
        name: "Creative Design",
        code: "DES",
        layer: "AESTHETICS",
        focusLabel: "Digital Aesthetics",
        summary: "Editorial grids, bold contrast palettes, and cohesive visual identity.",
        stageTag: "ACTIVE FOCUS",
        signalPattern: [0.74, 0.88, 0.92, 0.8, 0.94],
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rawat-liza-ai",
    number: "01",
    title: "RAWAT AI / LIZA AI",
    category: "ARTIFICIAL INTELLIGENCE CONCEPT",
    status: "CONCEPT ARCHITECTURE",
    shortDescription:
      "An AI personal assistant concept designed around intelligent interaction, AI integrations, and a personalized assistant experience.",
    fullVision:
      "RAWAT AI / LIZA AI explores how a sleek, personality-driven personal assistant can unify natural conversation, task guidance, and Gemini-powered intelligent workflows inside a minimalist dark interface.",
    highlights: [
      "Personalized conversational assistant interaction model",
      "Modular API integration layer for AI responses and context",
      "Focused dark-mode command center interface concept",
    ],
    tags: ["AI Assistant Concept", "Gemini API", "Python", "UI/UX"],
    previewVariant: "ai-assistant",
    accentHex: "#FF2A2A",
  },
  {
    id: "broken-star-ff-esports",
    number: "02",
    title: "BROKEN STAR FF ESPORTS",
    category: "ESPORTS PLATFORM CONCEPT",
    status: "CONCEPT ARCHITECTURE",
    shortDescription:
      "A Free Fire esports tournament platform concept featuring tournament management, player registration, user accounts, wallet/fund management concepts, and an admin dashboard.",
    fullVision:
      "Designed for competitive Free Fire communities, Broken Star FF Esports maps out an end-to-end tournament hub uniting squad registration, room scheduling, player account flows, wallet/fund tracking concepts, and admin oversight.",
    highlights: [
      "Tournament bracket, match room, and registration flow concepts",
      "Player account structure and wallet/fund ledger architecture",
      "Dedicated administrator dashboard for event operations",
    ],
    tags: ["Esports Concept", "Web Platform", "Database Design", "Admin UI"],
    previewVariant: "esports-arena",
    accentHex: "#FFFFFF",
  },
  {
    id: "rawat-card-store",
    number: "03",
    title: "RAWAT CARD STORE",
    category: "DIGITAL COMMERCE CONCEPT",
    status: "CONCEPT ARCHITECTURE",
    shortDescription:
      "An online store concept with product listings, customer accounts, payment-related workflows, and administration features.",
    fullVision:
      "Rawat Card Store reimagines a fast, high-trust digital storefront with structured catalog browsing, clean customer account states, payment workflow modeling, and inventory management screens.",
    highlights: [
      "Structured product catalog with clean card visual hierarchy",
      "Customer account state and checkout workflow concepts",
      "Admin control panel architecture for store operations",
    ],
    tags: ["E-Commerce Concept", "Frontend UI", "API Workflows", "Admin Panel"],
    previewVariant: "card-store",
    accentHex: "#FF2A2A",
  },
  {
    id: "rawat-delivery",
    number: "04",
    title: "RAWAT DELIVERY",
    category: "LOGISTICS WORKFLOW CONCEPT",
    status: "CONCEPT ARCHITECTURE",
    shortDescription:
      "A delivery application concept focused on connecting customers and delivery workflows.",
    fullVision:
      "Rawat Delivery investigates clear, low-friction coordination between customers placing requests and delivery execution workflows through status timelines and clean mobile-first interfaces.",
    highlights: [
      "Customer request and dispatch status flow modeling",
      "Mobile-friendly route and order state interface concept",
      "Clean separation of customer and delivery views",
    ],
    tags: ["App Concept", "Workflow Design", "Responsive UI", "Backend Logic"],
    previewVariant: "delivery-hub",
    accentHex: "#FFFFFF",
  },
  {
    id: "music-studio",
    number: "05",
    title: "MUSIC STUDIO",
    category: "DIGITAL MEDIA & BRANDING CONCEPT",
    status: "CONCEPT ARCHITECTURE",
    shortDescription:
      "A creative music-related digital channel and branding concept.",
    fullVision:
      "Music Studio blends atmospheric dark visual identity, rhythmic motion design, and digital audio channel branding into a cohesive creative showcase concept.",
    highlights: [
      "Minimalist dark visual branding and typography direction",
      "Audio-reactive aesthetic inspired by studio soundboards",
      "Cohesive digital channel identity for media releases",
    ],
    tags: ["Brand Identity", "Creative Design", "Motion Concept", "Media"],
    previewVariant: "music-studio",
    accentHex: "#FFFFFF",
  },
  {
    id: "personal-portfolio",
    number: "06",
    title: "PERSONAL PORTFOLIO",
    category: "INTERACTIVE WEB EXPERIENCE",
    status: "LIVE EXPERIENCE",
    shortDescription:
      "This cinematic personal portfolio website itself — crafted with custom motion choreography, full-bleed video integration, and dark editorial architecture.",
    fullVision:
      "Built from the ground up with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP ScrollTrigger to turn a personal developer presence into an atmospheric, interactive digital experience.",
    highlights: [
      "Supplied full-screen video background with mobile optimization",
      "Scroll-linked parallax, magnetic interactions, and reduced-motion support",
      "Custom RAWAT geometric brand identity and modular architecture",
    ],
    tags: ["Next.js", "TypeScript", "Framer Motion", "GSAP", "Tailwind CSS"],
    previewVariant: "portfolio-cinema",
    accentHex: "#FF2A2A",
    liveAnchor: "#home",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: "01",
    phase: "FOUNDATION",
    title: "Learning programming fundamentals",
    description:
      "Building core logic, problem-solving discipline, and understanding how software systems think and operate.",
  },
  {
    step: "02",
    phase: "WEB CRAFT",
    title: "Exploring web development",
    description:
      "Diving into HTML, CSS, JavaScript, and responsive layout design to shape ideas directly in the browser.",
  },
  {
    step: "03",
    phase: "HANDS-ON CREATION",
    title: "Building personal projects",
    description:
      "Turning concepts into interactive interfaces, storefronts, tournament systems, and custom digital experiments.",
  },
  {
    step: "04",
    phase: "INTELLIGENCE",
    title: "Experimenting with AI tools",
    description:
      "Exploring Gemini API integrations, prompt engineering, and assistant workflows to augment digital products.",
  },
  {
    step: "05",
    phase: "SYSTEMS THINKING",
    title: "Developing digital platforms",
    description:
      "Connecting frontend experiences with backend fundamentals, APIs, databases, and structured platform architecture.",
  },
  {
    step: "06",
    phase: "MEDIA & MOTION",
    title: "Exploring creative technology",
    description:
      "Uniting video editing, gaming content, typography, and web animation into cohesive visual storytelling.",
  },
  {
    step: "07",
    phase: "CONTINUOUS EVOLUTION",
    title: "Continuously improving as a developer",
    description:
      "Refining craft through curiosity, consistent building, ethical security learning, and modern web standards.",
  },
];

export const CREATIVE_INTERESTS = [
  "Gaming content",
  "Free Fire",
  "Gaming videos",
  "Video editing",
  "Tech tutorials",
  "AI tools",
  "Coding tutorials",
  "Web development",
  "Digital experiments",
];

export const YOUTUBE_CHANNELS: YouTubeChannel[] = [
  {
    id: "broken-gaming-live",
    name: "BROKEN GAMING LIVE",
    handle: "@brokengaminglive1",
    focus: "GAMING STREAMS & CREATIVE VIDEO CONTENT",
    description:
      "Dedicated to live gaming sessions, interactive gameplay highlights, and immersive video storytelling.",
    url: "https://www.youtube.com/@brokengaminglive1",
  },
  {
    id: "broken-star-ff",
    name: "BROKEN STAR FF",
    handle: "@brokenstarff",
    focus: "FREE FIRE HIGHLIGHTS & ESPORTS MEDIA",
    description:
      "Focused on Free Fire gameplay edits, competitive moments, and community-driven gaming videos.",
    url: "https://www.youtube.com/@brokenstarff",
  },
];
