import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export function ExperienceLayer() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.3,
  });
  const pointerX = useMotionValue(-240);
  const pointerY = useMotionValue(-240);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28, mass: 0.25 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28, mass: 0.25 });

  useEffect(() => {
    if (
      shouldReduceMotion ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const updatePointer = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => window.removeEventListener("pointermove", updatePointer);
  }, [pointerX, pointerY, shouldReduceMotion]);

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: shouldReduceMotion ? 0 : progress }}
        aria-hidden="true"
      />
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-aura"
          style={{ x: smoothX, y: smoothY }}
          aria-hidden="true"
        >
          <span />
        </motion.div>
      )}
    </>
  );
}
