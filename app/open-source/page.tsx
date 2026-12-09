import type { Metadata } from "next";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { fetchZerovantGitHubSnapshot } from "@/lib/github/org";
import { SITE_CONFIG } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Public MIT and Apache-2.0 repositories maintained by Zerovant Labs across Stellar and Solana ecosystems.",
};

export default async function OpenSourcePage() {
  const snapshot = await fetchZerovantGitHubSnapshot();

  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Engineering in the Open</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-7xl">
            Open repositories, reproducible suites, transparent licenses.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            Zerovant Labs publishes its core financial protocol contracts,
            Circom circuits, and SBF security tooling under permissive open
            licenses on GitHub.
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
            Data source: {snapshot.syncedAtLabel}
          </p>
        </Container>
      </AuroraBackground>

      <Section>
        <Container className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {snapshot.repos.map((repo) => (
              <article
                key={repo.fullName}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {repo.fullName}
                    </span>
                    <span className="rounded border border-[var(--border)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      {repo.license}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl tracking-tight text-[var(--text-primary)]">
                    {repo.name}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {repo.description}
                  </p>

                  {repo.topics.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 6).map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-[var(--border)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--text-muted)]">
                    <div className="flex items-center gap-4">
                      <span>{repo.language}</span>
                      <span className="inline-flex items-center gap-1">
                        <Star aria-hidden="true" className="size-3.5" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork aria-hidden="true" className="size-3.5" />
                        {repo.forks}
                      </span>
                    </div>
                    <span>Updated {repo.updatedAt}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-inverse)] px-4 py-2 font-mono text-xs text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
                    >
                      <span>Repository</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        <span>Live deployment</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <SectionLabel>Contribution & Security Disclosure</SectionLabel>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                  Contributing code or invariants
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Both repositories document local toolchain setup, cargo test
                  workspaces, and verification scripts in their root README
                  files. Pull requests targeting deterministic edge cases and
                  invariant coverage are reviewed via GitHub.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                  Vulnerability reporting
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  For responsible vulnerability disclosures or security bugs in
                  ZekCap circuits/contracts or TokenScope crates, write to{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-mono text-[var(--accent)] underline underline-offset-4"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>{" "}
                  with minimal reproduction steps before public disclosure.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
