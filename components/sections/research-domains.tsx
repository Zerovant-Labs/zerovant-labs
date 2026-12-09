"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ENGINEERING_DOMAINS } from "@/lib/content/domains";
import { APPLE_SNAP_SPRING, APPLE_SPRING } from "@/lib/motion/springs";
import { cn } from "@/lib/utils";

function DomainDiagram({ domainId }: { domainId: string }) {
  if (domainId === "protocol-security") {
    return (
      <svg viewBox="0 0 420 240" fill="none" className="h-auto w-full">
        <rect
          x="20"
          y="20"
          width="380"
          height="200"
          rx="12"
          stroke="var(--border)"
          strokeDasharray="4 4"
        />
        <rect
          x="46"
          y="86"
          width="96"
          height="68"
          rx="8"
          fill="var(--bg-canvas)"
          stroke="var(--border)"
        />
        <rect
          x="162"
          y="70"
          width="96"
          height="100"
          rx="8"
          fill="var(--accent-surface)"
          stroke="var(--accent)"
        />
        <rect
          x="278"
          y="86"
          width="96"
          height="68"
          rx="8"
          fill="var(--bg-canvas)"
          stroke="var(--border)"
        />
        <path
          d="M 142 120 H 162 M 258 120 H 278"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text
          x="94"
          y="124"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[10px]"
        >
          SBF ELF
        </text>
        <text
          x="210"
          y="116"
          textAnchor="middle"
          className="fill-[var(--accent)] font-mono text-[10px] font-medium"
        >
          Mollusk SVM
        </text>
        <text
          x="210"
          y="134"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[9px]"
        >
          Token-2022
        </text>
        <text
          x="326"
          y="124"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[10px]"
        >
          SARIF 2.1
        </text>
      </svg>
    );
  }

  if (domainId === "financial-infrastructure") {
    return (
      <svg viewBox="0 0 420 240" fill="none" className="h-auto w-full">
        {[70, 150, 230, 310].map((x, idx) => (
          <g key={x}>
            <rect
              x={x - 32}
              y="32"
              width="64"
              height="40"
              rx="8"
              fill="var(--bg-canvas)"
              stroke="var(--border)"
            />
            <text
              x={x}
              y="56"
              textAnchor="middle"
              className="fill-[var(--text-primary)] font-mono text-[9px]"
            >
              {["tUSDC", "tEURC", "tUSDT0", "tETH"][idx]}
            </text>
            <line
              x1={x}
              y1="72"
              x2="210"
              y2="128"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
          </g>
        ))}
        <rect
          x="105"
          y="128"
          width="210"
          height="54"
          rx="10"
          fill="var(--accent-surface)"
          stroke="var(--accent)"
        />
        <text
          x="210"
          y="153"
          textAnchor="middle"
          className="fill-[var(--accent)] font-mono text-[10px] font-medium"
        >
          creditControllerV3
        </text>
        <text
          x="210"
          y="169"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[9px]"
        >
          Single USD risk cap
        </text>
      </svg>
    );
  }

  if (domainId === "applied-cryptography") {
    return (
      <svg viewBox="0 0 420 240" fill="none" className="h-auto w-full">
        <circle
          cx="126"
          cy="120"
          r="60"
          stroke="var(--border)"
          strokeDasharray="4 4"
        />
        <circle cx="126" cy="120" r="34" stroke="var(--accent)" />
        <text
          x="126"
          y="116"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[10px]"
        >
          12,058 R1CS
        </text>
        <text
          x="126"
          y="132"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[9px]"
        >
          BN254 Witness
        </text>
        <line
          x1="186"
          y1="120"
          x2="246"
          y2="120"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <rect
          x="246"
          y="78"
          width="136"
          height="84"
          rx="10"
          fill="var(--bg-canvas)"
          stroke="var(--border)"
        />
        <text
          x="314"
          y="114"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[10px]"
        >
          Scalar Guard
        </text>
        <text
          x="314"
          y="132"
          textAnchor="middle"
          className="fill-[var(--accent)] font-mono text-[9px]"
        >
          bytes &lt; R_BE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 240" fill="none" className="h-auto w-full">
      <rect
        x="48"
        y="38"
        width="324"
        height="46"
        rx="8"
        fill="var(--bg-canvas)"
        stroke="var(--border)"
      />
      <text
        x="210"
        y="65"
        textAnchor="middle"
        className="fill-[var(--text-primary)] font-mono text-[10px]"
      >
        Deterministic Builds + Manifest Parity
      </text>
      <rect
        x="48"
        y="104"
        width="154"
        height="86"
        rx="8"
        fill="var(--accent-surface)"
        stroke="var(--accent)"
      />
      <text
        x="125"
        y="150"
        textAnchor="middle"
        className="fill-[var(--accent)] font-mono text-[10px]"
      >
        Caatinga 21 Instances
      </text>
      <rect
        x="218"
        y="104"
        width="154"
        height="86"
        rx="8"
        fill="var(--bg-canvas)"
        stroke="var(--border)"
      />
      <text
        x="295"
        y="150"
        textAnchor="middle"
        className="fill-[var(--text-primary)] font-mono text-[10px]"
      >
        12 Rust Crates
      </text>
    </svg>
  );
}

export function ResearchDomains() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(ENGINEERING_DOMAINS[0].id);
  const current =
    ENGINEERING_DOMAINS.find((d) => d.id === activeId) ??
    ENGINEERING_DOMAINS[0];

  return (
    <Section id="domains" className="bg-[var(--bg-surface)]">
      <Container>
        <div>
          <SectionLabel>Engineering Domains</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
            Verification across cryptography, runtime, and state.
          </h2>

          {/* Apple Single-Row Segmented Control Dock */}
          <div className="mt-7">
            <div
              role="tablist"
              aria-label="Engineering discipline switcher"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-canvas)] p-1.5"
            >
              {ENGINEERING_DOMAINS.map((domain) => {
                const active = domain.id === activeId;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(domain.id)}
                    className={cn(
                      "tactile-press relative rounded-xl px-3.5 py-2 font-mono text-xs transition-colors sm:px-4",
                      active
                        ? "text-[var(--text-on-inverse)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="domain-dock-pill"
                        transition={
                          prefersReduced ? { duration: 0 } : APPLE_SPRING
                        }
                        className="absolute inset-0 rounded-xl bg-[var(--bg-inverse)]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {domain.index} · {domain.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Focused Interactive Stage Container */}
        <div className="glass-surface mt-8 overflow-hidden rounded-2xl p-6 sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={prefersReduced ? { duration: 0 } : APPLE_SNAP_SPRING}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
            >
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-canvas)] p-5 lg:col-span-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  <span>Topology · {current.index}</span>
                  <span className="text-[var(--accent)]">{current.title}</span>
                </div>
                <DomainDiagram domainId={current.id} />
              </div>

              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  {current.subtitle}
                </p>
                <h3 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {current.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {current.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
                  <Link
                    href={current.linkedRoute}
                    className="tactile-press group inline-flex items-center gap-2 rounded-full bg-[var(--bg-inverse)] px-5 py-2.5 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
                  >
                    <span>{current.linkedLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
