import React from "react";
import { motion } from "framer-motion";

const technologies = [
  "C",
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL",
  "Prompt Engineering",
  "GenAI",
  "AI Agent",
  "n8n",
]; 
/* Combine arrays to allow for a smooth infinite loop without jumping */ 
const marqueeItems = [...technologies, ...technologies, ...technologies, ...technologies];

export function TechMarquee() {
  return (
    <div className="relative flex w-full overflow-hidden border-y border-white/[0.05] bg-black/20 py-2 lg:py-3">
      <motion.div
        className="flex w-max items-center gap-12 px-6 sm:gap-24 sm:px-12 lg:gap-32 lg:px-16"
        animate={{ x: ["-50%", 0] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 150,
            ease: "linear",
          },
        }}
      >
        {marqueeItems.map((tech, i) => {
          /* Alternate between yellow and white */
          const isYellow = i % 2 === 1;
          
          return (
            <motion.span
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`font-anton text-[1.5rem] uppercase leading-none tracking-wider sm:text-[2.5rem] lg:text-[3.5rem] text-transparent transition-colors duration-300 cursor-default ${
                isYellow ? "hover:text-yellow-400" : "hover:text-white"
              }`}
              style={{
                WebkitTextStroke: isYellow
                  ? "1.5px rgba(250, 204, 21, 0.4)" /* Yellow outline */
                  : "1.5px rgba(255, 255, 255, 0.3)", /* White outline */
              }}
            >
              {tech}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
}
