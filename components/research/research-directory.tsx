"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import {
  RESEARCH_CATEGORIES,
  type ResearchCategory,
  type ResearchNote,
} from "@/lib/content/research";
import { cn } from "@/lib/utils";

export function ResearchDirectory({ notes }: { notes: ResearchNote[] }) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ResearchCategory
  >("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      const catOk =
        selectedCategory === "All" || note.category === selectedCategory;
      const queryOk =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [notes, selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter notes by category"
          className="flex flex-wrap gap-1.5"
        >
          {RESEARCH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors",
                  active
                    ? "text-[var(--text-on-inverse)]"
                    : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="research-filter-pill"
                    className="absolute inset-0 rounded-md bg-[var(--bg-inverse)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <label className="relative flex w-full items-center md:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 size-4 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, topics, tags..."
            aria-label="Search engineering notes"
            className="w-full rounded-md border border-[var(--border)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </label>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="font-mono text-xs text-[var(--text-muted)]">
              No engineering notes match your filter.
            </p>
          </div>
        ) : (
          filtered.map((note) => (
            <article
              key={note.slug}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                <div className="flex items-center gap-3">
                  <span className="text-[var(--accent)]">{note.category}</span>
                  <span className="text-[var(--border)]">·</span>
                  <span className="text-[var(--text-muted)]">
                    {note.project}
                  </span>
                </div>
                <span className="text-[var(--text-muted)]">
                  {note.readingMinutes} min read
                </span>
              </div>

              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--text-primary)]">
                <Link
                  href={`/research/${note.slug}`}
                  className="hover:text-[var(--accent)]"
                >
                  {note.title}
                </Link>
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {note.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/research/${note.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Read technical note</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
