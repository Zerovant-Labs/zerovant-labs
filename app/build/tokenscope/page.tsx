import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ChangelogTimeline } from "@/components/ui/changelog-timeline";
import { TokenScopePipeline } from "@/components/projects/tokenscope-pipeline";
import { getProjectBySlug } from "@/lib/content/projects";
import { TOKENSCOPE_MILESTONES } from "@/lib/content/timelines";

export const metadata: Metadata = {
  title: "TokenScope Case Study",
  description:
    "Adversarial Token-2022 security scanner executing un-mocked Solana SBF bytecode in Mollusk SVM.",
};

const EXTENSIONS_VERIFIED = [
  { name: "TransferFeeConfig", detail: "2% withheld accounting, SetTransferFee 2-epoch delay, harvest & withdraw" },
  { name: "CPI Guard", detail: "Blocks owner-signed Transfer/Burn/Close at stack_height > 1; permits DelegateTransfer" },
  { name: "MemoTransfer", detail: "Requires SPL Memo transfer tag with multi-instruction atomic rollback" },
  { name: "Multisig Authorities", detail: "Enforces threshold signing & documents on-chain M > N fund-lock runtime quirk" },
  { name: "DefaultAccountState & Pausable", detail: "Frozen-mint enforcement and pause gate boundaries across token accounts" },
  { name: "PermanentDelegate & Pointers", detail: "MetadataPointer, GroupPointer, GroupMemberPointer authority immutability locks" },
];

export default function TokenScopeCaseStudyPage() {
  const project = getProjectBySlug("tokenscope")!;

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

          <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)]">
            <Info aria-hidden="true" className="size-4 text-[var(--accent)]" />
            <span>
              v0.1.0 · 12 Rust crates · 303 workspace tests · An invariant
              violation is not automatic proof of exploitability.
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-inverse)] px-5 py-3 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
            >
              <span>Launch Live Web Scanner</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <span>github.com/Zerovant-Labs/tokenscope</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </Container>
      </AuroraBackground>

      <Section>
        <Container className="space-y-12">
          <TokenScopePipeline />

          {/* Verified CLI Reproduction Example & Extension Coverage */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Verified CLI Output (Demo Escrow)</SectionLabel>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                Two flavors compiled from one Pinocchio escrow source demonstrate
                nominal-vs-received transfer-fee accounting catching a 20-unit
                vault shortfall under a 2% Token-2022 transfer fee.
              </p>
              <pre className="mt-5 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
{`$ tokenscope run --target demo-escrow-vulnerable --count 0  # exit 1
executed 14 | pass 4 | execution failures 2 | invariant violations 8
fd_eb4facd442285199 INV-ACCT-001 [Medium] seed=0
  observed: step 0: deposit of 1000 credited 1000
  but the vault received 980 (withheld fee delta 20)

$ tokenscope run --target demo-escrow-corrected --count 0   # exit 0
executed 14 | pass 12 | execution failures 2 | invariant violations 0`}
              </pre>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Executable Token-2022 Extension Matrix</SectionLabel>
              <dl className="mt-5 divide-y divide-[var(--border-subtle)]">
                {EXTENSIONS_VERIFIED.map((ext) => (
                  <div key={ext.name} className="py-3">
                    <dt className="font-mono text-xs font-semibold text-[var(--accent)]">
                      {ext.name}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ext.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Shipped vs Limitations */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <SectionLabel>Verified Capabilities</SectionLabel>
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
              <SectionLabel>Explicit Execution Boundaries & Roadmap</SectionLabel>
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

          {/* Screenshots */}
          <div>
            <SectionLabel>Interface & Verification Evidence</SectionLabel>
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
            entries={TOKENSCOPE_MILESTONES}
            title="TokenScope · Verification Timeline"
            status={{
              ref: "main",
              commit: "1f85c6a",
              note: "Apache-2.0 · Live Web Scanner & 12-crate Rust Workspace",
            }}
            defaultExpanded={TOKENSCOPE_MILESTONES[0]?.id}
            historyHref={project.repoUrl}
            historyLabel="Inspect changelog & docs on GitHub"
          />
        </Container>
      </Section>
    </>
  );
}
