import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, id, ...props }) => (
      <h2
        id={id}
        className="mt-12 mb-4 scroll-mt-24 font-serif text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, id, ...props }) => (
      <h3
        id={id}
        className="mt-8 mb-3 scroll-mt-24 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
        {...props}
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p
        className="mb-5 text-[16px] leading-[1.75] text-[var(--text-secondary)]"
        {...props}
      >
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul
        className="mb-6 list-disc space-y-2 pl-6 text-[16px] leading-[1.7] text-[var(--text-secondary)]"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="mb-6 list-decimal space-y-2 pl-6 text-[16px] leading-[1.7] text-[var(--text-secondary)]"
        {...props}
      >
        {children}
      </ol>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="my-6 border-l-2 border-[var(--accent)] bg-[var(--bg-surface)] py-3 pr-5 pl-5 text-[15px] italic text-[var(--text-secondary)]"
        {...props}
      >
        {children}
      </blockquote>
    ),
    pre: ({ children, ...props }) => (
      <pre
        className="my-6 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4 font-mono text-[13px] leading-relaxed text-[var(--text-primary)]"
        {...props}
      >
        {children}
      </pre>
    ),
    code: ({ children, ...props }) => (
      <code
        className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--text-primary)]"
        {...props}
      >
        {children}
      </code>
    ),
    a: ({ children, href, ...props }) => (
      <a
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noreferrer" : undefined}
        className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
        {...props}
      >
        {children}
      </a>
    ),
    ...components,
  };
}
