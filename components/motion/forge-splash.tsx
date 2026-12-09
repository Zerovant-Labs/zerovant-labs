"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

const WORDMARK = "Zerovant Labs";
const EYEBROW = "SECURE PROTOCOLS · APPLIED CRYPTOGRAPHY";

const FIRST_STRIKE_S = 0.24;
const STRIKE_EVERY_S = 0.095;
const LETTER_DUR_S = 0.42;
const DOT_DROP_DUR_S = 0.48;
const HOLD_S = 0.48;
const FLIGHT_S = 0.85;
const SPARKS_PER_LETTER = 9;

interface SparkSpec {
  x: number;
  y: number;
  fall: number;
  size: number;
  duration: number;
}

function hash01(seed: number): number {
  const n = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function sparksFor(seed: number, count: number): SparkSpec[] {
  const round = (v: number) => Math.round(v * 10) / 10;
  return Array.from({ length: count }, (_, idx) => {
    const angle = -Math.PI * (0.1 + 0.8 * hash01(seed * 31 + idx));
    const reach = 42 + 82 * hash01(seed * 17 + idx * 3);
    return {
      x: round(Math.cos(angle) * reach),
      y: round(Math.sin(angle) * reach),
      fall: round(28 + 46 * hash01(seed * 7 + idx * 11)),
      size: round(3 + 3.2 * hash01(seed * 5 + idx)),
      duration: round(0.55 + 0.32 * hash01(seed * 13 + idx * 5)),
    };
  });
}

function WaapiSpark({
  spark,
  at,
  go,
}: {
  spark: SparkSpec;
  at: number;
  go: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!go || !el || animRef.current) return;
    animRef.current = el.animate(
      [
        { opacity: 0, transform: "translate3d(0px, 0px, 0)" },
        { opacity: 1, transform: "translate3d(0px, 0px, 0)", offset: 0.02 },
        {
          opacity: 1,
          transform: `translate3d(${spark.x * 0.6}px, ${spark.y * 0.6}px, 0)`,
          offset: 0.4,
        },
        {
          opacity: 0,
          transform: `translate3d(${spark.x}px, ${spark.y + spark.fall}px, 0)`,
        },
      ],
      {
        duration: spark.duration * 1000,
        delay: at * 1000,
        easing: "ease-out",
        fill: "both",
      }
    );
  }, [go, spark, at]);

  useEffect(() => {
    return () => {
      animRef.current?.cancel();
      animRef.current = null;
    };
  }, []);

  return (
    <span
      ref={ref}
      style={{ opacity: 0, width: `${spark.size}px`, height: `${spark.size}px` }}
      className="fg-spark pointer-events-none absolute rounded-full will-change-transform"
    />
  );
}

function Sparks({
  seed,
  count,
  at,
  go,
}: {
  seed: number;
  count: number;
  at: number;
  go: boolean;
}) {
  const items = useMemo(() => sparksFor(seed, count), [seed, count]);
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[0.1em] left-1/2 size-0"
    >
      {items.map((spark, idx) => (
        <WaapiSpark key={idx} spark={spark} at={at} go={go} />
      ))}
    </span>
  );
}

type SplashStage = "dark" | "forge" | "handoff" | "skip" | "done";

const COOLING_COLORS = ["#F5EAFF", "#C9A8FF", "#9966FF", "#F5F3EF"];

let hasPlayedOnLoad = false;

export function ForgeSplash() {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const wordLineRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);
  const finishedRef = useRef(false);
  const skipFnRef = useRef<() => void>(() => {});
  const joltX = useMotionValue(0);

  const [mounted, setMounted] = useState(false);
  const [stage, setStage] = useState<SplashStage>("dark");

  const schedule = useMemo(() => {
    const chars = Array.from(WORDMARK);
    let stepCounter = 0;
    const entries = chars.map((char) => {
      if (char === " ") {
        return { char, isSpace: true as const, strikeAt: 0, impactAt: 0, step: -1 };
      }
      const step = stepCounter;
      stepCounter += 1;
      const strikeAt = FIRST_STRIKE_S + step * STRIKE_EVERY_S;
      const impactAt = strikeAt + LETTER_DUR_S * 0.35;
      return { char, isSpace: false as const, strikeAt, impactAt, step };
    });

    const dotAt = FIRST_STRIKE_S + stepCounter * STRIKE_EVERY_S + 0.06;
    const dotImpactAt = dotAt + DOT_DROP_DUR_S;
    const handoffAt = dotImpactAt + HOLD_S;
    return { entries, dotAt, dotImpactAt, handoffAt };
  }, []);

  const dismiss = useCallback(() => {
    skipFnRef.current();
  }, []);

  useEffect(() => {
    setMounted(true);
    if (prefersReduced || hasPlayedOnLoad) {
      hasPlayedOnLoad = true;
      setStage("done");
      return;
    }

    hasPlayedOnLoad = true;
    document.documentElement.setAttribute("data-splash", "on");

    const timers: number[] = [];
    let unmounted = false;
    let handedOff = false;
    let flightControl: ReturnType<typeof animate> | null = null;
    let joltControl: ReturnType<typeof animate> | null = null;

    const later = (seconds: number, fn: () => void) => {
      const id = window.setTimeout(fn, seconds * 1000);
      timers.push(id);
      return id;
    };

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      document.documentElement.removeAttribute("data-splash");
      setStage("done");
    };

    const jolt = (intensity: number) => {
      if (unmounted) return;
      joltControl?.stop();
      joltControl = animate(joltX, [0, -intensity, intensity * 0.6, 0], {
        duration: 0.16,
      });
    };

    const handoff = () => {
      if (handedOff || unmounted) return;
      handedOff = true;
      setStage("handoff");

      const wordEl = wordLineRef.current;
      const anchorEl = document.querySelector<HTMLElement>(
        "[data-wordmark-anchor]"
      );
      if (!wordEl || !anchorEl) {
        later(0.35, finish);
        return;
      }

      const fromBox = wordEl.getBoundingClientRect();
      const toBox = anchorEl.getBoundingClientRect();
      if (fromBox.height <= 0) {
        later(0.35, finish);
        return;
      }

      flightControl = animate(
        wordEl,
        {
          x: [0, toBox.left - fromBox.left],
          y: [0, toBox.top - fromBox.top],
          scale: [1, toBox.height / fromBox.height],
        },
        {
          duration: FLIGHT_S,
          ease: [0.7, 0, 0.2, 1],
        }
      );
      flightControl.then(finish);
    };

    const beginForge = () => {
      if (startedRef.current || unmounted) return;
      startedRef.current = true;
      setStage("forge");

      schedule.entries.forEach((entry) => {
        if (!entry.isSpace) {
          later(entry.impactAt, () => jolt(2));
        }
      });
      later(schedule.dotImpactAt, () => jolt(3.5));
      later(schedule.handoffAt, handoff);
    };

    const handleSkip = () => {
      if (handedOff || unmounted) return;
      handedOff = true;
      startedRef.current = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
      setStage("skip");
      later(0.3, finish);
    };

    skipFnRef.current = handleSkip;

    if (typeof document.fonts?.ready?.then === "function") {
      document.fonts.ready.then(() => {
        if (!unmounted) beginForge();
      });
    }
    later(0.65, beginForge);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unmounted = true;
      flightControl?.stop();
      joltControl?.stop();
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.removeAttribute("data-splash");
    };
  }, [prefersReduced, schedule, joltX]);

  if (!mounted || prefersReduced || stage === "done") return null;

  const forging = stage === "forge" || stage === "handoff";

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Zerovant Labs forged wordmark intro"
      onPointerDown={dismiss}
      className="fg-splash fixed inset-0 z-[100] grid cursor-pointer place-items-center overflow-hidden px-4 text-[#f5f3ef]"
    >
      {/* Solid dark workshop backdrop fading smoothly during flight */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === "handoff" || stage === "skip" ? 0 : 1 }}
        transition={{
          duration: stage === "skip" ? 0.28 : FLIGHT_S * 0.85,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-0 bg-[#141414]"
      />

      {/* Violet anvil forge core glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: stage === "forge" ? 1 : 0,
          scale: stage === "forge" ? 1 : 1.18,
        }}
        transition={{
          duration: stage === "forge" ? schedule.handoffAt : 0.45,
          ease: "easeOut",
        }}
        className="fg-splash-heat pointer-events-none absolute size-[70vmin] rounded-full"
      />

      {/* Recoiling anvil wordmark stage */}
      <motion.div
        style={{ x: joltX }}
        animate={{ opacity: stage === "skip" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div
          ref={wordLineRef}
          className="fg-logo relative flex origin-top-left items-baseline whitespace-nowrap leading-none text-[clamp(26px,8.2vw,132px)] will-change-transform"
        >
          {/* Hairline anvil floor expanding on start */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{
              opacity: stage === "forge" ? 1 : 0,
              scaleX: 1,
            }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-[-6%] bottom-[0.02em] h-px bg-white/15"
          />

          {schedule.entries.map((entry, idx) => {
            if (entry.isSpace) {
              return (
                <span
                  key={`space-${idx}`}
                  className="inline-block w-[0.26em]"
                />
              );
            }

            return (
              <span key={`${entry.char}-${idx}`} className="relative inline-block">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={
                    forging
                      ? {
                          opacity: 1,
                          y: ["-0.32em", "0em", "0em"],
                          scaleY: [1.1, 0.82, 1],
                          scaleX: [0.94, 1.14, 1],
                          color: COOLING_COLORS,
                        }
                      : { opacity: 0 }
                  }
                  transition={{
                    opacity: { duration: 0.05, delay: entry.strikeAt },
                    y: {
                      duration: LETTER_DUR_S,
                      delay: entry.strikeAt,
                      times: [0, 0.35, 1],
                      ease: "easeOut",
                    },
                    scaleY: {
                      duration: LETTER_DUR_S,
                      delay: entry.strikeAt,
                      times: [0, 0.35, 1],
                    },
                    scaleX: {
                      duration: LETTER_DUR_S,
                      delay: entry.strikeAt,
                      times: [0, 0.35, 1],
                    },
                    color: {
                      duration: 1.25,
                      delay: entry.strikeAt + 0.08,
                      times: [0, 0.2, 0.55, 1],
                    },
                  }}
                  className="inline-block origin-bottom select-none"
                >
                  {entry.char}
                </motion.span>

                {/* Compositor radial impact puddle */}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={forging ? { opacity: [0, 1, 0] } : { opacity: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: entry.impactAt,
                    times: [0, 0.15, 1],
                  }}
                  className="fg-splash-flash pointer-events-none absolute inset-x-[-25%] bottom-[-0.08em] h-[0.16em]"
                />

                <Sparks
                  seed={idx + 1}
                  count={SPARKS_PER_LETTER}
                  at={entry.impactAt}
                  go={forging}
                />
              </span>
            );
          })}

          {/* Signature gravity-dropped violet ember full stop */}
          <span className="relative inline-block">
            <motion.span
              initial={{ opacity: 0 }}
              animate={
                forging
                  ? {
                      opacity: 1,
                      y: ["-1.6em", "0em", "-0.06em", "0em"],
                    }
                  : { opacity: 0 }
              }
              transition={{
                opacity: { duration: 0.05, delay: schedule.dotAt },
                y: {
                  duration: DOT_DROP_DUR_S + 0.2,
                  delay: schedule.dotAt,
                  times: [0, 0.7, 0.85, 1],
                  ease: "easeIn",
                },
              }}
              className="fg-ember inline-block select-none text-[#9966ff]"
            >
              .
            </motion.span>
            <Sparks
              seed={99}
              count={SPARKS_PER_LETTER * 2}
              at={schedule.dotImpactAt}
              go={forging}
            />
          </span>
        </div>

        {/* Tracking-squeeze technical eyebrow under anvil baseline */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.48em" }}
          animate={{
            opacity: stage === "forge" ? 0.82 : 0,
            letterSpacing: stage === "forge" ? "0.28em" : "0.48em",
          }}
          transition={{
            duration: stage === "forge" ? 0.85 : 0.22,
            delay: stage === "forge" ? schedule.dotImpactAt - 0.1 : 0,
          }}
          className="absolute top-[calc(100%+24px)] whitespace-nowrap font-mono text-[10px] uppercase text-[#a3a3a3] sm:text-[11px]"
        >
          {EYEBROW}
        </motion.p>
      </motion.div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        className="tactile-press fixed bottom-8 z-20 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#bdbdbd] hover:border-[#9966ff] hover:text-white"
        style={{
          opacity: stage === "handoff" || stage === "skip" ? 0 : 1,
          transition: "opacity 180ms ease",
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
