"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  COLLAPSIBLE_MENU_TREE,
  SITE_CONFIG,
  TOP_NAV_LINKS,
} from "@/lib/content/site";
import { Container } from "@/components/ui/editorial";
import { MultiLevelCollapsibleMenu } from "@/components/ui/multi-level-collapsible-menu";
import { ThemeSwitcher } from "./theme-switcher";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const prefersReduced = useReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState<string | null>(null);
  const [expandedContext, setExpandedContext] = useState<string[]>([
    "build",
    "zekcap-group",
  ]);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const openPanelFor = (sectionId?: string) => {
    if (drawerOpen && drawerSection === (sectionId ?? null)) {
      setDrawerOpen(false);
      setDrawerSection(null);
      return;
    }
    if (sectionId === "build") {
      setExpandedContext(["build", "zekcap-group", "tokenscope-group"]);
    } else if (sectionId === "research") {
      setExpandedContext(["research"]);
    } else {
      setExpandedContext(["build", "research"]);
    }
    setDrawerSection(sectionId ?? null);
    setDrawerOpen(true);
  };

  useEffect(() => {
    setDrawerOpen(false);
    setDrawerSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        !(target instanceof Element && target.closest("[data-header-bar]"))
      ) {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("mousedown", handleOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("mousedown", handleOutside);
    };
  }, [drawerOpen]);

  return (
    <header className="glass-chrome sticky top-0 z-50">
      <div data-header-bar className="relative z-20">
        <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            data-brand-anchor
            className="group inline-flex min-w-0 items-center gap-2 text-[var(--text-primary)] sm:gap-3"
          >
            <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--border)] bg-[#111111]">
              <Image
                src={SITE_CONFIG.logoPath}
                alt="Zerovant Labs logo"
                width={32}
                height={32}
                className="size-8 object-cover"
                priority
              />
            </span>
            <span
              data-wordmark-anchor
              className="fg-logo inline-flex items-baseline whitespace-nowrap text-[15.5px] leading-none text-[var(--text-primary)] sm:text-[20px]"
            >
              Zerovant Labs
              <span
                aria-hidden="true"
                className="fg-ember inline-block text-[var(--brand-violet)]"
              >
                .
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {TOP_NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="inline-flex items-center">
                    <Link
                      href={item.href}
                      className={cn(
                        "relative rounded-md px-3 py-1.5 text-sm transition-colors",
                        active
                          ? "font-medium text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="header-active-pill"
                          className="absolute inset-x-3 -bottom-px h-px bg-[var(--accent)]"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={drawerOpen}
                      aria-label={`Open ${item.label} menu panel`}
                      onClick={() => openPanelFor(item.id)}
                      className="rounded p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          drawerOpen && "rotate-180 text-[var(--accent)]"
                        )}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative rounded-md px-3 py-1.5 text-sm transition-colors",
                    active
                      ? "font-medium text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-pill"
                      className="absolute inset-x-3 -bottom-px h-px bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="zerovant-dropdown-menu"
              onClick={() => {
                setDrawerSection(null);
                setDrawerOpen((v) => !v);
              }}
              className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/90 px-2.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] sm:gap-2 sm:px-3.5"
            >
              {drawerOpen ? (
                <>
                  <X aria-hidden="true" className="size-3.5" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu aria-hidden="true" className="size-3.5" />
                  <span>Index</span>
                </>
              )}
            </button>
          </div>
        </Container>
      </div>

      {/* Top Dropdown Panel hosting structured Multi-Level Collapsible Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="zerovant-dropdown-menu"
            ref={panelRef}
            role="region"
            aria-label="Site directory dropdown menu"
            style={{ transformOrigin: "top center" }}
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
            transition={
              prefersReduced
                ? { duration: 0.16 }
                : { type: "spring", bounce: 0, duration: 0.34 }
            }
            className="glass-chrome absolute inset-x-0 top-full z-10 border-b border-[var(--border)]"
          >
            <Container className="py-6 sm:py-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Navigation Directory · Expand folders for nested links
                </span>
                <div className="sm:hidden">
                  <ThemeSwitcher />
                </div>
              </div>

              <MultiLevelCollapsibleMenu
                key={expandedContext.join("-")}
                nodes={COLLAPSIBLE_MENU_TREE}
                activePath={pathname}
                initialExpandedIds={expandedContext}
                onNavigate={() => setDrawerOpen(false)}
              />
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
