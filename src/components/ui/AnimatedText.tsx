"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  mode?: "chars" | "words";
  once?: boolean;
}

export default function AnimatedText({
  text,
  className,
  stagger = 0.06,
  delay = 0,
  mode = "chars",
  once = true,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, margin: "-40px" });

  const items = mode === "chars" ? text.split("") : text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <motion.span
      ref={ref}
      className={cn("inline-flex flex-wrap", className)}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {items.map((item, i) => (
        <motion.span
          key={i}
          className="inline-block overflow-hidden"
          style={{ display: "inline-block" }}
        >
          <motion.span
            className="inline-block"
            variants={child}
          >
            {item === " " ? "\u00A0" : item}
            {mode === "words" && i < items.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </motion.span>
      ))}
    </motion.span>
  );
}
