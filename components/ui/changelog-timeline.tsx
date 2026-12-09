"use client";

import * as React from "react";
import {
  ArrowUpRight,
  ChevronDown,
  GitBranch,
  GitCommitVertical,
  Pin,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ChangelogCategory = "new" | "improved" | "fixed";

export interface ChangelogEntry {
  id: string;
  date: string;
  category: ChangelogCategory;
  title: string;
  subsystem?: string;
  summary?: string;
  tags?: string[];
  href?: string;
}

export interface ChangelogStatus {
  commit?: string;
  ref?: string;
  note?: React.ReactNode;
}

export interface ChangelogTimelineProps {
  entries: ChangelogEntry[];
  title?: React.ReactNode;
  subtitle?: string;
  status?: ChangelogStatus;
  visibleEntries?: number;
  historyHref?: string;
  historyLabel?: string;
  expandOnHover?: boolean;
  defaultExpanded?: string | null;
  defaultPinned?: string | null;
  className?: string;
}

const CATEGORY = {
  new: {
    label: "shipped",
    mark: "+",
    chip: "border-[var(--accent)]/40 bg-[var(--accent-surface)] text-[var(--accent)]",
    color: "var(--accent)",
  },
  improved: {
    label: "hardened",
    mark: "~",
    chip: "border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-primary)]",
    color: "var(--brand-violet)",
  },
  fixed: {
    label: "verified",
    mark: "!",
    chip: "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]",
    color: "var(--text-primary)",
  },
} as const;

const MONTH_LABEL = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function ChangelogTimeline({
  entries,
  title = "Engineering ledger",
  subtitle,
  status,
  visibleEntries = 8,
  historyHref,
  historyLabel = "Full repository history",
  expandOnHover = true,
  defaultExpanded = null,
  defaultPinned = null,
  className,
}: ChangelogTimelineProps) {
  const [localExpanded, setLocalExpanded] = React.useState<string | null>(
    defaultExpanded ?? defaultPinned ?? entries[0]?.id ?? null
  );
  const [localPinned, setLocalPinned] = React.useState<string | null>(
    defaultPinned
  );
  const [layout, setLayout] = React.useState<{
    top: number;
    height: number;
    start: number;
    length: number;
    maxHeight: number | undefined;
  }>({
    top: 0,
    height: 0,
    start: 0,
    length: 0,
    maxHeight: undefined,
  });

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const listRef = React.useRef<HTMLOListElement | null>(null);
  const hoverFrame = React.useRef(0);
  const leaveTimer = React.useRef(0);
  const pendingHover = React.useRef<string | null>(null);
  const titleId = React.useId();
  const idPrefix = React.useId();

  const sorted = React.useMemo(
    () =>
      entries
        .slice()
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    [entries]
  );

  const activeId = sorted.some((entry) => entry.id === localExpanded)
    ? localExpanded
    : null;
  const pinnedId = localPinned === activeId ? activeId : null;
  const activeEntry = sorted.find((entry) => entry.id === activeId);
  const oldest = sorted[sorted.length - 1];
  const count = Number.isFinite(visibleEntries)
    ? Math.max(1, Math.floor(visibleEntries))
    : 8;

  const actions = React.useRef({
    setExpanded: setLocalExpanded,
    pinnedId,
    expandOnHover,
  });

  React.useLayoutEffect(() => {
    actions.current = { setExpanded: setLocalExpanded, pinnedId, expandOnHover };
  }, [pinnedId, expandOnHover]);

  const cancelPending = () => {
    window.clearTimeout(leaveTimer.current);
    window.cancelAnimationFrame(hoverFrame.current);
    hoverFrame.current = 0;
  };

  const preview = (id: string) => {
    window.clearTimeout(leaveTimer.current);
    if (!expandOnHover || pinnedId) return;
    pendingHover.current = id;
    if (hoverFrame.current) return;
    hoverFrame.current = window.requestAnimationFrame(() => {
      hoverFrame.current = 0;
      if (actions.current.expandOnHover && !actions.current.pinnedId) {
        actions.current.setExpanded(pendingHover.current);
      }
    });
  };

  const leave = () => {
    window.cancelAnimationFrame(hoverFrame.current);
    hoverFrame.current = 0;
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      const focused = listRef.current?.querySelector(":focus-visible");
      if (!actions.current.pinnedId && !focused) {
        actions.current.setExpanded(sorted[0]?.id ?? null);
      }
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 140);
  };

  const togglePin = (id: string) => {
    cancelPending();
    if (pinnedId === id) {
      setLocalPinned(null);
      return;
    }
    setLocalPinned(id);
    setLocalExpanded(id);
  };

  React.useEffect(
    () => () => {
      window.clearTimeout(leaveTimer.current);
      window.cancelAnimationFrame(hoverFrame.current);
    },
    []
  );

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    const list = listRef.current;
    if (!stage || !list) return;
    let frame = 0;
    let live = true;
    const rows = Array.from(
      list.querySelectorAll("[data-entry]")
    ) as HTMLLIElement[];

    const measure = () => {
      frame = 0;
      if (!live) return;
      const origin = stage.getBoundingClientRect().top;
      const firstNode = rows[0]
        ?.querySelector("[data-node]")
        ?.getBoundingClientRect();
      const lastNode = rows
        .at(-1)
        ?.querySelector("[data-node]")
        ?.getBoundingClientRect();
      const activeIndex = rows.findIndex(
        (item) => item.dataset.entryId === activeId
      );
      const activeRow = rows[activeIndex];
      const row = activeRow?.getBoundingClientRect();
      const bodyHeight =
        activeRow?.querySelector("[data-entry-body]")?.getBoundingClientRect()
          .height ?? 0;
      const fullHeight =
        activeRow?.querySelector("[data-entry-copy]")?.getBoundingClientRect()
          .height ?? 0;
      const precedingHeight = rows
        .slice(0, Math.max(0, activeIndex))
        .reduce(
          (height, item) =>
            height +
            (item.querySelector("[data-entry-body]")?.getBoundingClientRect()
              .height ?? 0),
          0
        );
      const peek = rows[count];
      const peekBox = peek?.getBoundingClientRect();
      const peekHeader = peek
        ?.querySelector("[data-entry-trigger]")
        ?.getBoundingClientRect();
      const next = {
        top: row ? row.top - origin - precedingHeight : 0,
        height: row ? row.height - bodyHeight + fullHeight : 0,
        start: firstNode ? firstNode.top + firstNode.height / 2 - origin : 0,
        length:
          firstNode && lastNode
            ? lastNode.top +
              lastNode.height / 2 -
              firstNode.top -
              firstNode.height / 2
            : 0,
        maxHeight:
          peekBox && peekHeader
            ? peekBox.top - origin + peekHeader.height / 2
            : undefined,
      };
      setLayout((previous) =>
        previous.top === next.top &&
        previous.height === next.height &&
        previous.start === next.start &&
        previous.length === next.length &&
        previous.maxHeight === next.maxHeight
          ? previous
          : next
      );
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(stage);
    rows.forEach((row) => observer.observe(row));
    document.fonts?.ready.then(schedule).catch(() => undefined);
    return () => {
      live = false;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [activeId, sorted, count]);

  let lastMonth = "";

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      data-slot="changelog-timeline"
      data-expanded={activeId ?? ""}
      data-pinned={pinnedId ?? ""}
      className={cn(
        "flex w-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]",
        className
      )}
    >
      <style>{`
        @keyframes zv-node-breathe { 0%,100% { transform: scale(1); opacity: 0.65; } 50% { transform: scale(1.45); opacity: 1; } }
        @keyframes zv-node-ripple { 0% { transform: scale(0.8); opacity: 0.85; } 100% { transform: scale(3.4); opacity: 0; } }
        [data-slot="changelog-timeline"] [data-idle-pulse="true"],
        [data-slot="changelog-timeline"] [data-live-pulse] { animation: zv-node-breathe 2.6s ease-in-out infinite; }
        [data-slot="changelog-timeline"] [data-node-ripple] { animation: zv-node-ripple 520ms ease-out both; }
        [data-slot="changelog-timeline"] [data-entry-body] { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 280ms cubic-bezier(0.22, 1, 0.36, 1); }
        [data-slot="changelog-timeline"] [data-entry-body][data-open="true"] { grid-template-rows: 1fr; }
        [data-slot="changelog-timeline"] [data-rail-highlight] { transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), background-color 280ms ease-out, opacity 180ms ease-out; }
        [data-slot="changelog-timeline"] [data-node-core] { transition: transform 240ms ease-out; }
        @media (prefers-reduced-motion: reduce) {
          [data-slot="changelog-timeline"] *, [data-slot="changelog-timeline"] *::before, [data-slot="changelog-timeline"] *::after { animation: none !important; transition: none !important; }
          [data-slot="changelog-timeline"] [data-node-ripple] { opacity: 0; }
        }
      `}</style>

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] text-[var(--accent)]"
          >
            <GitBranch className="size-4" />
          </span>
          <div>
            <h2
              id={titleId}
              className="font-serif text-2xl tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {subtitle ??
                (oldest
                  ? `${sorted.length} verified records since ${oldest.date}`
                  : "Verified delivery records")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 self-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {pinnedId ? "Pinned · click to unpin" : "Hover to preview · click to pin"}
          </span>
        </div>
      </div>

      {status && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]/55 px-5 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-secondary)]">
            <span
              data-live-pulse
              aria-hidden="true"
              className="size-2 rounded-full bg-[var(--accent)]"
            />
            <span className="font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
              verified state
            </span>
            {status.commit && (
              <>
                <span aria-hidden="true" className="text-[var(--border)]">
                  /
                </span>
                <span>
                  {status.ref ? `${status.ref}@` : ""}
                  {status.commit}
                </span>
              </>
            )}
            {status.note && (
              <>
                <span aria-hidden="true" className="text-[var(--border)]">
                  ·
                </span>
                <span>{status.note}</span>
              </>
            )}
          </div>
        </div>
      )}

      <div
        data-list-viewport
        className="min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maxHeight: layout.maxHeight }}
      >
        <div ref={stageRef} data-rail-stage className="relative px-4 py-4 sm:px-8">
          <span
            data-rail-base
            aria-hidden="true"
            className="pointer-events-none absolute left-[29px] w-px bg-[var(--border)] sm:left-[45px]"
            style={{ top: layout.start, height: layout.length }}
          />
          <span
            data-rail-highlight
            aria-hidden="true"
            className="pointer-events-none absolute left-[28px] top-0 z-[1] h-px w-[3px] origin-top rounded-full sm:left-[44px]"
            style={{
              transform: `translateY(${layout.top}px) scaleY(${layout.height})`,
              backgroundColor: activeEntry
                ? CATEGORY[activeEntry.category].color
                : "var(--accent)",
              opacity: activeId ? 1 : 0,
            }}
          />

          <ol
            ref={listRef}
            data-entry-list
            onPointerMove={(event) => {
              if (event.pointerType === "touch") return;
              const target = (event.target as Element).closest(
                "[data-entry]"
              ) as HTMLElement | null;
              if (target?.dataset.entryId) preview(target.dataset.entryId);
              else window.clearTimeout(leaveTimer.current);
            }}
            onPointerEnter={() => window.clearTimeout(leaveTimer.current)}
            onPointerLeave={leave}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              )
                leave();
            }}
          >
            {sorted.map((entry, index) => {
              const month = entry.date.slice(0, 7);
              const showMonth = month !== lastMonth;
              lastMonth = month;
              const date = new Date(`${entry.date}T00:00:00Z`);
              const monthLabel = Number.isNaN(date.getTime())
                ? month
                : MONTH_LABEL.format(date);
              const category = CATEGORY[entry.category];
              const open = activeId === entry.id;
              const isPinned = pinnedId === entry.id;
              const bodyId = `${idPrefix}-body-${index}`;
              const triggerId = `${idPrefix}-trigger-${index}`;

              return (
                <React.Fragment key={entry.id}>
                  {showMonth && (
                    <li
                      data-month
                      className="flex items-center pb-2 pt-4 pl-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] first:pt-1 sm:pl-12"
                    >
                      {monthLabel}
                    </li>
                  )}
                  <li
                    data-entry
                    data-entry-id={entry.id}
                    data-open={open}
                    className={cn(
                      "relative rounded-lg transition-colors duration-200",
                      open && "bg-[var(--bg-muted)]/60"
                    )}
                  >
                    <button
                      type="button"
                      id={triggerId}
                      data-entry-trigger={entry.id}
                      aria-expanded={open}
                      aria-pressed={isPinned}
                      aria-controls={bodyId}
                      onFocus={() => {
                        window.clearTimeout(leaveTimer.current);
                        if (!pinnedId) setLocalExpanded(entry.id);
                      }}
                      onClick={() => togglePin(entry.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          event.preventDefault();
                          cancelPending();
                          setLocalPinned(null);
                          setLocalExpanded(null);
                          return;
                        }
                        const direction =
                          event.key === "ArrowDown"
                            ? 1
                            : event.key === "ArrowUp"
                              ? -1
                              : 0;
                        if (
                          !direction &&
                          event.key !== "Home" &&
                          event.key !== "End"
                        ) {
                          return;
                        }
                        event.preventDefault();
                        const buttons = Array.from(
                          listRef.current?.querySelectorAll(
                            "[data-entry-trigger]"
                          ) ?? []
                        ) as HTMLButtonElement[];
                        const next =
                          event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? buttons.length - 1
                              : (index + direction + buttons.length) %
                                buttons.length;
                        buttons[next]?.focus();
                      }}
                      className="grid w-full grid-cols-[28px_1fr_20px] items-start gap-3 px-1 py-3.5 text-left sm:grid-cols-[28px_84px_88px_1fr_24px] sm:items-center sm:gap-4 sm:pr-4"
                    >
                      <span
                        data-node
                        aria-hidden="true"
                        className="relative z-10 mt-1 flex size-7 items-center justify-center sm:mt-0"
                        style={{
                          color: open
                            ? category.color
                            : "var(--text-muted)",
                        }}
                      >
                        {open && (
                          <span
                            key={entry.id}
                            data-node-ripple
                            className="absolute size-3.5 rounded-full border border-current opacity-0"
                          />
                        )}
                        <span
                          data-node-core
                          data-idle-pulse={
                            index === 0 && !activeId ? "true" : undefined
                          }
                          className="relative size-2.5 rounded-full bg-current ring-4 ring-[var(--bg-surface)]"
                          style={{
                            transform: open ? "scale(1.35)" : "scale(1)",
                            opacity: open ? 1 : 0.45,
                          }}
                        />
                      </span>

                      <time
                        dateTime={entry.date}
                        className="hidden font-mono text-xs tabular-nums text-[var(--text-muted)] sm:block"
                      >
                        {entry.date}
                      </time>

                      <span
                        className={cn(
                          "hidden justify-self-start rounded border px-2 py-0.5 font-mono text-[10px] font-medium lowercase sm:inline-flex",
                          open
                            ? category.chip
                            : "border-[var(--border)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                        )}
                      >
                        {category.mark} {category.label}
                      </span>

                      <div className="min-w-0">
                        <div className="mb-1 flex flex-wrap items-center gap-2 sm:hidden">
                          <time
                            dateTime={entry.date}
                            className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]"
                          >
                            {entry.date}
                          </time>
                          <span
                            className={cn(
                              "rounded border px-1.5 py-px font-mono text-[10px]",
                              open
                                ? category.chip
                                : "border-[var(--border)] text-[var(--text-muted)]"
                            )}
                          >
                            {category.mark} {category.label}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "block text-base leading-snug sm:text-lg",
                            open
                              ? "font-semibold text-[var(--text-primary)]"
                              : "font-medium text-[var(--text-primary)]/85"
                          )}
                        >
                          {entry.title}
                        </span>
                      </div>

                      {isPinned ? (
                        <Pin
                          data-pin-mark
                          aria-label="Pinned"
                          className="mt-1 size-4 text-[var(--accent)] sm:mt-0"
                        />
                      ) : (
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "mt-1 size-4 text-[var(--text-muted)] transition-transform duration-200 sm:mt-0",
                            open && "rotate-180 text-[var(--text-primary)]"
                          )}
                        />
                      )}
                    </button>

                    <div
                      id={bodyId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!open}
                      inert={!open}
                      data-entry-body
                      data-open={open}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div
                          data-entry-copy
                          className="pb-5 pl-10 pr-4 pt-1 sm:pl-[220px] sm:pr-8"
                        >
                          {entry.subsystem && (
                            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                              {entry.subsystem}
                            </p>
                          )}
                          {entry.summary && (
                            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                              {entry.summary}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            {entry.tags && entry.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {entry.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded border border-[var(--border)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            {entry.href && (
                              <a
                                href={entry.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] underline underline-offset-4 hover:opacity-85"
                              >
                                Inspect source
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="size-3.5"
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </div>
      </div>

      {historyHref && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5 sm:px-8">
          <a
            href={historyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <GitCommitVertical aria-hidden="true" className="size-4" />
            {historyLabel}
          </a>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {pinnedId
              ? `Pinned: ${activeEntry?.title ?? ""}`
              : "Keyboard: ↑ / ↓ / Enter to pin"}
          </span>
        </div>
      )}
    </div>
  );
}
