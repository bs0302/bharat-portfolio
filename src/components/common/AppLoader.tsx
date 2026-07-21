import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { easeExit } from "../../lib/motion";
export function AppLoader({ onComplete }: { onComplete: () => void }) {
  const [isExiting, setIsExiting] = useState(false);
  useEffect(() => {
    const exitTimer = setTimeout(() => setIsExiting(true), 600);
    const completeTimer = setTimeout(onComplete, 1100);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);
  return (
    <AnimatePresence>
      {" "}
      {!isExiting && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: easeExit }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-primary"
        >
          {" "}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            {" "}
            <span className="font-mono text-lg font-semibold text-primary tracking-tight">
              {" "}
              BG{" "}
            </span>{" "}
            <div className="h-px w-16 overflow-hidden bg-border">
              {" "}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="h-full w-full bg-accent-hero"
              />{" "}
            </div>{" "}
          </motion.div>{" "}
        </motion.div>
      )}{" "}
    </AnimatePresence>
  );
}
