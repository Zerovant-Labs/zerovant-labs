"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FlowNode {
  id: string;
  step: string;
  title: string;
  layer: string;
  detail: string;
}

const ZEKCAP_NODES: FlowNode[] = [
  {
    id: "prover",
    step: "01",
    title: "Browser Web Worker Prover",
    layer: "Client · snarkjs (BN254)",
    detail:
      "Runs CreditAuthorizationV3 (12,058 R1CS constraints, 18 public signals) inside the browser against SHA-256 verified WASM and zkey artifacts. Raw borrower income and debt remain local.",
  },
  {
    id: "market",
    step: "02",
    title: "marketV3 (tUSDC, tEURC, tUSDT0, tETH)",
    layer: "Soroban Contract Layer",
    detail:
      "Entry point receiving borrower proofs and XLM collateral via direct SAC transfer. Maintains snapshot tier parameters per loan without reverse callback edges.",
  },
  {
    id: "controller",
    step: "03",
    title: "creditControllerV3",
    layer: "Global Shared Exposure",
    detail:
      "Stores one unified USD risk exposure ledger per credit ID across all four asset markets. Enforces #69 RiskBoundExceeded, #50 Replay nullifiers, and earned collateral tier history.",
  },
  {
    id: "verifier",
    step: "04",
    title: "zkVerifierV3 + Registries",
    layer: "Verification & Policy State",
    detail:
      "Rejects non-canonical scalar encodings (>= R_BE) before BN254 Groth16 pairing verification against active Merkle issuer roots and immutable policy versions.",
  },
  {
    id: "vaults",
    step: "05",
    title: "Dual-Tranche LendingVault & Reflector Oracle",
    layer: "Capital & Price Feeds",
    detail:
      "Separates senior Lend liquidity from junior first-loss Cover liquidity per asset, pricing borrow caps and health ratios against live Reflector proxy feeds.",
  },
];

export function ZekCapDiagram() {
  const [selectedId, setSelectedId] = useState(ZEKCAP_NODES[0].id);
  const current =
    ZEKCAP_NODES.find((n) => n.id === selectedId) ?? ZEKCAP_NODES[0];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            Interactive Acyclic Call Graph
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Click any stage to inspect contract boundaries across the 21
            Testnet instances.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Market → Controller → Verifier
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
        {ZEKCAP_NODES.map((node) => {
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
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
                  layoutId="zekcap-diagram-indicator"
                  className="absolute inset-x-3 top-0 h-0.5 bg-[var(--accent)]"
                />
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                Step {node.step}
              </span>
              <span className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                {node.title}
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
            {current.layer}
          </span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {current.detail}
        </p>
      </motion.div>
    </div>
  );
}
