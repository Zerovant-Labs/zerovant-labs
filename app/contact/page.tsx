import type { Metadata } from "next";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { ContactPanel } from "@/components/sections/contact-panel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct technical correspondence, collaboration inquiries, and responsible vulnerability disclosure for Zerovant Labs.",
};

export default function ContactPage() {
  return (
    <>
      <AuroraBackground className="border-b border-[var(--border)] bg-[var(--bg-canvas)]">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Collaboration & Correspondence</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-7xl">
            Reach our engineering team directly.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            For protocol engineering discussions, security assessments, or open
            source inquiries across ZekCap and TokenScope.
          </p>
        </Container>
      </AuroraBackground>

      <Section>
        <Container>
          <ContactPanel />
        </Container>
      </Section>
    </>
  );
}
