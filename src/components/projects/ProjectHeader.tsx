import { motion } from "framer-motion";
import type { CaseStudy } from "../../data/projects";
import { fadeUp } from "../../lib/motion";
export function ProjectHeader({ project }: { project: CaseStudy }) {
  return (
    <motion.div variants={fadeUp} className="mb-16">
      {" "}
      <div className="mb-6 flex items-center gap-4">
        {" "}
        <span className="font-mono text-[14px] font-bold text-accent-projects">
          {" "}
          {project.index}{" "}
        </span>{" "}
        <span className="h-px w-12 bg-border" />{" "}
        <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
          {" "}
          {project.category}{" "}
        </span>{" "}
      </div>{" "}
      <h3 className="text-[clamp(2.375rem,5vw,4.5rem)] font-bold tracking-tight text-primary leading-[1.1]">
        {" "}
        {project.name}{" "}
      </h3>{" "}
      <p className="mt-4 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
        {" "}
        {project.description}{" "}
      </p>{" "}
      <div className="mt-6 flex flex-wrap gap-2">
        {" "}
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-border/50 bg-primary/5 px-2.5 py-1 text-[12px] font-medium text-secondary"
          >
            {" "}
            {tag}{" "}
          </span>
        ))}{" "}
      </div>{" "}
    </motion.div>
  );
}
