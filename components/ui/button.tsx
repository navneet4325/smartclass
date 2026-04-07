import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_10px_35px_-18px_hsl(var(--primary))] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-18px_hsl(var(--primary))]",
        secondary:
          "bg-secondary/80 text-secondary-foreground hover:bg-secondary/95",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground",
        outline:
          "border border-border/80 bg-card/60 text-foreground hover:bg-card/90",
        gradient:
          "bg-gradient-to-r from-primary via-cyan-400 to-accent text-primary-foreground shadow-[0_16px_45px_-18px_rgba(56,189,248,0.55)] hover:-translate-y-0.5",
        destructive:
          "bg-destructive text-white shadow-[0_10px_35px_-18px_hsl(var(--destructive))] hover:-translate-y-0.5"
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-2xl px-6 text-sm",
        icon: "size-11 rounded-2xl"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };

