"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/content/site";

const INQUIRY_TOPICS = [
  {
    id: "partnership",
    label: "Technical Partnership & Integration",
    subject: "Zerovant Labs — Technical Collaboration",
    description:
      "Discuss integrating ZekCap private credit rails or TokenScope Token-2022 invariant gates into your workflow.",
  },
  {
    id: "research",
    label: "Research & Cryptographic Review",
    subject: "Zerovant Labs — Research & Cryptography",
    description:
      "Connect on zero-knowledge proof verification, Stellar/Soroban architecture, or Solana SBF invariant fuzzing.",
  },
  {
    id: "security",
    label: "Responsible Security Disclosure",
    subject: "Zerovant Labs — Security Disclosure",
    description:
      "Report reproducibility steps or protocol edge cases privately prior to opening public GitHub issues.",
  },
];

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-7 sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Verified Contact Channel
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="break-all font-serif text-3xl tracking-tight text-[var(--text-primary)] underline decoration-[var(--border)] underline-offset-8 hover:text-[var(--accent)] sm:text-5xl"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="size-3.5 text-[var(--accent)]" />
                  <span>Copied address</span>
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="size-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-inverse)] px-4 py-2.5 font-mono text-xs text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
            >
              <Mail aria-hidden="true" className="size-3.5" />
              <span>Compose email</span>
            </a>
          </div>
        </div>
        <p role="status" aria-live="polite" className="sr-only">
          {copied ? `Copied ${SITE_CONFIG.contactEmail} to clipboard.` : ""}
        </p>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Automated webform relay credentials are intentionally omitted from
          this local build to avoid unbacked submissions. Use direct email
          above so messages reach maintainers reliably.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {INQUIRY_TOPICS.map((topic) => (
          <div
            key={topic.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6"
          >
            <div>
              <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                {topic.label}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {topic.description}
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                  topic.subject
                )}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
              >
                <span>Open mail draft</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
