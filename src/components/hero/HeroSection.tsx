import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { profile, socialLinks } from "../../data/profile";
import { Container } from "../common/Container";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { fadeUp, stagger, easeStandard, hoverTransition } from "../../lib/motion";
import { HeroOrbital } from "../hero/HeroOrbital";

/* ─── Brand SVG Icons (Lucide doesn't include brand marks) ── */
function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

/* ─── Icon Map ────────────────────────────────────── */
const socialIconMap: Record<string, React.FC<{ size?: number }>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
};

/* ─── Hero Section ────────────────────────────── */
export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();
  
  /* Subtle parallax upward motion on scroll (no fade) */
  const y = useTransform(scrollY, [0, 600], [0, -20]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-16 pb-8 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-20"
    >
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          style={{ y }}
          className="relative grid items-center gap-10 sm:gap-16 lg:grid-cols-2 lg:gap-16"
        >
          {/* Glowing Vertical Blue Divider for Desktop */}
          <div className="hidden absolute left-[52%] top-[10%] bottom-[10%] w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-blue-500 to-transparent lg:block">
            <div className="absolute left-1/2 top-1/4 bottom-1/4 w-[2px] -translate-x-1/2 bg-blue-500 blur-[3px]" />
          </div>

          {/* ── Left Column: Content ── */}
          <div className="max-w-xl">
            {/* Availability Badge */}
            <motion.div variants={fadeUp}>
              <Badge variant="status">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="mt-4 sm:mt-6 flex flex-col font-sans text-[clamp(2rem,9vw,4.25rem)] uppercase leading-[1.05] tracking-wide text-primary"
            >
              <span
                className="text-transparent font-light"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}
              >
                Engineering
              </span>
              <span className="font-light">The Next</span>
              <span className="text-accent-hero font-black italic">Generation</span>
              <span className="font-light italic">Of AI Software.</span>
            </motion.h1>

            {/* Name + Role Switcher */}
            <motion.div
              variants={fadeUp}
              className="mt-6 sm:mt-8 flex flex-wrap items-baseline gap-2 sm:gap-3"
              aria-live="polite"
            >
              <span className="text-base sm:text-lg font-medium text-primary">
                {profile.name}
              </span>
              <span className="text-muted hidden sm:inline">—</span>
              <span className="text-muted sm:hidden">|</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIndex]}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.3, ease: easeStandard }}
                  className="font-mono text-[13px] sm:text-sm font-medium text-accent-hero"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-5 sm:mt-6 max-w-[620px] text-[clamp(0.9375rem,1.5vw,1.125rem)] leading-[1.6] sm:leading-[1.7] text-muted"
            >
              {profile.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="mt-8 sm:mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5 lg:mt-12"
            >
              <Button href="#projects" icon={<ArrowRight size={15} strokeWidth={1.5} />} className="w-full sm:w-auto">
                View Selected Work
              </Button>
              <Button href={profile.resumeHref} download variant="secondary" icon={<Download size={14} strokeWidth={1.5} />} className="w-full sm:w-auto">
                Resume
              </Button>
              <Button
                variant="text"
                href="#contact"
                icon={<ArrowRight size={14} strokeWidth={1.5} />}
                className="w-full justify-center sm:w-auto sm:justify-start"
              >
                Let's Connect
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              className="mt-10 sm:mt-14 flex items-center justify-center sm:justify-start gap-4 sm:gap-3"
            >
              {socialLinks.map((link) => {
                const Icon = socialIconMap[link.label] ?? Mail;
                const hoverClasses = link.label === "GitHub"
                  ? "hover:border-zinc-400/30 hover:bg-zinc-400/10 hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                  : link.label === "LinkedIn"
                  ? "hover:border-[#0A66C2]/30 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] hover:shadow-[0_0_15px_rgba(10,102,194,0.2)]"
                  : "hover:border-[#DD2A7B]/30 hover:bg-[#DD2A7B]/10 hover:text-[#DD2A7B] hover:shadow-[0_0_15px_rgba(221,42,123,0.2)]";

                return (
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    className={`grid size-10 place-items-center rounded-lg border border-border/40 bg-secondary/5 text-[#52525B] dark:text-zinc-500 opacity-90 transition-all duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero hover:opacity-100 ${hoverClasses}`}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* ── Right Column: Orbital Graphic ── */}
          <div className="hidden w-full justify-center lg:flex">
            <HeroOrbital />
          </div>
        </motion.div>
      </Container>

    </section>
  );
}