"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface PipelineStage {
  id: string;
  step: string;
  title: string;
  crate: string;
  detail: string;
}

const STAGES: PipelineStage[] = [
  {
    id: "target",
    step: "01",
    title: "Target & Input Spec",
    crate: "tokenscope-cli / serve",
    detail:
      "Accepts any Solana Program ID, Explorer link (mainnet, devnet, testnet), optional Anchor 0.30+ IDL, or multi-step BatchSpec JSON via CLI or POST /api/sbf-run.",
  },
  {
    id: "scenarios",
    step: "02",
    title: "Scenarios & ELF Fetch",
    crate: "tokenscope-scenarios",
    detail:
      "Loads live SBF ELF bytecode from RPC (or local target binaries) alongside seeded, extended, guided, or model-driven TokenReferenceModel instruction sequences.",
  },
  {
    id: "mollusk",
    step: "03",
    title: "Un-Mocked Mollusk SVM",
    crate: "tokenscope-executor",
    detail:
      "Executes SBF bytecodes in-process (~43.2 us per instruction) against the bundled mainnet-snapshot Token-2022 program ELF (mollusk-svm-programs-token-2022 0.16.2).",
  },
  {
    id: "invariants",
    step: "04",
    title: "Decoded Account Invariants",
    crate: "tokenscope-invariants",
    detail:
      "Decodes raw account buffers directly after each step rather than relying on receipts, evaluating 13 built-in invariants (6 core + 7 --extended) including INV-ACCT-001 and INV-SOLV-001.",
  },
  {
    id: "shrinker",
    step: "05",
    title: "Delta-Minimized Shrinker",
    crate: "tokenscope-shrinker",
    detail:
      "Reduces failing sequences down to deterministic, replayable minimal witnesses (`tokenscope minimize` & `tokenscope replay`) for direct reproduction.",
  },
  {
    id: "sarif",
    step: "06",
    title: "Safety Score & SARIF 2.1.0",
    crate: "tokenscope-report",
    detail:
      "Outputs 0–100 Safety Score assessments alongside JSON, Markdown, JUnit, and OASIS SARIF 2.1.0 security gate reports compatible with GitHub Code Scanning.",
  },
];

export function TokenScopePipeline() {
  const [selectedId, setSelectedId] = useState(STAGES[2].id);
  const current = STAGES.find((s) => s.id === selectedId) ?? STAGES[0];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            Interactive Verification Pipeline
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Select any pipeline stage across the 12-crate Rust workspace.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Target → SVM → Invariants → SARIF
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((stage) => {
          const active = stage.id === selectedId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              aria-pressed={active}
              className={cn(
                "relative flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors",
                active
                  ? "border-[var(--accent)] bg-[var(--accent-surface)]"
                  : "border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--text-muted)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="tokenscope-pipeline-indicator"
                  className="absolute inset-x-3 top-0 h-0.5 bg-[var(--accent)]"
                />
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                Stage {stage.step}
              </span>
              <span className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-2xl text-[var(--text-primary)]">
            {current.title}
          </h3>
          <span className="font-mono text-[11px] text-[var(--accent)]">
            {current.crate}
          </span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {current.detail}
        </p>
      </motion.div>
    </div>
  );
}
