import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ChangelogTimeline } from "@/components/ui/changelog-timeline";
import { Meteors } from "@/components/ui/meteors";
import { SITE_CONFIG } from "@/lib/content/site";
import { COMPANY_MILESTONES } from "@/lib/content/timelines";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Zerovant Labs philosophy, public open-source contributors, and chronological protocol delivery ledger.",
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Truthful capability boundaries",
    body: "We separate Testnet prototypes, internal hardening assessments, and v0.1.0 engines cleanly from independent audits or mainnet readiness. Every repository publishes a concrete limitations file.",
  },
  {
    index: "02",
    title: "Un-mocked runtime verification",
    body: "Unit assertions on toy mocks obscure real failure modes. TokenScope runs live SBF bytecode against mainnet-snapshot Token-2022 binaries; ZekCap validates proofs against live Soroban contracts.",
  },
  {
    index: "03",
    title: "Defense against silent algebraic aliasing",
    body: "Cryptographic boundaries require strict byte-level canonicality. Verifiers and shared controllers reject inputs outside the BN254 scalar field prior to host conversion or nullifier indexing.",
  },
  {
    index: "04",
    title: "Reproducible open-source delivery",
    body: "From Caatinga 21-contract deployment manifests to deterministic seed shrinking and checksummed releases, core artifacts are reproducible directly from source.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Company Overview</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-7xl">
            Independent systems engineering for verifiable protocols.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {SITE_CONFIG.description} We focus on zero-knowledge credit markets
            and runtime verification tooling where subtle specification gaps
            cause loss of custody or privacy.
          </p>
        </Container>
      </AuroraBackground>

      <Section className="bg-[var(--bg-surface)]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel>Engineering Philosophy</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Built around falsifiable checks rather than marketing claims.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-canvas)] p-6"
                >
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl tracking-tight text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Public Contributors (strictly observed GitHub facts only) */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel>Contributors</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Maintained openly on GitHub.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Public code contributions recorded across Zerovant-Labs
                repositories (ZekCap and TokenScope).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {SITE_CONFIG.contributors.map((contributor) => (
                <div
                  key={contributor.handle}
                  className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6"
                >
                  <Meteors number={6} />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                        GitHub Contributor
                      </p>
                      <h3 className="mt-2 font-mono text-xl font-medium text-[var(--text-primary)]">
                        @{contributor.handle}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {contributor.focus}
                      </p>
                    </div>
                    <a
                      href={contributor.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-primary)] underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--accent)]"
                    >
                      <span>github.com/{contributor.handle}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Monumental Scaled ChangelogTimeline */}
      <Section id="ledger" className="bg-[var(--bg-canvas)]">
        <Container>
          <div className="mb-8 max-w-3xl">
            <SectionLabel>Delivery Ledger</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Milestone & release history.
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Interactive timeline synchronized with public commit and release
              state across ZekCap and TokenScope. Hover any milestone to inspect
              details or click to pin.
            </p>
          </div>

          <ChangelogTimeline
            entries={COMPANY_MILESTONES}
            title="Zerovant Labs · Engineering Ledger"
            status={{
              ref: "org/main",
              commit: "public-repos",
              note: "ZekCap (Stellar Testnet) · TokenScope v0.1.0 (Solana)",
            }}
            defaultExpanded={COMPANY_MILESTONES[0]?.id}
            historyHref={SITE_CONFIG.githubOrg}
            historyLabel="Browse all activity on GitHub"
          />

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
            <p className="text-sm text-[var(--text-secondary)]">
              Interested in reviewing our protocol designs or collaborating on
              verification infrastructure?
            </p>
            <Link
              href="/contact"
              className="rounded-md bg-[var(--bg-inverse)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
            >
              Contact engineering
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
