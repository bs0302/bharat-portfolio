import React from 'react';
import { motion } from "framer-motion";
import { Code2, Database, Cpu, Globe, Cloud, Layout, Server, Zap, Shield, Smartphone } from "lucide-react";

export function HeroOrbital() {
  return (
    <div className="relative flex aspect-square w-full max-w-[675px] items-center justify-center lg:-mr-12">
      {/* Container with 3D perspective */}
      <div className="relative flex h-full w-full items-center justify-center [perspective:1000px]">
        {/* The 3D system */}
        <motion.div
          animate={{ rotateX: [20, 20], rotateY: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]"
        >
          {/* Core Glow */}
          <div className="absolute left-1/2 top-1/2 h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-hero shadow-[0_0_90px_35px_var(--accent-hero)] opacity-40">
            <div className="absolute inset-0 rounded-full bg-accent-hero blur-[8px]" />
          </div>

          <Ring size={540} rotation={{ rotateX: 75, rotateY: 0 }} icons={[<Code2 key="1"/>, <Cloud key="2"/>, <Database key="3"/>]} duration={25} />
          <Ring size={540} rotation={{ rotateX: 75, rotateY: 60 }} icons={[<Layout key="4"/>, <Server key="5"/>, <Shield key="6"/>]} duration={30} reverse />
          <Ring size={540} rotation={{ rotateX: 75, rotateY: 120 }} icons={[<Cpu key="7"/>, <Smartphone key="8"/>, <Zap key="9"/>]} duration={35} />

          <Ring size={380} rotation={{ rotateX: 0, rotateY: 90 }} icons={[<Globe key="10"/>, <Database key="11"/>]} color="var(--accent-projects)" duration={20} reverse />
        </motion.div>
      </div>
    </div>
  );
}

function Ring({ size, rotation, icons, color = "var(--accent-hero)", duration, reverse = false }: any) {
  return (
    <div
      className="absolute flex items-center justify-center [transform-style:preserve-3d]"
      style={{
        width: size,
        height: size,
        transform: `rotateX(${rotation.rotateX}deg) rotateY(${rotation.rotateY}deg)`,
      }}
    >
      {/* The ring circle */}
      <div className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: color, opacity: 0.3 }} />

      {/* The rotating content */}
      <motion.div
        animate={{ rotateZ: reverse ? -360 : 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]"
      >
        {icons.map((icon: React.ReactNode, index: number) => {
          const angle = (360 / icons.length) * index;
          return (
            <div
              key={index}
              className="absolute flex items-center justify-center [transform-style:preserve-3d]"
              style={{ transform: `rotateZ(${angle}deg) translateY(-${size / 2}px) rotateX(-90deg)` }}
            >
              <IconNode icon={icon} color={color} />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

function IconNode({ icon, color }: { icon: React.ReactNode, color: string }) {
  return (
    <div
      className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-[#111315]/80 backdrop-blur-md"
      style={{
        color: color,
        boxShadow: `0 0 15px color-mix(in srgb, currentColor 20%, transparent)`
      }}
    >
      {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
    </div>
  );
}