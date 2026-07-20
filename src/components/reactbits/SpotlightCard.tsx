import { useRef, type HTMLAttributes, type PropsWithChildren } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import "./SpotlightCard.css";

interface SpotlightCardProps
  extends PropsWithChildren,
    HTMLAttributes<HTMLDivElement> {
  spotlightColor?: `rgba(${number}, ${number}, ${number}, ${number})`;
}

// Adapted from React Bits SpotlightCard for the portfolio's reduced-motion policy.
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(201, 85, 45, 0.18)",
  onPointerMove,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove: React.PointerEventHandler<HTMLDivElement> = (event) => {
    onPointerMove?.(event);

    if (
      shouldReduceMotion ||
      event.pointerType !== "mouse" ||
      !cardRef.current
    ) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const normalizedX = localX / rect.width - 0.5;
    const normalizedY = localY / rect.height - 0.5;

    cardRef.current.style.setProperty("--spotlight-x", `${localX}px`);
    cardRef.current.style.setProperty("--spotlight-y", `${localY}px`);
    cardRef.current.style.setProperty("--spotlight-color", spotlightColor);
    cardRef.current.style.setProperty("--card-rotate-x", `${normalizedY * -3.5}deg`);
    cardRef.current.style.setProperty("--card-rotate-y", `${normalizedX * 4.5}deg`);
  };

  const handlePointerLeave: React.PointerEventHandler<HTMLDivElement> = (event) => {
    onPointerLeave?.(event);
    cardRef.current?.style.setProperty("--card-rotate-x", "0deg");
    cardRef.current?.style.setProperty("--card-rotate-y", "0deg");
  };

  return (
    <div
      ref={cardRef}
      className={cn("reactbits-spotlight-card", className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </div>
  );
}
