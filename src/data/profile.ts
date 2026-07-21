import type { NavItem, SocialLink } from "../types/profile";

export const profile = {
  name: "Bharat Gadekar",
  initials: "BG",
  location: "Nashik, Maharashtra",
  resumeHref: "/Bharat-Gadekar-Resume.txt",
  emailHref: "mailto:bharatgadekar144@gmail.com",
  roles: [
    "Full Stack Developer",
    "AI Agent Developer",
    "Python Developer",
    "React Developer",
    "Backend Developer",
  ],
  description:
    "I build AI agents, intelligent automation systems, and scalable web applications using React, TypeScript, Python, FastAPI, Node.js, and modern LLM technologies, creating reliable software that solves real business problems.",
  availability: "Available for Opportunities",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Tech", href: "#tech" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/bs0302", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bharatgadekar",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/thebharat_26",
    external: true,
  },
];
