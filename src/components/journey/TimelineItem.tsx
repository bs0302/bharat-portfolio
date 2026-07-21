import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "../../lib/motion";
type TimelineItemProps = {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  accentClass?: string;
  children?: React.ReactNode;
};
/**  * Reusable Timeline Item primitive for Experience and Education sections.  * Maintains consistent alignment, spacing, and hover states.  */ export function TimelineItem({
  icon: Icon,
  title,
  subtitle,
  children,
}: TimelineItemProps) {
  return (
    <motion.div variants={fadeUp} className="group relative">
      {" "}
      {/* Timeline Node */}{" "}
      <div className="absolute -left-[37.5px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-background transition-transform duration-300 group-hover:scale-125 md:-left-[53.5px] lg:-left-[69.5px] bg-accent-journey" />{" "}
      {/* Premium Card */}{" "}
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.05] bg-[#0A0C10] p-6 md:p-8 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-pink-500/30 hover:shadow-[0_8px_30px_rgba(236,72,153,0.15)]">
        {" "}
        <div className="absolute inset-0 bg-gradient-to-l from-pink-500/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />{" "}
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          {" "}
          <div className="flex items-center gap-4 md:w-1/3 md:flex-col md:items-start md:gap-3">
            {" "}
            <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-border/40 bg-primary text-secondary transition-colors group-hover:border-accent-journey/30 group-hover:text-accent-journey">
              {" "}
              <Icon size={18} strokeWidth={1.5} />{" "}
            </div>{" "}
            <div>
              {" "}
              <h4 className="text-[18px] font-bold tracking-tight text-primary transition-colors duration-300 group-hover:text-accent-journey">
                {" "}
                {title}{" "}
              </h4>{" "}
              {subtitle && (
                <span className="mt-1 block font-mono text-[13px] font-medium text-muted">
                  {" "}
                  {subtitle}{" "}
                </span>
              )}{" "}
            </div>{" "}
          </div>{" "}
          {children && <div className="md:w-2/3">{children}</div>}{" "}
        </div>{" "}
      </div>{" "}
    </motion.div>
  );
}
