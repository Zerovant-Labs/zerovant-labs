"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const CONTOURS = [
  "M 36 320 C 120 120, 290 60, 460 175 C 580 256, 650 385, 764 230",
  "M 48 355 C 145 162, 305 102, 456 208 C 566 284, 645 415, 756 266",
  "M 62 390 C 170 205, 320 146, 452 242 C 554 316, 636 445, 746 302",
  "M 76 426 C 195 248, 336 190, 448 276 C 544 348, 626 474, 736 338",
  "M 92 462 C 222 290, 352 234, 444 310 C 534 380, 616 502, 724 374",
  "M 110 496 C 248 332, 368 278, 440 344 C 524 414, 606 528, 712 410",
];

const VIOLET_NODES = [
  { cx: 290, cy: 132, r: 4 },
  { cx: 456, cy: 208, r: 5 },
  { cx: 616, cy: 332, r: 4 },
  { cx: 448, cy: 276, r: 3.5 },
];

export function ContourField() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-end overflow-hidden opacity-75 lg:w-[62%]"
    >
      <motion.div style={{ y }} className="w-full max-w-[780px] pr-2">
        <svg
          viewBox="0 0 800 560"
          fill="none"
          className="h-auto w-full text-[var(--border)]"
        >
          {/* Orthogonal calibration grid */}
          <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1">
            <line x1="80" y1="40" x2="80" y2="520" strokeDasharray="3 6" />
            <line x1="290" y1="40" x2="290" y2="520" strokeDasharray="3 6" />
            <line x1="456" y1="40" x2="456" y2="520" strokeDasharray="3 6" />
            <line x1="616" y1="40" x2="616" y2="520" strokeDasharray="3 6" />
            <line x1="40" y1="208" x2="760" y2="208" strokeDasharray="3 6" />
            <line x1="40" y1="332" x2="760" y2="332" strokeDasharray="3 6" />
          </g>

          {/* Mathematical contour family */}
          {CONTOURS.map((d, idx) => (
            <motion.path
              key={d}
              d={d}
              stroke={
                idx === 1
                  ? "var(--accent)"
                  : "var(--text-primary)"
              }
              strokeOpacity={idx === 1 ? 0.42 : 0.22 - idx * 0.02}
              strokeWidth={idx === 1 ? 1.5 : 1.1}
              initial={prefersReduced ? false : { pathLength: 0.35, opacity: 0.45 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.9,
                delay: prefersReduced ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}

          {/* Restrained violet intersection nodes */}
          {VIOLET_NODES.map((node, i) => (
            <motion.g key={`${node.cx}-${node.cy}`}>
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={node.r + 7}
                stroke="var(--accent)"
                strokeOpacity="0.28"
                strokeWidth="1"
                initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReduced ? 0 : 0.65 + i * 0.08,
                }}
              />
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill="var(--brand-violet)"
                initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : 0.72 + i * 0.08,
                }}
              />
            </motion.g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
