import type { Variants, Transition } from "framer-motion";
/**  * Global Easing System  * --------------------  * entrance: cubic-bezier(0.22, 1, 0.36, 1) - Used for structural entrance animations  * standard: easeOut - Used for hovers, states, generic transitions  * exit: easeIn - Used when removing items  */ export const easeEntrance =
  [0.22, 1, 0.36, 1] as const;
export const easeStandard = "easeOut";
export const easeExit = "easeIn";
/**  * Global Timing System  * --------------------  * fast: 150ms (Buttons, Cards, Icons)  * medium: 250ms (Navbar, Links, Hover interactions)  * large: 650ms (Section Reveal, Timeline)  */ export const durationFast = 0.15;
export const durationMedium = 0.25;
export const durationLarge = 0.65;
/**  * Reusable Transitions  */ export const revealTransition: Transition = {
  duration: durationLarge,
  ease: easeEntrance,
};
export const hoverTransition: Transition = {
  duration: durationFast,
  ease: easeStandard,
};
export const hoverMediumTransition: Transition = {
  duration: durationMedium,
  ease: easeStandard,
};
/**  * Variants  */ export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: durationLarge, ease: easeEntrance },
  },
};
export const stagger: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};
/**  * Standardized viewport configuration for scroll-triggered animations.  * Triggers at 20% visibility, animates only once.  */ export const viewportOnce =
  { once: true, margin: "0px 0px -20% 0px" };
