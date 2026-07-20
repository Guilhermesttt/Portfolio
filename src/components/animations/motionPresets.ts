export const cinematicEase = [0.22, 1, 0.36, 1] as const;

export const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: cinematicEase },
  },
};

export const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-8% 0px -8% 0px",
} as const;
