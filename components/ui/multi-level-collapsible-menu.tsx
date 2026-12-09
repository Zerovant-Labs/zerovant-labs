"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  FileText,
  Layers,
  Lock,
  Mail,
  Shield,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavNode } from "@/lib/content/site";

const ICONS: Record<NavNode["iconName"], typeof Compass> = {
  compass: Compass,
  layers: Layers,
  shield: Shield,
  lock: Lock,
  book: BookOpen,
  code: Code2,
  mail: Mail,
  file: FileText,
  cpu: Cpu,
  terminal: Terminal,
};

function NodeIcon({ name }: { name: NavNode["iconName"] }) {
  const Icon = ICONS[name] ?? FileText;
  return <Icon aria-hidden="true" className="size-3.5 shrink-0" />;
}

function CollapsibleMenuBranch({
  node,
  level = 0,
  activePath,
  expandedIds,
  onToggleExpand,
  onFocusNode,
  onNavigate,
}: {
  node: NavNode;
  level?: number;
  activePath: string;
  expandedIds: Set<string>;
  onToggleExpand: (id: string) => void;
  onFocusNode: (node: NavNode) => void;
  onNavigate: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isOpen = expandedIds.has(node.id);
  const isActive =
    Boolean(node.href) &&
    !node.external &&
    (activePath === node.href ||
      (node.href !== "/" && activePath.startsWith(`${node.href}/`)));

  const indentPx = level * 14 + 10;

  if (hasChildren) {
    return (
      <div className="flex flex-col gap-0.5">
        <div
          className={cn(
            "group flex items-center justify-between rounded-md pr-2 transition-colors",
            isOpen || isActive
              ? "bg-[var(--bg-muted)]/85 text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]/55 hover:text-[var(--text-primary)]"
          )}
          style={{ paddingLeft: `${indentPx}px` }}
        >
          {node.href ? (
            <Link
              href={node.href}
              onClick={onNavigate}
              onMouseEnter={() => onFocusNode(node)}
              onFocus={() => onFocusNode(node)}
              className="flex flex-1 items-center gap-2.5 py-2 text-left text-sm font-medium"
            >
              <span
                className={cn(
                  "text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]",
                  (isOpen || isActive) && "text-[var(--accent)]"
                )}
              >
                <NodeIcon name={node.iconName} />
              </span>
              <span className="truncate">{node.label}</span>
              {node.tag && (
                <span className="ml-auto rounded border border-[var(--border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[var(--text-muted)]">
                  {node.tag}
                </span>
              )}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onToggleExpand(node.id)}
              onMouseEnter={() => onFocusNode(node)}
              onFocus={() => onFocusNode(node)}
              className="flex flex-1 items-center gap-2.5 py-2 text-left text-sm font-medium"
            >
              <NodeIcon name={node.iconName} />
              <span>{node.label}</span>
            </button>
          )}

          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Collapse" : "Expand"} ${node.label}`}
            onClick={() => {
              onToggleExpand(node.id);
              onFocusNode(node);
            }}
            className="ml-2 flex size-7 items-center justify-center rounded text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <ChevronRight
              aria-hidden="true"
              className={cn(
                "size-4 transition-transform duration-200",
                isOpen && "rotate-90 text-[var(--accent)]"
              )}
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-l border-[var(--border-subtle)] ml-4"
            >
              <div className="flex flex-col gap-0.5 py-1">
                {node.children?.map((child) => (
                  <CollapsibleMenuBranch
                    key={child.id}
                    node={child}
                    level={level + 1}
                    activePath={activePath}
                    expandedIds={expandedIds}
                    onToggleExpand={onToggleExpand}
                    onFocusNode={onFocusNode}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const inner = (
    <>
      <span
        className={cn(
          "text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]",
          isActive && "text-[var(--accent)]"
        )}
      >
        <NodeIcon name={node.iconName} />
      </span>
      <span className="flex-1 truncate">{node.label}</span>
      {node.external ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
        />
      ) : node.tag ? (
        <span className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[var(--text-muted)]">
          {node.tag}
        </span>
      ) : null}
    </>
  );

  const rowClasses = cn(
    "group flex items-center gap-2.5 rounded-md py-2 pr-3 text-sm transition-colors",
    isActive
      ? "bg-[var(--accent-surface)] font-medium text-[var(--text-primary)]"
      : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]/60 hover:text-[var(--text-primary)]"
  );

  if (node.external && node.href) {
    return (
      <a
        href={node.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        onMouseEnter={() => onFocusNode(node)}
        onFocus={() => onFocusNode(node)}
        className={rowClasses}
        style={{ paddingLeft: `${indentPx}px` }}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={node.href || "/"}
      onClick={onNavigate}
      onMouseEnter={() => onFocusNode(node)}
      onFocus={() => onFocusNode(node)}
      className={rowClasses}
      style={{ paddingLeft: `${indentPx}px` }}
    >
      {inner}
    </Link>
  );
}

export function MultiLevelCollapsibleMenu({
  nodes,
  activePath,
  initialExpandedIds,
  onNavigate,
}: {
  nodes: NavNode[];
  activePath: string;
  initialExpandedIds?: string[];
  onNavigate: () => void;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(initialExpandedIds ?? ["build", "zekcap-group"])
  );
  const [previewNode, setPreviewNode] = useState<NavNode>(nodes[1] ?? nodes[0]);

  const handleToggle = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-sm">
        <div className="flex flex-col gap-0.5">
          {nodes.map((node) => (
            <CollapsibleMenuBranch
              key={node.id}
              node={node}
              activePath={activePath}
              expandedIds={expandedIds}
              onToggleExpand={handleToggle}
              onFocusNode={setPreviewNode}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      <div className="hidden flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 lg:flex">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
            {previewNode.tag || "DIRECTORY"}
          </span>
          <h3 className="mt-2 font-serif text-3xl tracking-tight text-[var(--text-primary)]">
            {previewNode.label}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {previewNode.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            contact@zekcap.space
          </span>
          {previewNode.href &&
            (previewNode.external ? (
              <a
                href={previewNode.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] underline underline-offset-4"
              >
                Open external
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            ) : (
              <Link
                href={previewNode.href}
                onClick={onNavigate}
                className="font-mono text-xs font-medium text-[var(--accent)] underline underline-offset-4"
              >
                Navigate
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
