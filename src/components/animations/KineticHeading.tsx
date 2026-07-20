import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import { cinematicEase, viewportOnce } from "./motionPresets";

interface KineticHeadingProps
  extends Omit<HTMLMotionProps<"h2">, "children"> {
  text: string;
}

const headingGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

const wordReveal = {
  hidden: { y: "115%", rotate: 2, opacity: 0 },
  visible: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: cinematicEase },
  },
};

export function KineticHeading({
  text,
  className,
  ...props
}: KineticHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.h2
      className={className}
      variants={headingGroup}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewportOnce}
      aria-label={text}
      {...props}
    >
      {text.split(" ").map((word, index) => (
        <span className="kinetic-word" aria-hidden="true" key={`${word}-${index}`}>
          <motion.span variants={wordReveal}>{word}</motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
