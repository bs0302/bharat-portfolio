import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../../lib/motion";
export function ArchitectureCard({ architecture }: { architecture: string[] }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group relative h-full min-h-[360px] w-full overflow-hidden rounded-[20px] border border-white/[0.05] bg-[#0A0C10] p-6 md:p-8 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-yellow-500/30 hover:shadow-[0_8px_30px_rgba(234,179,8,0.15)]"
    >
      {" "}
      <div className="absolute inset-0 bg-gradient-to-l from-yellow-500/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />{" "}
      <div className="absolute inset-0 bg-grid bg-[length:32px_32px] opacity-40 [mask-image:linear-gradient(to_bottom,white,transparent_90%)]" />{" "}
      <div className="relative">
        {" "}
        <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
          {" "}
          Architecture Overview{" "}
        </h4>{" "}
        <div className="mt-8 space-y-6">
          {" "}
          {architecture.map((item, i) => (
            <div key={i} className="flex gap-4">
              {" "}
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-accent-projects/30 bg-primary font-mono text-[10px] font-bold text-accent-projects">
                {" "}
                {i + 1}{" "}
              </span>{" "}
              <p className="pt-0.5 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
                {" "}
                {item}{" "}
              </p>{" "}
            </div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </motion.div>
  );
}
