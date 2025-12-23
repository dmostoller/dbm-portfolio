import type { Variants, Transition } from "framer-motion";

// Default easing curves
export const easing = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  snappy: [0.25, 0.1, 0.25, 1],
} as const;

// Default transition presets
export const transitions: Record<string, Transition> = {
  smooth: { duration: 0.4, ease: easing.smooth },
  fast: { duration: 0.2, ease: easing.snappy },
  slow: { duration: 0.6, ease: easing.smooth },
  spring: { type: "spring", stiffness: 300, damping: 30 },
  springBouncy: { type: "spring", stiffness: 400, damping: 25 },
};

// Fade in from bottom
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
};

// Fade in from top
export const fadeInDown: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
};

// Simple fade
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitions.smooth,
  },
};

// Scale up with fade
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
};

// Stagger container - use as parent for staggered children
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// Stagger container with longer delays for dramatic effect
export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Individual stagger child
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
};

// Page transition variants
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: easing.smooth,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: easing.smooth,
    },
  },
};

// Terminal-style page transition with scan effect
export const terminalPageTransition: Variants = {
  initial: {
    opacity: 0,
    clipPath: "inset(0 0 100% 0)",
  },
  animate: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.4,
      ease: easing.smooth,
    },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(100% 0 0 0)",
    transition: {
      duration: 0.3,
      ease: easing.smooth,
    },
  },
};

// Glow pulse effect
export const glowPulse: Variants = {
  initial: {
    textShadow: "0 0 0px transparent",
  },
  animate: {
    textShadow: [
      "0 0 4px var(--glow-color-subtle)",
      "0 0 12px var(--glow-color)",
      "0 0 4px var(--glow-color-subtle)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Box glow pulse
export const boxGlowPulse: Variants = {
  initial: {
    boxShadow: "0 0 0px transparent",
  },
  animate: {
    boxShadow: [
      "0 0 5px var(--glow-color-subtle)",
      "0 0 20px var(--glow-color), 0 0 30px var(--glow-color-subtle)",
      "0 0 5px var(--glow-color-subtle)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Hover lift effect for cards
export const hoverLift: Variants = {
  initial: {
    y: 0,
    boxShadow: "0 0 0px transparent",
  },
  hover: {
    y: -4,
    boxShadow: "0 10px 30px var(--glow-color-subtle)",
    transition: transitions.spring,
  },
};

// Typewriter effect (use with motion.span and animate per character)
export const typewriter: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.05,
    },
  }),
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
};

// Terminal cursor blink
export const cursorBlink: Variants = {
  visible: {
    opacity: [1, 0, 1],
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "steps(2)",
    },
  },
};

// Utility function to create delayed variants
export function withDelay(variants: Variants, delay: number): Variants {
  return {
    ...variants,
    visible: {
      ...variants.visible,
      transition: {
        ...(variants.visible as { transition?: Transition }).transition,
        delay,
      },
    },
  };
}

// Utility function for scroll-triggered animations
export const scrollReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easing.smooth,
    },
  },
};
