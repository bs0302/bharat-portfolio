import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "../../lib/motion";

type PremiumCardProps = {
  category?: string;
  icon?: ReactNode;
  title: string;
  description?: string;
  metadata?: string[];
  statusIndicators?: number;
  accentColor?: string;
  isHighlighted?: boolean;
  className?: string;
};

export function PremiumCard({
  category,
  icon,
  title,
  description,
  metadata,
  statusIndicators = 3,
  isHighlighted,
  className = "",
}: PremiumCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.05] bg-[#0A0C10] p-6 sm:p-8 transition-all duration-[300ms] ease-out hover:-translate-y-1.5 hover:border-white/[0.15] hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] ${className}`}
    >
      {/* Subtle Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      {/* Top Row: Category Badge & Icon */}
      <div className="relative z-10 flex items-start justify-between mb-8 sm:mb-12">
        {category ? (
          <div className="rounded-md bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-muted transition-colors duration-300 group-hover:bg-accent-about/10 group-hover:text-accent-about">
            {category}
          </div>
        ) : (
          <div />
        )}
        
        {icon && (
          <div className="text-muted/70 transition-colors duration-300 group-hover:text-accent-about">
            {icon}
          </div>
        )}
      </div>

      {/* Center/Bottom Content */}
      <div className="relative z-10 flex-grow flex flex-col justify-end">
        <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-primary transition-colors duration-300 group-hover:text-white">
          {title}
        </h3>
        
        {description && (
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            {description}
          </p>
        )}

        {metadata && metadata.length > 0 && (
          <div className="mt-5 space-y-1.5">
            {metadata.map((item, i) => (
              <div key={i} className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted/80">
                {item}
              </div>
            ))}
          </div>
        )}

        {/* Minimal Status Indicators */}
        {statusIndicators > 0 && (
          <div className="mt-6 flex items-center gap-1.5">
            {Array.from({ length: statusIndicators }).map((_, i) => (
              <div
                key={i}
                className="h-[3px] w-4 rounded-full bg-white/[0.06] transition-colors duration-300 group-hover:bg-accent-about"
                style={{ transitionDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}