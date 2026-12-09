import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/editorial";

export default function NotFound() {
  return (
    <Container className="flex min-h-[65vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
        404 · Route Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight text-[var(--text-primary)] sm:text-7xl">
        The requested document or route could not be verified here.
      </h1>
      <p className="mt-5 max-w-xl text-base text-[var(--text-secondary)]">
        Inspect our active protocol directory or return to the Zerovant Labs
        overview.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-inverse)] px-5 py-2.5 text-sm font-medium text-[var(--text-on-inverse)] hover:bg-[var(--accent)] hover:text-white"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/build"
          className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent)]"
        >
          Build Directory
        </Link>
      </div>
    </Container>
  );
}
