import { motion } from "framer-motion";
import {
  aboutContent,
  aiWorkflow,
  currentFocusTags,
  currentLearning,
  philosophyCards,
  techStack,
} from "../../data/about";
import { SectionHeader } from "../common/SectionHeader";
import { Container } from "../common/Container";
import { PremiumCard } from "../common/PremiumCard";
import { stagger, fadeUp, viewportOnce } from "../../lib/motion";
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-white/[0.02] pt-24 pb-24 lg:pt-[120px] lg:pb-[140px]"
    >
      {" "}
      <AboutBackground />{" "}
      <Container>
        {" "}
        {/* â”€â”€ ABOUT INTRO â”€â”€ */}{" "}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {" "}
          <div>
            {" "}
            <SectionHeader
              badge={aboutContent.eyebrow}
              badgeDotClass="bg-accent-about"
              title={
                <>
                  {" "}
                  <span className="text-accent-about font-black">
                    Engineering
                  </span>{" "}
                  software that scales.{" "}
                </>
              }
              titleId="about-title"
            >
              {" "}
              <p className="text-inherit">{aboutContent.summary}</p>{" "}
            </SectionHeader>{" "}
          </div>{" "}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-start lg:justify-end"
          >
            {" "}
            <div className="w-full max-w-[380px] rounded-[16px] border border-white/[0.08] bg-[#111315]/80 p-6 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              {" "}
              <div className="mb-8 flex items-center justify-between">
                {" "}
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                  {" "}
                  Developer Profile{" "}
                </p>{" "}
                <div className="size-1.5 rounded-full bg-accent-about shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-pulse" />{" "}
              </div>{" "}
              <div className="space-y-6">
                {" "}
                <div>
                  {" "}
                  <div className="mb-2 flex justify-between font-mono text-[11px]">
                    {" "}
                    <span className="text-secondary">
                      SYSTEM SCALABILITY
                    </span>{" "}
                    <span className="font-semibold text-primary">
                      Optimized
                    </span>{" "}
                  </div>{" "}
                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                    {" "}
                    <div className="h-full w-[95%] rounded-full bg-accent-about shadow-[0_0_10px_rgba(59,130,246,0.5)]" />{" "}
                  </div>{" "}
                </div>{" "}
                <div className="flex items-center justify-between border-t border-white/[0.05] pt-4">
                  {" "}
                  <span className="font-mono text-[11px] text-secondary">
                    ARCHITECTURE
                  </span>{" "}
                  <span className="font-mono text-[11px] font-semibold text-accent-about">
                    CLEAN_CODE
                  </span>{" "}
                </div>{" "}
                <div className="flex items-center justify-between border-t border-white/[0.05] pt-4">
                  {" "}
                  <span className="font-mono text-[11px] text-secondary">
                    WORKFLOW
                  </span>{" "}
                  <span className="font-mono text-[11px] font-semibold text-accent-about">
                    AI_ACCELERATED
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ ENGINEERING PHILOSOPHY â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-8"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Engineering Philosophy{" "}
            </h3>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {" "}
            {philosophyCards.map((card) => {
              const isHighlighted =
                card.title === "Scalable Systems" ||
                card.title === "Continuous Learning";
              return (
                <PremiumCard
                  key={card.title}
                  category="Philosophy"
                  icon={<card.icon size={16} strokeWidth={2} />}
                  title={card.title}
                  description={card.description}
                  statusIndicators={0}
                  isHighlighted={isHighlighted}
                  className={
                    isHighlighted
                      ? "!bg-gradient-to-br !from-[#3C82F6]/[0.08] !to-transparent !border-[#3C82F6]/30 hover:!from-[#3C82F6]/[0.12] hover:!border-[#3C82F6]/50 hover:!shadow-[0_8px_30px_rgba(60,130,246,0.15)]"
                      : "hover:!border-blue-500/30 hover:!shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  }
                />
              );
            })}{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ CURRENT FOCUS (Tags) â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-8"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Current Focus{" "}
            </h3>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap gap-2.5"
          >
            {" "}
            {currentFocusTags.map((tag) => (
              <motion.span
                key={tag}
                variants={fadeUp}
                className="rounded-full border border-border bg-transparent px-4 py-2 font-mono text-[12px] font-medium text-secondary transition-colors duration-300 hover:border-accent-about hover:bg-accent-about/5 hover:text-accent-about"
              >
                {" "}
                {tag}{" "}
              </motion.span>
            ))}{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ TECH STACK (Categorized) â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-10 max-w-[650px]"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-accent-about">
              {" "}
              Engineering Capabilities{" "}
            </h3>{" "}
            <h4 className="mt-3 text-[26px] font-bold tracking-tight text-primary sm:text-[33px]">
              {" "}
              Production-Ready Tech Stack{" "}
            </h4>{" "}
            <p className="mt-4 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              A comprehensive toolkit of modern frameworks, core languages, and
              robust backend technologies, focused on building scalable and
              high-performance software systems.{" "}
            </p>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {" "}
            {techStack.map((category) => {
              const isTechHighlighted = category.name === "Core Languages";
              return (
                <PremiumCard
                  key={category.name}
                  category={category.name.split(" ")[0]}
                  title={category.name}
                  metadata={category.items}
                  statusIndicators={3}
                  className={
                    isTechHighlighted
                      ? "!bg-gradient-to-br !from-[#3C82F6]/[0.08] !to-transparent !border-[#3C82F6]/30 hover:!from-[#3C82F6]/[0.12] hover:!border-[#3C82F6]/50 hover:!shadow-[0_8px_30px_rgba(60,130,246,0.15)]"
                      : "hover:!border-blue-500/30 hover:!shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  }
                />
              );
            })}{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ AI WORKFLOW â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-10 max-w-2xl"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-accent-about">
              {" "}
              AI Engineering{" "}
            </h3>{" "}
            <h4 className="mt-3 text-[26px] font-bold tracking-tight text-primary sm:text-[33px]">
              {" "}
              {aiWorkflow.title}{" "}
            </h4>{" "}
            <p className="mt-4 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-muted">
              {" "}
              {aiWorkflow.description}{" "}
            </p>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {" "}
            {aiWorkflow.tools.map((tool) => {
              const isAiHighlighted =
                tool.name === "Claude" ||
                tool.name === "Codex" ||
                tool.name === "Prompt Engineering";
              return (
                <PremiumCard
                  key={tool.name}
                  category="Tool"
                  icon={<tool.icon size={16} strokeWidth={2} />}
                  title={tool.name}
                  statusIndicators={1}
                  className={
                    isAiHighlighted
                      ? "!bg-gradient-to-br !from-[#3C82F6]/[0.08] !to-transparent !border-[#3C82F6]/30 hover:!from-[#3C82F6]/[0.12] hover:!border-[#3C82F6]/50 hover:!shadow-[0_8px_30px_rgba(60,130,246,0.15)]"
                      : "hover:!border-blue-500/30 hover:!shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  }
                />
              );
            })}{" "}
          </motion.div>{" "}
        </div>{" "}
        {/* â”€â”€ CURRENT LEARNING â”€â”€ */}{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px]">
          {" "}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="mb-8"
          >
            {" "}
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
              {" "}
              Currently Exploring{" "}
            </h3>{" "}
          </motion.div>{" "}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {" "}
            {currentLearning.map((item) => {
              const isResearchHighlighted =
                item.title === "AI Agents" || item.title === "System Design";
              return (
                <PremiumCard
                  key={item.title}
                  category="Research"
                  icon={<item.icon size={16} strokeWidth={2} />}
                  title={item.title}
                  description={item.description}
                  statusIndicators={0}
                  className={
                    isResearchHighlighted
                      ? "!bg-gradient-to-br !from-[#3C82F6]/[0.08] !to-transparent !border-[#3C82F6]/30 hover:!from-[#3C82F6]/[0.12] hover:!border-[#3C82F6]/50 hover:!shadow-[0_8px_30px_rgba(60,130,246,0.15)]"
                      : "hover:!border-blue-500/30 hover:!shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  }
                />
              );
            })}{" "}
          </motion.div>{" "}
        </div>{" "}
      </Container>{" "}
    </section>
  );
}
function AboutBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      {" "}
      <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 bg-white/[0.015] rounded-full blur-[120px]" />{" "}
    </div>
  );
}
