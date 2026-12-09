import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/editorial";
import { SITE_CONFIG } from "@/lib/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Zerovant Labs
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
              Direct correspondence:{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Organization
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/company" className="hover:text-[var(--accent)]">
                    Company
                  </Link>
                </li>
                <li>
                  <Link href="/research" className="hover:text-[var(--accent)]">
                    Research
                  </Link>
                </li>
                <li>
                  <Link
                    href="/open-source"
                    className="hover:text-[var(--accent)]"
                  >
                    Open Source
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[var(--accent)]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Systems
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/build" className="hover:text-[var(--accent)]">
                    Build Directory
                  </Link>
                </li>
                <li>
                  <Link
                    href="/build/zekcap"
                    className="hover:text-[var(--accent)]"
                  >
                    ZekCap
                  </Link>
                </li>
                <li>
                  <Link
                    href="/build/tokenscope"
                    className="hover:text-[var(--accent)]"
                  >
                    TokenScope
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.zekcapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    <span>zekcap.tech</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Verification & Policies
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.githubOrg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[var(--accent)]">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[var(--accent)]">
                    Terms & Licenses
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--border-subtle)] pt-8">
          <div className="overflow-hidden">
            <p
              aria-hidden="true"
              className="select-none font-serif text-[13vw] leading-[0.88] tracking-[-0.04em] text-[var(--text-primary)]/90 sm:text-[10vw] lg:text-[9.2rem]"
            >
              Zerovant Labs
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[var(--text-muted)]">
            <p>
              Pre-audit research and testnet software only. No financial advice
              or mainnet custody claims.
            </p>
            <p>Local preview target · Intended canonical: zerovantlabs.tech</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
