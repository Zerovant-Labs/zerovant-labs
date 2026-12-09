import type { Metadata } from "next";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ResearchDirectory } from "@/components/research/research-directory";
import { RESEARCH_NOTES } from "@/lib/content/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Engineering notes and technical references documented directly from ZekCap and TokenScope implementation findings.",
};

export default function ResearchPage() {
  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Research & Engineering Notes</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-7xl">
            Technical references grounded in running code.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            Notes published here are extracted directly from our public
            engineering specifications, adversarial test results, and protocol
            friction logs without fabricated external citations.
          </p>
        </Container>
      </AuroraBackground>

      <Section>
        <Container>
          <ResearchDirectory notes={RESEARCH_NOTES} />
        </Container>
      </Section>
    </>
  );
}
