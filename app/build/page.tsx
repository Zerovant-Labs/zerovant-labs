import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { Meteors } from "@/components/ui/meteors";
import { PROJECTS } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Build",
  description:
    "Product portfolio covering ZekCap private DeFi lending on Stellar and TokenScope adversarial Token-2022 scanning on Solana.",
};

export default function BuildPortfolioPage() {
  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Build · Product Directory</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-7xl">
            Protocols & security verification software.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            Every system built at Zerovant Labs pairs runnable source code with
            explicit architectural boundaries, automated verification suites,
            and documented limitations.
          </p>
        </Container>
      </AuroraBackground>

      <Section>
        <Container className="space-y-12">
          {PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]"
            >
              <Meteors number={12} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-between border-b border-[var(--border)] p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                        {String(index + 1).padStart(2, "0")} · {project.category}
                      </span>
                      <span className="rounded border border-[var(--border)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {project.license}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0d14] p-2">
                        <Image
                          src={project.logo}
                          alt={project.logoAlt}
                          width={48}
                          height={48}
                          className="size-full object-contain"
                        />
                      </div>
                      <div>
                        <h2 className="font-serif text-4xl tracking-tight text-[var(--text-primary)]">
                          {project.name}
                        </h2>
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {project.ecosystem}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-lg font-medium leading-snug text-[var(--text-primary)]">
                      {project.headline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-4">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                            {metric.label}
                          </p>
                          <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
                    <Link
                      href={project.caseStudyHref}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-inverse)] px-4 py-2.5 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
                    >
                      <span>Case study & specs</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>{project.primaryUrlLabel}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col justify-between bg-[var(--bg-muted)]/40 p-6 sm:p-8 lg:col-span-5">
                  <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[#0b0d14]">
                    <Image
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      width={960}
                      height={600}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    Status: {project.statusBadge}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </Section>
    </>
  );
}
