import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig, cancelFrame, frame, useReducedMotion } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<LenisRef>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <ReactLenis
        ref={lenisRef}
        root
        options={{
          autoRaf: false,
          anchors: { offset: -76 },
          duration: 1.05,
          smoothWheel: true,
          syncTouch: false,
        }}
      />
      {children}
    </MotionConfig>
  );
}
