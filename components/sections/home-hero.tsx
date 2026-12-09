"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, MoveVertical, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, SectionLabel } from "@/components/ui/editorial";
import { RollingLine } from "@/components/motion/rolling-line";
import { ForgeSplash } from "@/components/motion/forge-splash";
import { ContourField } from "@/components/illustrations/contour-field";
import { ZerovantParticles } from "@/components/illustrations/zerovant-particles";
import { PROJECTS } from "@/lib/content/projects";
import { SITE_CONFIG } from "@/lib/content/site";
import { APPLE_SNAP_SPRING, APPLE_SPRING } from "@/lib/motion/springs";
import { cn } from "@/lib/utils";

const HERO_TABS = [
  { id: "zerovant", label: "Zerovant" },
  { id: "zekcap", label: "ZekCap" },
  { id: "tokenscope", label: "TokenScope" },
] as const;

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const isParticleStage = activeIndex === 0;
  const activeProject =
    activeIndex > 0 ? (PROJECTS[activeIndex - 1] ?? PROJECTS[0]) : PROJECTS[0];

  return (
    <>
      <ForgeSplash />
      <AuroraBackground className="relative border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <ContourField />

        <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/95 px-3.5 py-1.5">
                <SectionLabel>
                  Zerovant Labs · Protocol Engineering
                </SectionLabel>
              </div>

              <h1 className="mt-7 font-serif text-[clamp(2.5rem,5.4vw,5.35rem)] font-normal leading-[0.94] tracking-[-0.03em] text-[var(--text-primary)]">
                <RollingLine
                  text={SITE_CONFIG.heroTitleLines[0]}
                  index={0}
                />
                <RollingLine
                  text={SITE_CONFIG.heroTitleLines[1]}
                  index={1}
                  className="italic text-[var(--text-primary)]/90"
                />
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {SITE_CONFIG.heroSubtitle}
              </p>

              <p className="mt-3 max-w-lg font-mono text-xs tracking-wide text-[var(--text-muted)]">
                {SITE_CONFIG.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/build"
                  className="tactile-press group inline-flex items-center gap-2 rounded-full bg-[var(--bg-inverse)] px-6 py-3 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
                >
                  <span>Explore systems</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="/research"
                  className="tactile-press glass-surface inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <span>Engineering notes</span>
                </Link>

                <a
                  href={SITE_CONFIG.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>

              {/* Quiet Hardware-Style Spec Strip */}
              <div className="mt-10 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-6 sm:gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Stellar V3
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[var(--text-primary)] sm:text-sm">
                    12,058 R1CS
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Mollusk SVM
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[var(--text-primary)] sm:text-sm">
                    43.2 us / insn
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Repositories
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[var(--text-primary)] sm:text-sm">
                    MIT · Apache-2.0
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Apple-Inspired Tactile Protocol Stage */}
            <div className="lg:col-span-6">
              <div className="glass-surface rounded-2xl p-3.5 sm:p-5">
                {/* Segmented Spring Selector */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
                  <div
                    role="tablist"
                    aria-label="Featured Zerovant systems"
                    className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/90 p-1"
                  >
                    {HERO_TABS.map((tab, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveIndex(idx)}
                          className={cn(
                            "tactile-press relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors sm:px-4",
                            active
                              ? "text-[var(--text-on-inverse)]"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-stage-pill"
                              transition={
                                prefersReduced ? { duration: 0 } : APPLE_SPRING
                              }
                              className="absolute inset-0 rounded-full bg-[var(--bg-inverse)]"
                            />
                          )}
                          <span className="relative z-10 font-medium">
                            {tab.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:inline-flex">
                    {isParticleStage ? (
                      <>
                        <Sparkles aria-hidden="true" className="size-3 text-[var(--accent)]" />
                        <span>Particle field</span>
                      </>
                    ) : (
                      <>
                        <MoveVertical aria-hidden="true" className="size-3" />
                        <span>Spring stage</span>
                      </>
                    )}
                  </span>
                </div>

                {/* Interactive Zerovant Particle Stage or Draggable Product Card */}
                <motion.div
                  drag={prefersReduced || isParticleStage ? false : "y"}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={0.42}
                  dragTransition={{ bounceStiffness: 420, bounceDamping: 26 }}
                  whileTap={
                    prefersReduced || isParticleStage
                      ? undefined
                      : { scale: 0.99 }
                  }
                  className={cn(
                    "relative overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0d14]",
                    !prefersReduced &&
                      !isParticleStage &&
                      "cursor-grab active:cursor-grabbing"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isParticleStage ? (
                      <motion.div
                        key="zerovant-particle-stage"
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: 10, scale: 0.985 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: -8, scale: 0.985 }
                        }
                        transition={
                          prefersReduced ? { duration: 0 } : APPLE_SNAP_SPRING
                        }
                      >
                        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#0b0c13]">
                          {/* Precision calibration dot matrix */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-35"
                            style={{
                              backgroundImage:
                                "radial-gradient(rgba(184, 154, 255, 0.24) 1px, transparent 1px)",
                              backgroundSize: "24px 24px",
                            }}
                          />

                          {/* Floating top status chip */}
                          <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1">
                            <Image
                              src={SITE_CONFIG.logoPath}
                              alt=""
                              width={18}
                              height={18}
                              className="size-4 rounded-sm object-contain"
                            />
                            <span className="font-mono text-[10px] font-medium text-white">
                              Zerovant Labs · Hex Core
                            </span>
                          </div>

                          {/* Floating ZekCap-inspired telemetry pills */}
                          <div className="pointer-events-none absolute top-3 right-3 z-10 hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#141322]/90 px-2.5 py-1 font-mono text-[10px] text-[#d9c6ff] sm:flex">
                            <span className="size-1.5 rounded-full bg-[#9966ff]" />
                            <span>12,058 R1CS · V3</span>
                          </div>

                          <div className="pointer-events-none absolute right-3 bottom-3 z-10 hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#141322]/90 px-2.5 py-1 font-mono text-[10px] text-white/80 sm:flex">
                            <span>Mollusk SVM · SARIF 2.1.0</span>
                          </div>

                          <ZerovantParticles className="relative z-10 h-full w-full p-2 sm:p-4" />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#101119] px-4 py-4 text-white sm:px-5">
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b89aff]">
                              Zerovant Architecture
                            </p>
                            <p className="mt-1 truncate text-sm font-medium text-white/95">
                              Privacy credit &amp; un-mocked SBF security
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Link
                              href="/build"
                              className="tactile-press inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#111111] hover:bg-[#b89aff]"
                            >
                              <span>Portfolio</span>
                              <ArrowRight aria-hidden="true" className="size-3" />
                            </Link>
                            <a
                              href={SITE_CONFIG.githubOrg}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open Zerovant Labs GitHub"
                              className="tactile-press inline-flex size-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#b89aff] hover:text-[#b89aff]"
                            >
                              <ArrowUpRight aria-hidden="true" className="size-3.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={activeProject.slug}
                        initial={
                          prefersReduced ? false : { opacity: 0, y: 10, scale: 0.985 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: -8, scale: 0.985 }
                        }
                        transition={
                          prefersReduced ? { duration: 0 } : APPLE_SNAP_SPRING
                        }
                      >
                        <div className="relative">
                          <Image
                            src={activeProject.screenshots[0].src}
                            alt={activeProject.screenshots[0].alt}
                            width={1200}
                            height={750}
                            priority
                            className="aspect-[16/10] w-full select-none object-cover object-top"
                            draggable={false}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090a10] via-[#090a10]/65 to-transparent"
                          />

                          {/* Floating top status chip */}
                          <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1">
                            <Image
                              src={activeProject.logo}
                              alt=""
                              width={18}
                              height={18}
                              className="size-4 rounded-sm object-contain"
                            />
                            <span className="font-mono text-[10px] font-medium text-white">
                              {activeProject.ecosystem}
                            </span>
                          </div>
                        </div>

                        {/* Tactile glass deck bottom bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#101119] px-4 py-4 text-white sm:px-5">
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b89aff]">
                              {activeProject.category}
                            </p>
                            <p className="mt-1 truncate text-sm font-medium text-white/95">
                              {activeProject.metrics[0]?.value} ·{" "}
                              {activeProject.metrics[1]?.value}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Link
                              href={activeProject.caseStudyHref}
                              className="tactile-press inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#111111] hover:bg-[#b89aff]"
                            >
                              <span>Case study</span>
                              <ArrowRight aria-hidden="true" className="size-3" />
                            </Link>
                            <a
                              href={activeProject.primaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={activeProject.primaryUrlLabel}
                              className="tactile-press inline-flex size-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#b89aff] hover:text-[#b89aff]"
                            >
                              <ArrowUpRight aria-hidden="true" className="size-3.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] text-[var(--text-muted)]">
                  <span>
                    {isParticleStage
                      ? "Move pointer over field to scatter"
                      : activeProject.statusBadge}
                  </span>
                  <span>
                    {isParticleStage
                      ? "Open Source"
                      : activeProject.license.split(" ")[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </AuroraBackground>
    </>
  );
}
