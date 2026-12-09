import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { Meteors } from "@/components/ui/meteors";
import { RESEARCH_NOTES } from "@/lib/content/research";
import { SITE_CONFIG } from "@/lib/content/site";

export function HomeNotesAndCta() {
  return (
    <>
      <Section id="research-notes">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>Engineering Notes & Open Source</SectionLabel>
              <h2 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
                Technical references derived from repository code.
              </h2>
            </div>
            <Link
              href="/research"
              className="tactile-press inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>All Notes</span>
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {RESEARCH_NOTES.map((note) => (
              <article
                key={note.slug}
                className="tactile-press glass-surface flex flex-col justify-between rounded-2xl p-6 transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    <span className="rounded-full bg-[var(--accent-surface)] px-2.5 py-0.5 text-[var(--accent)]">
                      {note.project}
                    </span>
                    <span>{note.readingMinutes} min read</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                    <Link
                      href={`/research/${note.slug}`}
                      className="hover:text-[var(--accent)]"
                    >
                      {note.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                    {note.sourceLabel}
                  </span>
                  <Link
                    href={`/research/${note.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Read</span>
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Spotlight Collaboration Card with subtle Meteors & Frosted Pills */}
      <Section className="bg-[var(--bg-canvas)]">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-inverse)] p-8 text-[var(--text-on-inverse)] shadow-xl sm:p-14">
            <Meteors number={14} className="opacity-70" />

            <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b89aff]">
                  Technical Collaboration · Security Review
                </span>
                <h2 className="mt-4 font-serif text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
                  Inspect our repositories, challenge our invariants, or build
                  with us.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-80">
                  Both ZekCap and TokenScope publish full verification suites,
                  known limitations, and threat models in the open. Reach our
                  engineering maintainers directly for research discussions or
                  security reports.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="tactile-press inline-flex items-center gap-2 rounded-full bg-[#9966ff] px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
                <Link
                  href="/open-source"
                  className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-current/25 bg-white/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-85"
                >
                  <span>Open Source</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
