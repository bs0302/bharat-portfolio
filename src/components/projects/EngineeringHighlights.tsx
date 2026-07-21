import { motion } from "framer-motion";
import type { EngineeringDecision } from "../../data/projects";
import { fadeUp } from "../../lib/motion";
import { CheckCircle2 } from "lucide-react";
export function EngineeringHighlights({
  learnings,
}: {
  learnings: EngineeringDecision[];
}) {
  return (
    <motion.div variants={fadeUp} className="mt-20">
      {" "}
      <h4 className="mb-8 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
        {" "}
        Engineering Learnings{" "}
      </h4>{" "}
      <div className="grid gap-6 sm:grid-cols-2">
        {" "}
        {learnings.map((learning) => (
          <div
            key={learning.title}
            className="group relative overflow-hidden rounded-[20px] border border-white/[0.05] bg-[#0A0C10] p-6 md:p-8 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-yellow-500/30 hover:shadow-[0_8px_30px_rgba(234,179,8,0.15)]"
          >
            {" "}
            <div className="absolute inset-0 bg-gradient-to-l from-yellow-500/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />{" "}
            <div className="relative z-10 mb-4 flex items-center gap-3">
              {" "}
              <CheckCircle2 size={18} className="text-accent-projects" />{" "}
              <h5 className="text-[16px] font-bold text-primary transition-colors duration-300 group-hover:text-accent-projects">
                {learning.title}
              </h5>{" "}
            </div>{" "}
            <p className="relative z-10 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              {learning.description}{" "}
            </p>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </motion.div>
  );
}
