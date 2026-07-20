import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  innerClassName?: string;
}

// Adapted from React Bits Magnet, using direct transforms to avoid React renders on mousemove.
export function Magnet({
  children,
  padding = 48,
  disabled = false,
  magnetStrength = 5,
  className,
  innerClassName,
  ...props
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;

    if (
      !wrapper ||
      !inner ||
      disabled ||
      shouldReduceMotion ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const reset = () => {
      inner.style.transform = "translate3d(0, 0, 0)";
      inner.dataset.active = "false";
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = Math.abs(centerX - event.clientX);
      const distanceY = Math.abs(centerY - event.clientY);

      if (
        distanceX < rect.width / 2 + padding &&
        distanceY < rect.height / 2 + padding
      ) {
        const offsetX = (event.clientX - centerX) / magnetStrength;
        const offsetY = (event.clientY - centerY) / magnetStrength;
        inner.dataset.active = "true";
        inner.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      } else {
        reset();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", reset);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [disabled, magnetStrength, padding, shouldReduceMotion]);

  return (
    <div
      ref={wrapperRef}
      className={cn("reactbits-magnet", className)}
      {...props}
    >
      <div
        ref={innerRef}
        className={cn("reactbits-magnet__inner", innerClassName)}
        data-active="false"
      >
        {children}
      </div>
    </div>
  );
}
