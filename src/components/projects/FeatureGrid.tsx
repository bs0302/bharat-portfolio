import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
export function FeatureGrid({ features }: { features: string[] }) {
  return (
    <motion.div variants={fadeUp} className="mt-20">
      {" "}
      <h4 className="mb-8 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
        {" "}
        Key Features{" "}
      </h4>{" "}
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-4">
        {" "}
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3">
            {" "}
            <div className="size-1.5 shrink-0 rounded-full bg-accent-projects/60" />{" "}
            <span className="text-[15px] font-medium text-muted transition-colors hover:text-primary">
              {feature}
            </span>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </motion.div>
  );
}
