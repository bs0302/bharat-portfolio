import {
  Blocks,
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  Repeat,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
export type PhilosophyCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};
export type StackCategory = { name: string; items: string[] };
export type ToolItem = { name: string; icon: LucideIcon };
export const aboutContent = {
  eyebrow: "ABOUT",
  heading:
    "Engineering software that is scalable, maintainable and built for real users.",
  summary:
    "I am a software engineer focused on building scalable, data-intensive web applications. With a strong foundation in backend architecture and modern frontend development, I bridge the gap between complex business logic and intuitive user experiences.",
};
export const philosophyCards: PhilosophyCard[] = [
  {
    title: "Clean Architecture",
    description:
      "Systems designed with clear boundaries and maintainable structures.",
    icon: Blocks,
  },
  {
    title: "Scalable Systems",
    description:
      "Backend services built to handle growth and complex data flows.",
    icon: Layers,
  },
  {
    title: "Performance First",
    description:
      "Optimized delivery from database queries to frontend rendering.",
    icon: Gauge,
  },
  {
    title: "Continuous Learning",
    description:
      "Constantly evolving with new paradigms, languages, and tools.",
    icon: BookOpen,
  },
  {
    title: "Maintainable Code",
    description:
      "Writing logic that is easy to test, scale, and hand off to future engineers.",
    icon: Code2,
  },
  {
    title: "Problem Solving",
    description:
      "Approaching challenges with analytical and structured thinking.",
    icon: ShieldCheck,
  },
];
export const currentFocusTags = [
  "React",
  "Node.js",
  "FastAPI",
  "Python",
  "TypeScript",
  "MongoDB",
  "REST APIs",
  "JWT",
  "Prompt Engineering",
  "Generative AI",
  "AI-Assisted Development",
  "OpenAI APIs",
];
export const techStack: StackCategory[] = [
  {
    name: "Backend Engineering",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    name: "Frontend Development",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  { name: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  {
    name: "Core Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java"],
  },
  { name: "Developer Tools", items: ["Git", "GitHub", "VS Code", "Postman"] },
];
export const aiWorkflow = {
  title: "Modern Development Workflow",
  description:
    "These tools do not replace engineering fundamentals; they accelerate research, productivity, debugging, and documentation.",
  tools: [
    { name: "OpenAI", icon: BrainCircuit },
    { name: "Cursor", icon: Terminal },
    { name: "Claude", icon: Sparkles },
    { name: "GitHub Copilot", icon: Code2 },
    { name: "Gemini", icon: BrainCircuit },
    { name: "Codex", icon: Terminal },
    { name: "Antigravity", icon: Sparkles },
    { name: "Prompt Engineering", icon: Repeat },
  ],
};
export const currentLearning = [
  {
    title: "Advanced FastAPI",
    description: "Deepening API architecture and Python backend patterns.",
    icon: Code2,
  },
  {
    title: "AI Agents",
    description: "Learning autonomous workflows for software operations.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud Deployment",
    description:
      "Improving deployment confidence and infrastructure knowledge.",
    icon: Cloud,
  },
  {
    title: "System Design",
    description:
      "Building stronger judgment around scalability and reliability.",
    icon: Layers,
  },
  {
    title: "RAG",
    description:
      "Exploring retrieval-augmented generation for AI applications.",
    icon: Database,
  },
  {
    title: "Vector Databases",
    description: "Studying embeddings, retrieval, and semantic search.",
    icon: Database,
  },
];
