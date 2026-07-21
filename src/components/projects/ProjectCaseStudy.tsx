import { motion } from "framer-motion";
import type { CaseStudy } from "../../data/projects";
import { stagger, fadeUp, viewportOnce } from "../../lib/motion";
import { ProjectHeader } from "./ProjectHeader";
import { ArchitectureCard } from "./ArchitectureCard";
import { FeatureGrid } from "./FeatureGrid";
import { TechStack } from "./TechStack";
import { EngineeringHighlights } from "./EngineeringHighlights";
import { ActionButtons } from "./ActionButtons";
export function ProjectCaseStudy({ project }: { project: CaseStudy }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={stagger}
      className="group relative flex flex-col overflow-hidden rounded-[32px] border border-white/[0.05] bg-[#0A0C10] p-8 md:p-12 lg:p-16 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-yellow-500/30 hover:shadow-[0_8px_30px_rgba(234,179,8,0.15)]"
    >
      {" "}
      <div className="absolute inset-0 bg-gradient-to-l from-yellow-500/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />{" "}
      <div className="relative z-10">
        {" "}
        <ProjectHeader project={project} />{" "}
        <ArchitectureCard architecture={project.architecture} />{" "}
        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          {" "}
          <motion.div variants={fadeUp}>
            {" "}
            <h4 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              The Problem{" "}
            </h4>{" "}
            <ul className="list-inside list-disc space-y-3 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              {project.problem.map((prob, i) => (
                <li key={i}>{prob}</li>
              ))}{" "}
            </ul>{" "}
          </motion.div>{" "}
          <motion.div variants={fadeUp}>
            {" "}
            <h4 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              The Solution{" "}
            </h4>{" "}
            <p className="max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              {project.solution}{" "}
            </p>{" "}
          </motion.div>{" "}
        </div>{" "}
        <FeatureGrid features={project.features} />{" "}
        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          {" "}
          <motion.div variants={fadeUp}>
            {" "}
            <h4 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Performance & Optimization{" "}
            </h4>{" "}
            <ul className="list-inside list-disc space-y-3 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              {project.performance.map((perf, i) => (
                <li key={i}>{perf}</li>
              ))}{" "}
            </ul>{" "}
          </motion.div>{" "}
          <motion.div variants={fadeUp}>
            {" "}
            <h4 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Security & Deployment{" "}
            </h4>{" "}
            <div className="space-y-4">
              {" "}
              <div>
                {" "}
                <span className="text-[13px] font-medium text-primary">
                  Security Context:
                </span>{" "}
                <p className="mt-1 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
                  {" "}
                  {project.security.join(" - ")}{" "}
                </p>{" "}
              </div>{" "}
              <div>
                {" "}
                <span className="text-[13px] font-medium text-primary">
                  Deployment Target:
                </span>{" "}
                <p className="mt-1 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
                  {" "}
                  {project.deployment}{" "}
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
        <TechStack technology={project.technology} />{" "}
        <EngineeringHighlights learnings={project.learnings} />{" "}
        <ActionButtons
          live={project.links.live}
          github={project.links.github}
        />{" "}
      </div>{" "}
    </motion.article>
  );
}
