"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { Meteors } from "@/components/ui/meteors";
import { PROJECTS, type ProjectSummary } from "@/lib/content/projects";
import { APPLE_SNAP_SPRING, APPLE_SPRING } from "@/lib/motion/springs";
import { cn } from "@/lib/utils";

const VIEW_LABELS: Record<string, string[]> = {
  zekcap: ["Hero", "Passport", "Security Lab", "Call Graph"],
  tokenscope: ["Landing", "Mainnet 75", "Ratatui TUI", "SARIF Gate"],
};

function ProjectShowcaseCard({
  project,
  index,
}: {
  project: ProjectSummary;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const [shotIdx, setShotIdx] = useState(0);
  const currentShot = project.screenshots[shotIdx] ?? project.screenshots[0];
  const labels = VIEW_LABELS[project.slug] ?? [];
  const reversed = index % 2 === 1;

  return (
    <article className="glass-surface relative overflow-hidden rounded-2xl">
      <Meteors number={10} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
        {/* Editorial & Telemetry Column */}
        <div
          className={cn(
            "flex flex-col justify-between p-6 sm:p-10 lg:col-span-5",
            reversed
              ? "lg:order-2 lg:border-l lg:border-[var(--border)]"
              : "lg:border-r lg:border-[var(--border)]"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                {project.shortLabel}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/90 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                {project.license.split(" ")[0]}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0d14] p-1.5">
                <Image
                  src={project.logo}
                  alt={project.logoAlt}
                  width={40}
                  height={40}
                  className="size-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {project.name}
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {project.ecosystem}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.summary}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5">
              {project.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-mono text-base font-medium text-[var(--text-primary)] sm:text-lg">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-5">
              {project.highlights.slice(0, 2).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
            <Link
              href={project.caseStudyHref}
              className="tactile-press group inline-flex items-center gap-2 rounded-full bg-[var(--bg-inverse)] px-5 py-2.5 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
            >
              <span>Read case study</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href={project.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/90 px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{project.primaryUrlLabel}</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Screenshot Gallery Column */}
        <div
          className={cn(
            "flex flex-col justify-between bg-[var(--bg-muted)]/35 p-5 sm:p-8 lg:col-span-7",
            reversed ? "lg:order-1" : ""
          )}
        >
          <div>
            {/* Segmented Spring Gallery Selector */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={`${project.name} views`}
                className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]/95 p-1"
              >
                {project.screenshots.map((shot, i) => {
                  const active = i === shotIdx;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setShotIdx(i)}
                      className={cn(
                        "tactile-press relative rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-colors sm:px-3 sm:text-[11px]",
                        active
                          ? "text-[var(--text-on-inverse)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`shot-pill-${project.slug}`}
                          transition={
                            prefersReduced ? { duration: 0 } : APPLE_SPRING
                          }
                          className="absolute inset-0 rounded-lg bg-[var(--bg-inverse)]"
                        />
                      )}
                      <span className="relative z-10">
                        {labels[i] || `View ${i + 1}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {shotIdx + 1} / {project.screenshots.length}
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0c12]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentShot.src}
                  initial={
                    prefersReduced ? false : { opacity: 0.4, scale: 0.99 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0.4 }}
                  transition={
                    prefersReduced ? { duration: 0 } : APPLE_SNAP_SPRING
                  }
                >
                  <Image
                    src={currentShot.src}
                    alt={currentShot.alt}
                    width={1200}
                    height={750}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            {currentShot.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <Section id="selected-work">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
              Production infrastructure built in the open.
            </h2>
          </div>
          <Link
            href="/build"
            className="tactile-press inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>All Specifications</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-10 space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectShowcaseCard
              key={project.slug}
              project={project}
              index={idx}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
