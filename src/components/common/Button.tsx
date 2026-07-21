import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { hoverTransition } from "../../lib/motion";
import { Loader2 } from "lucide-react";
type ButtonVariant = "primary" | "secondary" | "ghost" | "text";
type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  isLoading?: boolean;
};
const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-accent-hero text-white hover:brightness-110 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] border",
  secondary:
    "border border-border bg-transparent text-primary hover:border-accent-hero hover:bg-accent-hero/5",
  ghost:
    "border-transparent bg-transparent text-secondary hover:bg-accent-hero/5 hover:text-accent-hero border",
  text: "border-transparent bg-transparent text-primary hover:text-accent-hero border-none h-auto px-0",
};
/**  * Reusable CTA button with four premium variants.  * Uses motion.a for micro-interaction on hover/tap.  */ export function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  isLoading = false,
  ...props
}: ButtonProps) {
  const isText = variant === "text";
  return (
    <motion.a
      whileHover={{ y: isText ? 0 : -2 }}
      whileTap={{ scale: 0.98 }}
      transition={hoverTransition}
      className={`group relative inline-flex items-center justify-center gap-2.5 font-semibold tracking-tight transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary ${isText ? "text-[15px]" : "h-12 px-6 rounded-[14px] text-[15px]"} ${variants[variant]} ${isLoading ? "pointer-events-none opacity-70" : ""} ${className}`}
      {...(props as any)}
    >
      {" "}
      {isLoading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <>
          {" "}
          <span>{children}</span>{" "}
          {isText && (
            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent-hero transition-all duration-150 ease-out group-hover:w-full" />
          )}{" "}
          {icon && (
            <span className="transition-transform duration-150 ease-out group-hover:translate-x-1">
              {" "}
              {icon}{" "}
            </span>
          )}{" "}
        </>
      )}{" "}
    </motion.a>
  );
}
