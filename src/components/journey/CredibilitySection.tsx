import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import {
  availability,
  certifications,
  credibilityIntro,
  currentLearnings,
  educations,
  experiences,
} from "../../data/credibility";
import { profile } from "../../data/profile";
import { fadeUp, stagger, viewportOnce } from "../../lib/motion";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { TimelineItem } from "../journey/TimelineItem";
import { PremiumCard } from "../common/PremiumCard";
import { trackEvent } from "../../lib/observability";
function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      {" "}
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />{" "}
    </svg>
  );
}
function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      {" "}
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />{" "}
    </svg>
  );
}
export function CredibilitySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative isolate overflow-hidden bg-white/[0.02] py-24 lg:py-[160px]"
    >
      {" "}
      <CredibilityBackground />{" "}
      <Container>
        {" "}
        {/* â”€â”€ INTRO â”€â”€ */}{" "}
        <SectionHeader
          badge={credibilityIntro.eyebrow}
          badgeDotClass="bg-accent-journey"
          title={
            <>
              {" "}
              Always{" "}
              <span className="text-accent-journey font-black">
                learning.
              </span>{" "}
              Always building.{" "}
            </>
          }
          titleId="journey-title"
        >
          {" "}
          <p className="text-inherit"> {credibilityIntro.description} </p>{" "}
        </SectionHeader>{" "}
        {/* â”€â”€ EXPERIENCE â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-8"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Experience{" "}
            </h3>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative ml-4 border-l border-border/50 pl-8 md:ml-6 md:pl-12 lg:pl-16"
          >
            {" "}
            <div className="flex flex-col gap-12">
              {" "}
              {experiences.map((exp) => (
                <TimelineItem
                  key={exp.company}
                  icon={exp.icon}
                  title={exp.role}
                  subtitle={exp.company}
                >
                  {" "}
                  <ul className="grid gap-y-3 sm:grid-cols-2 sm:gap-x-4">
                    {" "}
                    {exp.responsibilities.map((res) => (
                      <li key={res} className="flex items-center gap-3">
                        {" "}
                        <span className="size-1.5 shrink-0 rounded-full bg-accent-journey/60" />{" "}
                        <span className="text-[15px] font-medium text-muted transition-colors hover:text-primary">
                          {res}
                        </span>{" "}
                      </li>
                    ))}{" "}
                  </ul>{" "}
                </TimelineItem>
              ))}{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ EDUCATION â”€â”€ */}{" "}
        <div className="mt-16 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-8"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Education{" "}
            </h3>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative ml-4 border-l border-border/50 pl-8 md:ml-6 md:pl-12 lg:pl-16"
          >
            {" "}
            <div className="flex flex-col gap-8">
              {" "}
              {educations.map((edu) => (
                <TimelineItem
                  key={edu.degree}
                  icon={edu.icon}
                  title={edu.degree}
                />
              ))}{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
        <div className="mt-[160px]">
          {" "}
          {/* â”€â”€ CERTIFICATIONS â”€â”€ */}{" "}
          <div>
            {" "}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeUp}
              className="mb-8"
            >
              {" "}
              <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                {" "}
                Certifications{" "}
              </h3>{" "}
            </motion.div>{" "}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {" "}
              {certifications.map((cert) => (
                <motion.div
                  variants={fadeUp}
                  key={cert.title}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.05] bg-[#0A0C10] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/30 hover:shadow-[0_4px_20px_rgba(236,72,153,0.1)]"
                >
                  {" "}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/[0.03] text-muted transition-colors duration-300 group-hover:bg-pink-500/10 group-hover:text-pink-400">
                    {" "}
                    <cert.icon size={18} />{" "}
                  </div>{" "}
                  <div className="flex flex-col">
                    {" "}
                    <h4 className="text-[14px] font-bold text-primary transition-colors duration-300 group-hover:text-pink-400">
                      {" "}
                      {cert.title}{" "}
                    </h4>{" "}
                    <span className="text-[12px] font-medium text-muted transition-colors duration-300 group-hover:text-pink-500/80">
                      {" "}
                      {cert.issuer}{" "}
                    </span>{" "}
                  </div>{" "}
                </motion.div>
              ))}{" "}
            </motion.div>{" "}
          </div>{" "}
        </div>{" "}
        {/* â”€â”€ AVAILABILITY â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-[24px] border border-white/[0.05] bg-[#0A0C10] p-6 md:p-8 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-pink-500/30 hover:shadow-[0_8px_30px_rgba(236,72,153,0.15)]"
          >
            {" "}
            <div className="absolute inset-0 bg-gradient-to-l from-pink-500/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />{" "}
            <div className="relative z-10">
              {" "}
              <div className="mb-8 flex items-center gap-3">
                {" "}
                <span className="relative flex size-2.5">
                  {" "}
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />{" "}
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />{" "}
                </span>{" "}
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {" "}
                  {availability.status}{" "}
                </span>{" "}
              </div>{" "}
              <div className="flex flex-wrap gap-3">
                {" "}
                {availability.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-border bg-primary/5 px-3 py-1.5 text-[13px] font-medium text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-journey/40 hover:bg-accent-journey/10 hover:text-accent-journey hover:shadow-sm hover:shadow-accent-journey/20"
                  >
                    {" "}
                    {role}{" "}
                  </span>
                ))}{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ MEGA FOOTER / CONTACT CTA â”€â”€ */}{" "}
        <footer
          className="relative mt-32 md:mt-48 lg:mt-[240px] w-full"
          id="contact"
          aria-labelledby="contact-title"
        >
          {" "}
          {/* Ambient Glowing Orb */}{" "}
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-indigo-500 blur-[140px] pointer-events-none"
          />{" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="flex flex-col items-center w-full"
          >
            {" "}
            {/* Top Eyebrow */}{" "}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              id="contact-title"
              className="font-mono text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.4em] text-muted mb-12 sm:mb-16"
            >
              {" "}
              Ready for the next evolution?{" "}
            </motion.p>{" "}
            {/* Massive Typographic Headline */}{" "}
            <motion.h2
              variants={{
                hidden: {
                  opacity: 0,
                  scale: 0.95,
                  y: 40,
                  filter: "blur(10px)",
                },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="text-[clamp(5rem,22vw,24rem)] font-black leading-[0.85] tracking-tighter text-center w-full selection:bg-indigo-500 selection:text-white"
            >
              {" "}
              <motion.span
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="bg-gradient-to-b from-white via-indigo-200 to-indigo-600 bg-clip-text text-transparent inline-block"
                style={{
                  filter: "drop-shadow(0 20px 40px rgba(99, 102, 241, 0.3))",
                }}
              >
                {" "}
                LET'S
                <br />
                BUILD{" "}
              </motion.span>{" "}
            </motion.h2>{" "}
            {/* Start a conversation link */}{" "}
            <motion.a
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              href={profile.emailHref}
              onClick={() => trackEvent("contact_email_click")}
              className="group mt-16 sm:mt-24 flex items-center gap-3 font-mono text-[12px] sm:text-[14px] font-bold uppercase tracking-[0.3em] text-white hover:text-blue-500 transition-colors duration-500"
            >
              {" "}
              Start a conversation{" "}
              <span className="transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2">
                â†—
              </span>{" "}
            </motion.a>{" "}
            {/* Footer Bottom Bar */}{" "}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 1,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className="w-full mt-32 sm:mt-48 flex flex-col sm:flex-row justify-between items-center gap-8 border-t border-white/[0.05] pt-8 pb-12 sm:px-8"
            >
              {" "}
              {/* Links */}{" "}
              <div className="flex flex-wrap items-center justify-center gap-8 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                {" "}
                <a
                  href="https://linkedin.com/in/bharatgadekar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-projects transition-colors duration-300"
                >
                  LINKEDIN
                </a>{" "}
                <a
                  href="https://github.com/bs0302"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-projects transition-colors duration-300"
                >
                  GITHUB
                </a>{" "}
                <a
                  href={profile.emailHref}
                  className="hover:text-accent-projects transition-colors duration-300"
                >
                  MAIL
                </a>{" "}
              </div>{" "}
              {/* Copyright */}{" "}
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted/50">
                {" "}
                @2026 â€¢ BHARAT GADEKAR{" "}
              </div>{" "}
            </motion.div>{" "}
          </motion.div>{" "}
        </footer>{" "}
      </Container>{" "}
    </section>
  );
}
function CredibilityBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {" "}
      <div className="absolute right-1/4 top-1/4 h-[600px] w-[600px] bg-white/[0.015] rounded-full blur-[120px]" />{" "}
    </div>
  );
}
