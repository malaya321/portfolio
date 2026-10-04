// =============================================================
//  EDIT YOUR PORTFOLIO CONTENT HERE
//  This is the single source of truth for the whole site.
//  Replace the placeholder links (marked TODO) with real URLs.
// =============================================================

export const profile = {
  name: "Malaya Ranjan Dalabehera",
  role: "React Native & Java Spring Boot Developer",
  // Rotates under your name in the hero (any number of items works).
  roles: ["React Native Developer", "Java Spring Boot Developer", "React.js · MySQL · REST APIs"],
  tagline: "Mobile apps on the front, Spring Boot on the back",
  // Canonical URL of the deployed site — used for SEO, Open Graph and the sitemap.
  siteUrl: "https://malaya-portfolio-sage.vercel.app",
  intro:
    "Full-stack engineer with 4+ years shipping production systems end to end — React Native and React.js on the front, Java Spring Boot and MySQL on the back. Travel, fintech, e-commerce, logistics and government platforms, from the first screen to the last REST endpoint.",
  experience: "4+ Years Experience",
  location: "Bhubaneswar, Odisha, India",
  coords: "20.2961° N · 85.8245° E",
  // Labels that orbit your photo in the hero.
  orbit: ["React Native", "Spring Boot", "React.js", "MySQL"],
  // ---- Contact (leave a field empty to hide its link) ----
  email: "ranjanmalayatwo000@gmail.com",
  phone: "+91 83277 01503",
  linkedin: "https://www.linkedin.com/in/malaya-ranjan-dalabehera-b18b9b1b0/",
  github: "https://github.com/malaya321",
  resumeUrl: "", // optional — copy your resume PDF into /public and set this to "/Resume.pdf"
};

export const about = {
  summary:
    "I'm a full-stack developer who owns the whole feature: the React Native or React.js screen the user touches, the Java Spring Boot service behind it, and the MySQL schema underneath. Over 4+ years I've built and shipped cross-platform mobile apps on both stores, admin and operations dashboards in React.js, and REST backends with Spring Boot, Spring Security, JPA/Hibernate and MySQL/PostgreSQL. Along the way I've cut page-load times by 50%, pushed test coverage past 85% and shortened release cycles by 20%. More recently I've added LLM features — an AI shipment-intake assistant and RAG-based document Q&A — on top of that same stack. I care about clean code, clear APIs and shipping reliable software with cross-functional teams.",
  // Each tile counts up to `value` when it scrolls into view.
  highlights: [
    { value: 4, suffix: "+", label: "Years building" },
    { value: 8, suffix: "+", label: "Apps & platforms shipped" },
    { value: 50, suffix: "%", label: "Page-load time cut" },
    { value: 85, suffix: "%+", label: "Test coverage" },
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
      "Built and shipped cross-platform React Native apps for travel, fintech, e-commerce and warehouse operations — published on Google Play and the App Store — with payments, maps, push notifications (FCM) and secure JWT/OAuth auth.",
      "Designed and developed REST backends in Java Spring Boot (Spring Security, JPA/Hibernate) on MySQL and PostgreSQL, including the multi-carrier shipping platform MultiShip and warehouse APIs consumed by mobile and web clients.",
      "Built admin and operations dashboards in React.js — role-based access, data grids, reporting and exports — for logistics and government audit systems.",
      "Diagnosed and resolved complex React Native, React.js and UI/CSS performance issues, reducing page load time by 50% and improving user experience.",
      "Optimized state management using React Hooks and Context API, reducing boilerplate by 30% and improving maintainability by 25%.",
      "Integrated third-party and carrier APIs, payment gateways and WMS systems for seamless data flow across mobile, web and backend services.",
      "Collaborated with project managers and QA to define and deliver milestones, improving release timelines by 20%; achieved 85%+ test coverage on key components with Jest and React Testing Library.",
      "Added LLM-powered features on the existing Spring Boot stack: a conversational shipment-intake assistant and RAG-based document Q&A using OpenAI/Gemini, embeddings and vector search.",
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
    title: "Mobile & Frontend",
    items: [
      "React Native",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux / Redux Toolkit",
      "Context API & Hooks",
      "Material UI",
      "Tailwind CSS",
      "HTML / SCSS",
    ],
  },
  {
    title: "Backend (Java)",
    items: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA / Hibernate",
      "RESTful API design",
      "Maven",
      "Node.js / Express",
    ],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "Oracle (WMS integration)", "Query optimisation", "Schema design"],
  },
  {
    title: "Integrations",
    items: ["Payment gateways", "Carrier & shipping APIs", "Maps & Location APIs", "Firebase / FCM push", "JWT & OAuth 2.0"],
  },
  {
    title: "AI & Automation",
    items: ["LLM apps (OpenAI, Gemini)", "RAG & vector search", "n8n workflows", "Prompt engineering"],
  },
  {
    title: "Tooling & Delivery",
    items: [
      "Git / Bitbucket",
      "CI/CD (Jenkins)",
      "AWS",
      "NGINX",
      "Jest & React Testing Library",
      "Postman",
      "SonarCloud",
      "Jira",
      "Android Studio / Xcode",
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
    name: "MultiShip",
    description:
      "Multi-carrier shipping platform for a US fulfilment company: Java Spring Boot services on PostgreSQL with a React.js operations console. Covers manual and bulk shipment creation, carrier rate shopping and label generation, address and postcode validation, tracking, and a two-way integration with the Oracle warehouse management system. Later extended with an LLM-powered intake assistant that turns a plain-English request into a structured shipment.",
    category: "Logistics · Full-stack",
    tech: ["Java Spring Boot", "React.js", "PostgreSQL", "Carrier APIs", "Oracle WMS"],
    web: "#", // TODO: optional live link
    hue: 186,
  },
  {
    name: "Thoroughbred PickPack",
    description:
      "Handheld pick-and-pack app for warehouse floor staff: barcode scanning, wave-based picking, bin and inventory lookups and packing confirmation in React Native, backed by Java Spring Boot APIs on MySQL so pickers, packers and supervisors all see the same live state.",
    category: "Warehouse Management",
    tech: ["React Native", "Java Spring Boot", "MySQL", "Barcode scanning", "REST APIs"],
    hue: 35,
  },
  {
    name: "Book Odisha",
    description:
      "Mobile app for the Govt. of Odisha covering hotel booking, car rentals and travel-package management, with vendor-side tools for managing listings and bookings. React Native front end over a Laravel REST API and MySQL, with payment-gateway and maps integration.",
    category: "Travel & Booking · Government",
    tech: ["React Native", "Laravel", "MySQL", "Payment Integrations", "Maps"],
    playStore: "#", // TODO
    appStore: "#", // TODO
    hue: 160,
  },
  {
    name: "IPAMS",
    description:
      "Internal Police Audit Management System for Odisha Police — digitises the full audit lifecycle: scheduling inspections, recording observations, tracking compliance and closure, with role-based dashboards for auditors and unit heads and one-click report generation. React.js front end over REST APIs.",
    category: "Audit Management · Web",
    tech: ["React.js", "REST APIs", "Role-based access", "Automated reports"],
    hue: 215,
  },
  {
    name: "Pratikara",
    description:
      "Cross-platform React Native app published on Google Play and the App Store, built around a clean, fast interface with push notifications and offline-tolerant API access, backed by a .NET REST API on PostgreSQL.",
    category: "Mobile App",
    tech: ["React Native", ".NET", "PostgreSQL", "Firebase", "REST APIs"],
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
