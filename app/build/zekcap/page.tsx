import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, AlertTriangle } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ChangelogTimeline } from "@/components/ui/changelog-timeline";
import { ZekCapDiagram } from "@/components/projects/zekcap-diagram";
import { getProjectBySlug } from "@/lib/content/projects";
import { ZEKCAP_MILESTONES } from "@/lib/content/timelines";

export const metadata: Metadata = {
  title: "ZekCap Case Study",
  description:
    "Privacy-preserving DeFi lending infrastructure on Stellar Soroban Protocol 30 Testnet using BN254 Groth16 proofs.",
};

const TESTNET_BENCHMARKS = [
  { metric: "R1CS Constraints / Public Signals", value: "12,058 / 18" },
  { metric: "Proving Key / Circuit WASM", value: "11.4 MB / 3.1 MB" },
  { metric: "Single-thread Node Proving (p50 / p95)", value: "2,098 ms / 2,181 ms" },
  { metric: "zkVerifierV3 On-Chain Verification", value: "33.9M instructions · 13,953 stroops" },
  { metric: "Full Borrow Execution", value: "47.0M instructions" },
  { metric: "Repay Execution", value: "4.3M instructions · 32,114 stroops" },
];

export default function ZekCapCaseStudyPage() {
  const project = getProjectBySlug("zekcap")!;

  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <Link
            href="/build"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            <span>Back to Build Directory</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex size-14 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0d14] p-2">
              <Image
                src={project.logo}
                alt={project.logoAlt}
                width={48}
                height={48}
                className="size-full object-contain"
              />
            </div>
            <div>
              <SectionLabel>{project.shortLabel}</SectionLabel>
              <h1 className="mt-2 font-serif text-5xl tracking-tight text-[var(--text-primary)] sm:text-6xl">
                {project.name}
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-surface)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)]">
            <AlertTriangle aria-hidden="true" className="size-4 text-[var(--accent)]" />
            <span>
              Runs on Stellar Testnet (Protocol 30). Not audited by an external
              third party. Project-issued test tokens only.
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-inverse)] px-5 py-3 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
            >
              <span>Launch ZekCap at zekcap.tech</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <span>github.com/Zerovant-Labs/ZekCap</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </Container>
      </AuroraBackground>

      <Section>
        <Container className="space-y-12">
          <ZekCapDiagram />

          {/* Deployed Testnet Contract IDs & Measured Benchmarks */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Measured Cryptography & Gas Benchmarks</SectionLabel>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                Measured on AMD Ryzen 5 7500F (Node v22.13.1) & Stellar
                Testnet V3 evidence runs (`scripts/benchmark-v3.ts`).
              </p>
              <dl className="mt-6 divide-y divide-[var(--border-subtle)]">
                {TESTNET_BENCHMARKS.map((row) => (
                  <div
                    key={row.metric}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm"
                  >
                    <dt className="text-[var(--text-secondary)]">
                      {row.metric}
                    </dt>
                    <dd className="font-mono text-xs font-medium text-[var(--text-primary)]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Verified Core V3 Testnet IDs</SectionLabel>
              <div className="mt-6 space-y-4">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    zkVerifierV3
                  </p>
                  <p className="mt-1.5 break-all font-mono text-xs text-[var(--text-primary)]">
                    CD6V5JVTVBFWAW66FVV2J6443TT7ZZLM5HIQS354IIXJAKSRXXVMNG7X
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    creditControllerV3
                  </p>
                  <p className="mt-1.5 break-all font-mono text-xs text-[var(--text-primary)]">
                    CB3RW7J5Y5BKENJMMUCN4Q4WHWKS4VAT4A6DNIQHOKQUXPEEOO5JJFDO
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Collateral discount policy tiers verified against controller
                  history: Quartz (150%), Onyx (130%), Sapphire (100%), Emerald
                  (90%), Diamond (70%). Late payments lock discounted tiers.
                </p>
              </div>
            </div>
          </div>

          {/* Shipped vs Limitations & Roadmap */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Shipped on Testnet</SectionLabel>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.shippedCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Known Limitations & Roadmap Boundaries</SectionLabel>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.limitationsAndRoadmap.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[var(--text-muted)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Verified Interface Screenshots */}
          <div>
            <SectionLabel>Verified Application Captures</SectionLabel>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1200}
                    height={750}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  <figcaption className="border-t border-[var(--border-subtle)] px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <ChangelogTimeline
            entries={ZEKCAP_MILESTONES}
            title="ZekCap V3 · Protocol Delivery Timeline"
            status={{
              ref: "main",
              commit: "c45b26f",
              note: "Stellar Protocol 30 Testnet · 21 Caatinga-managed instances",
            }}
            defaultExpanded={ZEKCAP_MILESTONES[0]?.id}
            historyHref={project.repoUrl}
            historyLabel="Inspect commits & DEPLOYMENT.md on GitHub"
          />
        </Container>
      </Section>
    </>
  );
}
