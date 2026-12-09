import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ReadingProgress } from "@/components/research/reading-progress";
import { getResearchNote, RESEARCH_NOTES } from "@/lib/content/research";

export function generateStaticParams() {
  return RESEARCH_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getResearchNote(slug);
  if (!note) return { title: "Note Not Found" };
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getResearchNote(slug);
  if (!note) notFound();

  const MDXContent = (await import(`@/content/research/${slug}.mdx`)).default;

  return (
    <>
      <ReadingProgress />
      <article>
        <div className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-14 sm:py-20">
          <Container>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              <span>All Engineering Notes</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <SectionLabel>{note.category}</SectionLabel>
              <span className="text-[var(--border)]">·</span>
              <span className="text-[var(--text-muted)]">{note.project}</span>
              <span className="text-[var(--border)]">·</span>
              <span className="text-[var(--text-muted)]">
                {note.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {note.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
              {note.summary}
            </p>
          </Container>
        </div>

        <Section className="border-t-0">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 lg:sticky lg:top-24">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Contents
                  </p>
                  <nav aria-label="Note sections" className="mt-4 space-y-2.5">
                    {note.headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className="block text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {h.label}
                      </a>
                    ))}
                  </nav>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Repository Source
                    </p>
                    <a
                      href={note.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] underline underline-offset-4"
                    >
                      <span>{note.sourceLabel}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </div>
                </div>
              </aside>

              <div className="max-w-3xl lg:col-span-8">
                <MDXContent />
              </div>
            </div>
          </Container>
        </Section>
      </article>
    </>
  );
}
