"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function RollingLine({
  text,
  index = 0,
  className,
}: {
  text: string;
  index?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={cn("zv-line block pb-[0.06em]", className)}>
      <span className="sr-only">{text} </span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial={prefersReduced ? false : { y: 10 }}
        animate={{ y: 0 }}
        transition={{
          delay: 0.05 + index * 0.08,
          duration: 0.55,
          ease: EASE_OUT,
        }}
      >
        {words.map((word, wIdx) => (
          <Fragment key={`${word}-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, cIdx) => (
                <span key={`${char}-${cIdx}`} className="zv-letter">
                  {char}
                </span>
              ))}
            </span>
            {wIdx < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </span>
  );
}
