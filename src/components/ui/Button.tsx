"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", pulse, children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-sans tracking-widest uppercase text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-40 cursor-pointer";

    const variants = {
      primary: "bg-white text-black hover:bg-[#d4d4d4]",
      secondary: "bg-[#141414] text-white border border-[#2a2a2a] hover:border-white",
      ghost: "text-[#6b6b6b] hover:text-white",
      outline: "border border-white text-white hover:bg-white hover:text-black",
    };

    const sizes = {
      sm: "h-8 px-4 text-[10px]",
      md: "h-11 px-6",
      lg: "h-14 px-10 text-sm",
    };

    if (pulse) {
      return (
        <motion.button
          ref={ref}
          className={cn(base, variants[variant], sizes[size], className)}
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          {...(props as React.ComponentProps<typeof motion.button>)}
        >
          {children}
        </motion.button>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
