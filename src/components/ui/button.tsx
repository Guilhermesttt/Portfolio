import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon" | "none"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    const baseStyles = "ui-button inline-flex items-center justify-center whitespace-nowrap font-display text-sm uppercase tracking-wider focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      default: "ui-button--default",
      outline: "ui-button--outline",
      ghost: "ui-button--ghost",
    }

    const sizes = {
      default: "h-12 px-6 py-2",
      sm: "h-10 rounded-md px-4",
      lg: "h-14 rounded-md px-8",
      icon: "h-12 w-12",
      none: "",
    }

    return (
      <Comp
        data-slot="button"
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
