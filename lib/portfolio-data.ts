export const SITE_URL = "https://manavparmar-portfolio.vercel.app";

export const PERSON_INFO = {
  name: "Manav Parmar",
  jobTitle: "Backend Developer",
  alternateTitle: "Backend Developer & Full-Stack Engineer",
  email: "manavparmar43@gmail.com",
  phone: "+91-9662771526",
  phoneDisplay: "+91 9662771526",
  location: "Gujarat, India",
  education: "MCA — Gujarat University",
  currentCompany: "RiseoTech",
  experienceYears: "4+",
  linkedin: "https://linkedin.com/in/manav-parmar-a61aa41aa",
  github: "https://github.com/manavparmar43",
  website: SITE_URL,
  resumeUrl:
    "https://drive.google.com/file/d/13sfU6cCmb5oJltj-BwRjxhW6zeJciI5x/view?usp=drive_link",
  shortBio:
    "Backend Developer in Gujarat, India with 4+ years of experience building scalable REST APIs, distributed backend systems, full-stack web apps, and AI/RAG pipelines using Python, Django, FastAPI, and Node.js.",
};

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  featured: boolean;
  company: string;
  problemSolved: string;
  contribution: string;
  description: string;
  tech: string[];
  color: string;
  border: string;
  accent: string;
  badgeBg: string;
  features: string[];
  availabilityLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "hrms-crm-dov",
    name: "HRMS / CRM / DOV",
    tagline: "Enterprise SaaS Suite",
    featured: true,
    company: "RiseoTech",
    problemSolved:
      "Organizations needed a unified enterprise suite combining HR operations, customer relationship tracking, and centralized authentication without fragmented user permissions across tools.",
    contribution:
      "Engineered the full MERN-stack SaaS suite, architected DOV as the central RBAC authentication and authorization gateway, built a shared React component library, and optimized MongoDB indexing for high-throughput queries.",
    description:
      "A comprehensive enterprise SaaS platform with three integrated modules: DOV (central auth gateway), HRMS (HR management), and CRM (customer relationship management).",
    tech: ["Node.js", "React.js", "MongoDB", "Express.js", "TypeScript", "RBAC", "JWT"],
    color: "from-cyan-500/15 to-blue-600/15",
    border: "border-cyan-500/25",
    accent: "text-cyan-400",
    badgeBg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
    features: [
      "DOV: Central auth hub with role-based access control across all modules",
      "HRMS: Employee onboarding, attendance tracking, payroll, and performance reviews",
      "CRM: Lead pipeline management, sales tracking, and follow-up reminder system",
      "Reusable React component library shared across all three products",
      "Optimized MongoDB queries with indexing for high-throughput operations",
    ],
    availabilityLabel: "Enterprise Production System (NDA)",
  },
  {
    slug: "ai-dental-insurance-system",
    name: "AI Dental Insurance System",
    tagline: "AI-Powered Phone Automation",
    featured: true,
    company: "RiseoTech",
    problemSolved:
      "Dental clinic staff spent significant manual hours on phone calls verifying patient insurance coverage and extracting policy details.",
    contribution:
      "Built the AI dental verification system using OpenAI, Gemini, and LangChain, designed RAG pipelines for context-aware insurance database Q&A, and implemented real-time call transcription and structured data extraction.",
    description:
      "An intelligent system that automates patient insurance verification via AI-driven phone calls. Eliminates manual staff calls using voice AI, RAG pipelines, and real-time data extraction.",
    tech: ["OpenAI", "LangChain", "RAG", "Python", "Gemini", "Node.js", "WebSocket"],
    color: "from-violet-500/15 to-purple-600/15",
    border: "border-violet-500/25",
    accent: "text-violet-400",
    badgeBg: "bg-violet-500/10 border-violet-500/20 text-violet-300",
    features: [
      "Automated insurance verification calls using AI voice agents (OpenAI)",
      "RAG pipeline for context-aware conversation with insurance databases",
      "Real-time transcription and structured data extraction from calls",
      "Gemini integration for multi-modal document processing",
      "Significant reduction in administrative staff workload",
    ],
    availabilityLabel: "Proprietary AI Product (NDA)",
  },
  {
    slug: "indlyurls-tata",
    name: "IndlyURLs",
    tagline: "TATA Production Platform",
    featured: true,
    company: "CitrusBug Technolabs",
    problemSolved:
      "Enterprise SMS campaigns and link-sharing workflows required a reliable, high-throughput URL shortener with abuse protection, analytics, and SMS gateway integration.",
    contribution:
      "Built the production URL shortening platform for TATA using React.js, FastAPI, and Django REST Framework, integrating SMS gateway delivery, rate limiting, API key management, and click analytics.",
    description:
      "A production-grade URL shortening platform built for TATA, with SMS gateway integration, analytics dashboard, and enterprise-level reliability.",
    tech: ["React.js", "FastAPI", "Django", "DRF", "PostgreSQL", "SMS Gateway"],
    color: "from-orange-500/15 to-yellow-500/15",
    border: "border-orange-500/25",
    accent: "text-orange-400",
    badgeBg: "bg-orange-500/10 border-orange-500/20 text-orange-300",
    features: [
      "High-throughput URL shortening with custom aliases and expiry support",
      "SMS gateway integration for link delivery and notification campaigns",
      "Analytics dashboard with click-tracking, geographic data, and device stats",
      "Enterprise-grade rate limiting, abuse detection, and API key management",
      "Deployed to production serving real TATA users",
    ],
    availabilityLabel: "Client Production Platform (TATA)",
  },
  {
    slug: "beenello",
    name: "Beenello",
    tagline: "E-Commerce Platform",
    featured: false,
    company: "SolGuruz LLP",
    problemSolved:
      "E-commerce operations needed a scalable backend supporting complex product variants, inventory tracking, fast full-text search, and reliable order processing.",
    contribution:
      "Developed the Django and DRF backend, designed REST APIs for catalog, cart, and order management, implemented PostgreSQL full-text search and Redis caching, and containerized deployments with Docker on AWS.",
    description:
      "A full-featured e-commerce backend platform with comprehensive product management, inventory control, and a powerful search and filtering system.",
    tech: ["Django", "DRF", "PostgreSQL", "Docker", "AWS", "Redis"],
    color: "from-green-500/15 to-emerald-600/15",
    border: "border-green-500/25",
    accent: "text-green-400",
    badgeBg: "bg-green-500/10 border-green-500/20 text-green-300",
    features: [
      "Full CRUD APIs for products, categories, variants, and inventory",
      "Advanced filtering, search, and sorting with PostgreSQL full-text search",
      "Cart, wishlist, order management, and payment integration",
      "Containerized with Docker and deployed on AWS EC2 with CI/CD",
      "Redis caching for high-traffic product listing endpoints",
    ],
    availabilityLabel: "Client Production Platform",
  },
  {
    slug: "honeydeck",
    name: "HoneyDeck",
    tagline: "REST API Backend",
    featured: false,
    company: "CitrusBug Technolabs",
    problemSolved:
      "The HoneyDeck platform required a performant, well-documented REST API layer capable of handling complex relational queries under load.",
    contribution:
      "Designed and implemented core Django/DRF REST API endpoints, optimized ORM queries using select_related and prefetch_related, added JWT/permission auth, and produced Swagger/OpenAPI documentation.",
    description:
      "Core REST API backend for the HoneyDeck platform, providing robust and performant API endpoints with optimized database interactions.",
    tech: ["Python", "Django", "DRF", "PostgreSQL", "REST API"],
    color: "from-pink-500/15 to-rose-600/15",
    border: "border-pink-500/25",
    accent: "text-pink-400",
    badgeBg: "bg-pink-500/10 border-pink-500/20 text-pink-300",
    features: [
      "Designed and implemented core platform REST API endpoints",
      "Optimized database queries with select_related and prefetch_related",
      "Implemented JWT authentication and permission-based authorization",
      "Comprehensive API documentation with Swagger/OpenAPI",
      "High performance under load with query optimization",
    ],
    availabilityLabel: "Client Production Backend",
  },
];

export const CURRENT_WORK = {
  name: "AI Calling & Real-Time Chat System",
  status: "In Active Development",
  description:
    "Enhancing the AI dental system with multi-turn conversation capabilities, real-time chat alongside AI phone agents, and a live dashboard for monitoring ongoing AI calls.",
  tech: ["Node.js", "WebSocket", "OpenAI", "LangChain", "React.js", "MongoDB"],
};

export const EXPERIENCES = [
  {
    company: "RiseoTech",
    initials: "RT",
    role: "Software Developer",
    duration: "Sep 2025 – Present",
    location: "Ahmedabad, India",
    type: "Full-time",
    color: "from-cyan-500 to-blue-600",
    borderColor: "border-cyan-500/30",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    dotColor: "bg-cyan-500",
    points: [
      "Engineered a full HRMS, CRM, and DOV enterprise SaaS suite using the MERN stack (MongoDB, Express.js, React.js, Node.js)",
      "Architected DOV as a central authentication and authorization gateway implementing role-based access control (RBAC) across the entire suite",
      "Built an AI dental system for automated patient insurance verification via phone calls using OpenAI, Gemini, and LangChain",
      "Designed and implemented RAG (Retrieval-Augmented Generation) pipelines for intelligent document Q&A and context-aware responses",
      "Delivered real-time chat functionality and AI-powered calling features integrated into the CRM platform",
      "Mentored a team of interns, conducting code reviews and establishing best practices for the engineering team",
    ],
    learned:
      "AI product development, RBAC architecture, RAG pipelines, real-time systems with WebSockets",
  },
  {
    company: "SolGuruz LLP",
    initials: "SG",
    role: "Python Developer",
    duration: "Jan 2024 – Aug 2025",
    location: "Ahmedabad, India",
    type: "Full-time",
    color: "from-violet-500 to-purple-600",
    borderColor: "border-violet-500/30",
    badgeColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    dotColor: "bg-violet-500",
    points: [
      "Developed Beenello, a full-featured e-commerce platform, using Django and Django REST Framework (DRF)",
      "Designed and optimized REST API architecture for product, inventory, cart, and order management modules",
      "Implemented advanced filtering, pagination, and full-text search capabilities to improve product discovery",
      "Containerized application with Docker and deployed to AWS (EC2, S3, RDS) with automated CI/CD pipelines",
      "Collaborated cross-functionally with frontend developers, designers, and project managers to deliver milestones on time",
    ],
    learned:
      "Scalable e-commerce architecture, Docker containerization, AWS deployment, CI/CD automation",
  },
  {
    company: "CitrusBug Technolabs",
    initials: "CB",
    role: "Software Developer",
    duration: "Jan 2022 – Dec 2023",
    location: "Ahmedabad, India",
    type: "Full-time",
    color: "from-orange-500 to-yellow-500",
    borderColor: "border-orange-500/30",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    dotColor: "bg-orange-500",
    points: [
      "Built and maintained multiple client projects using Django, DRF, Flask, and JavaScript across diverse industry domains",
      "Integrated payment gateways (Stripe, Razorpay), third-party APIs, and SMTP/email services into production systems",
      "Built IndlyURLs for TATA — a production URL shortening platform using React.js, FastAPI, and DRF with SMS gateway integration",
      "Developed HoneyDeck REST APIs with optimized database queries and comprehensive API documentation",
      "Gained deep experience in client communication, requirement gathering, and agile development cycles",
    ],
    learned:
      "Full project lifecycle, client collaboration, payment integrations, API design best practices",
  },
];

export function buildPersonSchema() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PERSON_INFO.name,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    email: `mailto:${PERSON_INFO.email}`,
    telephone: PERSON_INFO.phone,
    jobTitle: PERSON_INFO.jobTitle,
    description: PERSON_INFO.shortBio,
    worksFor: {
      "@type": "Organization",
      name: PERSON_INFO.currentCompany,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Gujarat University",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    sameAs: [PERSON_INFO.linkedin, PERSON_INFO.github],
    knowsAbout: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Artificial Intelligence",
      "LangChain",
      "Retrieval-Augmented Generation (RAG)",
      "Docker",
      "AWS",
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
    description:
      "Portfolio of Manav Parmar, a Backend Developer in Gujarat, India specializing in Python, Django, FastAPI, Node.js, Full-Stack Engineering, and AI/RAG pipelines.",
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProjectCreativeWorkSchemas() {
  return PROJECTS.map((project) => ({
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/projects#${project.slug}`,
    name: project.name,
    headline: `${project.name} — ${project.tagline}`,
    description: project.description,
    url: `${SITE_URL}/projects#${project.slug}`,
    creator: {
      "@id": `${SITE_URL}/#person`,
    },
    keywords: project.tech.join(", "),
  }));
}
