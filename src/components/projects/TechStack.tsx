import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
export function TechStack({ technology }: { technology: string[] }) {
  return (
    <motion.div variants={fadeUp} className="mt-16">
      {" "}
      <h4 className="mb-6 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
        {" "}
        Technology Stack{" "}
      </h4>{" "}
      <div className="flex flex-wrap gap-2">
        {" "}
        {technology.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-border bg-primary/5 px-3 py-1.5 text-[13px] font-medium text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-projects/40 hover:bg-accent-projects/10 hover:text-accent-projects hover:shadow-sm hover:shadow-accent-projects/20"
          >
            {" "}
            {tech}{" "}
          </span>
        ))}{" "}
      </div>{" "}
    </motion.div>
  );
}
