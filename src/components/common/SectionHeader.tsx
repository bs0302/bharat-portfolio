import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, stagger, viewportOnce } from "../../lib/motion";
import { Badge } from "../common/Badge";
type SectionHeaderProps = {
  badge: string;
  badgeDotClass?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  titleId?: string;
};
/**  * Reusable section header with badge, heading, and optional description.  * Used across About, Projects, Tech, Journey, and Contact sections.  */ export function SectionHeader({
  badge,
  badgeDotClass,
  title,
  children,
  align = "left",
  titleId,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={stagger}
      className={
        align === "center"
          ? "mx-auto max-w-content text-center"
          : "max-w-content"
      }
    >
      {" "}
      <motion.div variants={fadeUp}>
        {" "}
        <Badge dotClassName={badgeDotClass}>{badge}</Badge>{" "}
      </motion.div>{" "}
      <motion.h2
        variants={fadeUp}
        id={titleId}
        className="mt-5 text-[clamp(1.8rem,4.5vw,3.6rem)] font-light leading-[1.1] tracking-tight text-primary lg:text-[clamp(2.1rem,5.4vw,4.5rem)]"
      >
        {" "}
        {title}{" "}
      </motion.h2>{" "}
      {children && (
        <motion.div
          variants={fadeUp}
          className={
            align === "center"
              ? "mx-auto mt-6 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted"
              : "mt-6 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted"
          }
        >
          {" "}
          {children}{" "}
        </motion.div>
      )}{" "}
    </motion.div>
  );
}
