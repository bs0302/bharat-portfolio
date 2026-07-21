import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  Repeat,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
export type Experience = {
  role: string;
  company: string;
  responsibilities: string[];
  icon: LucideIcon;
};
export type Education = { degree: string; icon: LucideIcon };
export type Certification = { title: string; issuer: string; icon: LucideIcon };
export type Learning = { title: string; icon: LucideIcon };
export const credibilityIntro = {
  eyebrow: "PROFESSIONAL JOURNEY",
  heading: "Always learning. Always building.",
  description:
    "My journey is driven by continuous learning, production-focused development, and a strong interest in backend engineering, scalable software, and AI-assisted workflows.",
};
export const experiences: Experience[] = [
  {
    role: "Freelance Full Stack Developer",
    company: "Disha Educare",
    icon: Briefcase,
    responsibilities: [
      "Architected and deployed a full-stack CRM platform from scratch using the MERN stack.",
      "Designed a secure RESTful API handling authentication, lead management, and user roles.",
      "Built a responsive React dashboard for consultants to track admissions in real-time.",
      "Optimized MongoDB aggregation pipelines, reducing data retrieval times for complex queries.",
    ],
  },
];
export const educations: Education[] = [
  { degree: "Bachelor of Computer Science", icon: GraduationCap },
  { degree: "Master of Computer Applications", icon: BookOpen },
];
export const currentLearnings: Learning[] = [
  { title: "Advanced FastAPI", icon: Code2 },
  { title: "AI Agents", icon: ShieldCheck },
  { title: "System Design", icon: Layers },
  { title: "Cloud Deployment", icon: Rocket },
  { title: "Prompt Engineering", icon: Repeat },
];
export const certifications: Certification[] = [
  { title: "Programming in Java", issuer: "NPTEL Gold", icon: Award },
  { title: "Java", issuer: "HackerRank", icon: Award },
  { title: "Python", issuer: "HackerRank", icon: Award },
  { title: "C", issuer: "HackerRank", icon: Award },
];
export const availability = {
  status: "Available for new opportunities",
  roles: [
    "Full-Time Roles",
    "Backend Development",
    "Python Development",
    "FastAPI Development",
    "Freelance Projects",
    "Open Source Collaboration",
  ],
};
