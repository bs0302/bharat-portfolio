export type ProjectLink = { label: string; href?: string };
export type EngineeringDecision = { title: string; description: string };
export type CaseStudy = {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  problem: string[];
  solution: string;
  architecture: string[];
  technology: string[];
  features: string[];
  performance: string[];
  security: string[];
  deployment: string;
  learnings: EngineeringDecision[];
  tags: string[];
  links: { live: ProjectLink; github: ProjectLink };
};
export const projectsIntro = {
  eyebrow: "SELECTED WORK",
  heading: "Real projects built to solve real-world problems.",
  description:
    "These projects demonstrate modern software engineering practices, scalable backend development, clean UI implementation and production-ready architecture.",
};
export const caseStudies: CaseStudy[] = [
  {
    id: "disha-educare",
    index: "01",
    name: "Disha Educare",
    category: "Education Consultancy Platform",
    description:
      "A production-ready web platform built to simplify student admissions, counselling and lead management.",
    problem: [
      "Fragmented admission processes caused data loss and poor student experiences.",
      "Consultants lacked a centralized dashboard to track leads and manage counseling workflows.",
    ],
    solution:
      "Architected a full-stack CRM platform, enabling seamless lead tracking, secure student portals, and automated admission pipelines.",
    architecture: [
      "React frontend with centralized state and modular components",
      "Express REST API designed around resource-oriented endpoints",
      "MongoDB persistence for structured lead and CRM data",
    ],
    technology: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "Authentication",
      "Lead Management",
      "Admin Dashboard",
      "Admission Forms",
      "Analytics",
      "Responsive UI",
    ],
    performance: [
      "Optimized database queries for fast dashboard rendering",
      "Lazy-loaded frontend components for improved initial load time",
    ],
    security: ["JWT", "Validation", "Protected Routes"],
    deployment: "Production Deployment",
    learnings: [
      {
        title: "API Architecture",
        description:
          "Structured predictable, versioned REST endpoints to cleanly decouple client state from database models.",
      },
      {
        title: "State Management",
        description:
          "Engineered centralized state handling to ensure complex multi-step admission forms remain performant with zero layout shift.",
      },
    ],
    tags: [
      "Production Ready",
      "Full Stack",
      "REST APIs",
      "JWT",
      "MongoDB",
      "Responsive",
      "Clean Architecture",
    ],
    links: {
      live: { label: "Live Demo", href: "https://www.dishaeducare.institute/" },
      github: {
        label: "GitHub Repository",
        href: "https://github.com/bs0302/disha-educare",
      },
    },
  },
  {
    id: "nestify",
    index: "02",
    name: "Nestify",
    category: "Property Rental Platform",
    description:
      "A modern property rental platform inspired by real-world booking systems.",
    problem: [
      "Fragmented property discovery made finding rentals tedious.",
      "Existing platforms lacked intuitive, multi-parameter search capabilities.",
    ],
    solution:
      "Developed a high-performance rental marketplace featuring advanced geospatial filtering, secure role-based booking, and seamless authentication.",
    architecture: [
      "Search-first frontend experience with complex filtering",
      "Express backend handling concurrent booking logic",
      "MongoDB data model for relational-style property and user records",
    ],
    technology: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    features: [
      "Listings",
      "Search",
      "Filtering",
      "Booking",
      "Authentication",
      "Role Management",
      "Responsive UI",
    ],
    performance: [
      "Efficient aggregation pipelines for filtering search results",
      "Client-side caching for frequent property queries",
    ],
    security: ["Protected Routes", "Authentication"],
    deployment: "Production Deployment",
    learnings: [
      {
        title: "Database Design",
        description:
          "Modeled complex relationships between users, bookings, and properties using MongoDB references.",
      },
      {
        title: "Authentication Strategy",
        description:
          "Secured multi-role access via JWT, ensuring distinct capabilities for renters vs. owners.",
      },
    ],
    tags: [
      "Full Stack",
      "REST APIs",
      "JWT",
      "MongoDB",
      "Responsive",
      "Scalable",
      "Backend Focus",
    ],
    links: {
      live: { label: "Not Available", href: undefined },
      github: {
        label: "GitHub Repository",
        href: "https://github.com/bs0302/Nestify",
      },
    },
  },
];
