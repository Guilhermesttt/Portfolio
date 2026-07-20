import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary" | "outline" | "ghost";

interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  default: "badge--default",
  secondary: "badge--secondary",
  outline: "badge--outline",
  ghost: "badge--ghost",
};

function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn("ui-badge", variants[variant], className)}
      {...props}
    />
  );
}

export { Badge };
export type { BadgeProps };
