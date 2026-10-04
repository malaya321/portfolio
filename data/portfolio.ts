// =============================================================
//  EDIT YOUR PORTFOLIO CONTENT HERE
//  This is the single source of truth for the whole site.
//  Replace the placeholder links (marked TODO) with real URLs.
// =============================================================

export const profile = {
  name: "Malaya Ranjan Dalabehera",
  role: "React Native Developer",
  // Rotates under your name in the hero (any number of items works).
  roles: ["React Native Developer", "Generative AI & Automation", "AI Agents · RAG · n8n"],
  tagline: "Cross-platform apps, and the AI that runs inside them",
  // Canonical URL of the deployed site — used for SEO, Open Graph and the sitemap.
  siteUrl: "https://malaya-portfolio.vercel.app",
  intro:
    "React Native and React.js developer with 4+ years shipping cross-platform mobile and web apps — from travel and fintech to e-commerce. Now building the AI layer on top: agents, RAG systems and n8n automations.",
  experience: "4+ Years Experience",
  location: "Bhubaneswar, Odisha, India",
  coords: "20.2961° N · 85.8245° E",
  // Labels that orbit your photo in the hero.
  orbit: ["React Native", "AI Agents", "RAG", "n8n"],
  // ---- Contact (leave a field empty to hide its link) ----
  email: "ranjanmalayatwo000@gmail.com",
  phone: "+91 83277 01503",
  linkedin: "https://www.linkedin.com/in/malaya-ranjan-dalabehera-b18b9b1b0/",
  github: "https://github.com/malaya321",
  resumeUrl: "", // optional — copy your resume PDF into /public and set this to "/Resume.pdf"
};

export const about = {
  summary:
    "I'm a React Native and React.js developer with 4+ years building responsive, cross-platform mobile and web applications — and I'm now extending that work into Generative AI: AI agents, RAG systems, and workflow automation with n8n. I'm comfortable across RESTful API development, system integration and scalable architecture, and I build LLM apps with OpenAI and Gemini. Along the way I've cut page-load times by 50%, pushed test coverage past 85% and shortened release cycles by 20%. I care about clean code, real problem-solving, and shipping high-quality experiences with cross-functional teams.",
  // Each tile counts up to `value` when it scrolls into view.
  highlights: [
    { value: 4, suffix: "+", label: "Years building" },
    { value: 50, suffix: "%", label: "Page-load time cut" },
    { value: 85, suffix: "%+", label: "Test coverage" },
    { value: 20, suffix: "%", label: "Faster releases" },
  ],
};

export const experience = [
  {
    company: "Suyog Computech Pvt. Ltd.",
    role: "Associate Software Engineer",
    period: "Apr 2022 — Present",
    location: "Bhubaneswar, Odisha",
    // Figures like "20%" are highlighted automatically.
    points: [
      "Built an AI-powered shipment intake assistant on the company's shipping platform — a conversational LLM flow that turns natural-language input into a structured shipment, with postcode-to-city lookup and product (HS-code) enrichment, integrated with existing Java/Spring REST APIs.",
      "Explored Generative AI and RAG to add document Q&A and automation features, using OpenAI/Gemini, embeddings, and vector search.",
      "Collaborated with project managers to define and deliver front-end milestones, improving release timelines by 20%.",
      "Diagnosed and resolved complex React Native, React.js, and UI/CSS performance issues, reducing page load time by 50% and improving user experience.",
      "Optimized state management using React Hooks and Context API, reducing boilerplate by 30% and improving maintainability by 25%.",
      "Integrated RESTful APIs and third-party libraries for seamless data flow across mobile and web platforms.",
      "Enhanced engagement via push notifications (FCM) and in-app messaging; implemented secure auth with JWT and OAuth.",
      "Achieved 85%+ test coverage on key components with Jest and React Testing Library.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Application",
    school: "Trident Academy of Technology",
    period: "Dec 2020 — Dec 2022",
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "AI / GenAI",
    items: [
      "Generative AI",
      "RAG",
      "AI Agents",
      "LLM apps (OpenAI, Gemini)",
      "n8n automation",
      "Prompt Engineering",
      "LangChain.js",
      "Vector DBs (pgvector / Supabase)",
      "Python",
    ],
  },
  {
    title: "Frontend / Mobile",
    items: [
      "React Native",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Redux Toolkit",
      "HTML",
      "SCSS",
      "Material UI",
      "Tailwind CSS",
      "WebRTC",
    ],
  },
  {
    title: "Backend / Data",
    items: ["Node.js", "RESTful APIs", "Express", "MySQL", "Data Structures", "Design Patterns"],
  },
  {
    title: "Integrations",
    items: ["Payment gateways", "Maps & Location APIs", "Firebase / FCM push", "JWT & OAuth"],
  },
  {
    title: "Cloud / DevOps",
    items: ["AWS", "NGINX", "CI/CD (Jenkins)"],
  },
  {
    title: "Testing & Tools",
    items: [
      "Jest",
      "React Testing Library",
      "Postman",
      "VS Code",
      "Android Studio",
      "Xcode",
      "Jira",
      "Bitbucket",
      "SonarCloud",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  category: string;
  tech: string[];
  playStore?: string; // TODO: replace "#" with real Play Store URL
  appStore?: string; // TODO: replace "#" with real App Store URL
  web?: string; // optional live web link
  hue: number; // 0–360: the colour of the card's glow
};

// The first project is shown as the large featured card.
export const projects: Project[] = [
  {
    name: "Ship AI",
    description:
      "AI-powered shipping platform with a Java Spring Boot backend and a React.js frontend, featuring a conversational AI shipment-intake assistant. Uses a RAG structure (embeddings + vector search) for grounded responses, turns natural-language input into a structured shipment, resolves postcodes to cities, and enriches product details (HS code, category) before connecting to carrier APIs for rates and booking.",
    category: "AI · Shipping Platform",
    tech: ["React.js", "Java Spring Boot", "Generative AI", "RAG"],
    web: "#", // TODO: optional live link
    hue: 186,
  },
  {
    name: "Lead Generation Automation",
    description:
      "Automated lead-generation pipeline built with n8n: captures leads from forms and inboxes, enriches them with company data, scores and qualifies them with an LLM, then routes each one to the right place (CRM, email sequence or sheet) — running 24/7 with no manual effort.",
    category: "AI Automation",
    tech: ["n8n", "OpenAI", "Webhooks", "CRM integration"],
    hue: 265,
  },
  {
    name: "Book Odisha",
    description:
      "Mobile app for the Govt. of Odisha covering hotel booking, car rentals, and travel-package management, with vendor-support features for seamless service management.",
    category: "Travel & Booking",
    tech: ["React Native", "Node.js", "REST APIs", "Payment Integrations", "Maps"],
    playStore: "#", // TODO
    appStore: "#", // TODO
    hue: 160,
  },
  {
    name: "Thoroughbred PickPack",
    description:
      "Handheld pick-and-pack app for a US fulfilment warehouse: barcode scanning, wave-based picking, bin and inventory lookups, and packing confirmation — all synced in real time with the warehouse management backend so floor staff and supervisors see the same state.",
    category: "Warehouse Management",
    tech: ["React Native", "Barcode scanning", "Real-time sync", "REST APIs"],
    hue: 35,
  },
  {
    name: "Sakhi Dreamlooms",
    description:
      "E-commerce app for handloom sarees from Odisha's weavers: rich product catalogue with weave, fabric and price filters, wishlists, secure payment-gateway checkout and order tracking.",
    category: "E-commerce",
    tech: ["React Native", "Payment Integrations"],
    hue: 325,
  },
  {
    name: "IPAMS",
    description:
      "Internal Police Audit Management System for Odisha Police — digitises the full audit lifecycle: scheduling inspections, recording observations, tracking compliance and closure, with role-based dashboards for auditors and unit heads and one-click report generation.",
    category: "Audit Management · Web",
    tech: ["React.js", "Role-based access", "Automated reports"],
    hue: 215,
  },
  {
    name: "Pratikara",
    description:
      "Cross-platform React Native app published on Google Play and the App Store, built around a clean, fast interface with Firebase-backed real-time data, push notifications and offline-tolerant API access.",
    category: "Mobile App",
    tech: ["React Native", "Firebase", "REST APIs"],
    playStore: "#", // TODO
    appStore: "#", // TODO
    hue: 140,
  },
  {
    name: "Digital Hundi - SAMARPAN",
    description:
      "A React Native app enabling secure digital contributions, with integrated payments and a frictionless donation flow across iOS and Android.",
    category: "Fintech",
    tech: ["React Native", "Payment Integrations", "Firebase"],
    playStore: "#", // TODO
    appStore: "#", // TODO
    hue: 350,
  },
  {
    name: "Abhushan",
    description:
      "A jewellery e-commerce app built in React Native, featuring rich product catalogs, a polished shopping UI, and smooth checkout.",
    category: "Jewellery · E-commerce",
    tech: ["React Native", "Node.js", "Payment Integrations"],
    playStore: "#", // TODO
    appStore: "#", // TODO
    hue: 285,
  },
];
