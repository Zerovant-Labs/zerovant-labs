import type { Metadata } from "next";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";

export const metadata: Metadata = {
  title: "Terms & Licenses",
  description: "Open-source licensing and non-custodial research disclaimer.",
};

export default function TermsPage() {
  return (
    <Section className="border-t-0">
      <Container className="max-w-3xl">
        <SectionLabel>Legal · Licenses & Disclaimers</SectionLabel>
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-[var(--text-primary)]">
          Terms & Licenses
        </h1>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            Software repositories maintained by Zerovant Labs carry explicit
            open-source licenses at the repository root: MIT for ZekCap
            (incorporating third-party GPL-3.0 circomlib/snarkjs templates
            where noted) and Apache-2.0 for TokenScope.
          </p>
          <h2 className="font-serif text-2xl text-[var(--text-primary)]">
            Research & Testnet Disclaimer
          </h2>
          <p>
            ZekCap currently operates on Stellar Testnet with synthetic test
            assets (`tUSDC`, `tEURC`, `tUSDT0`, `tETH`) and has not received an
            independent external security audit. TokenScope v0.1.0 executes
            in-process invariant checks in Mollusk SVM where invariant
            violations represent state-property discrepancies rather than
            automated proof of exploitability.
          </p>
          <p>
            Nothing published on this site constitutes financial, investment,
            or legal advice, nor does Zerovant Labs claim incorporation status
            beyond public open-source software publication.
          </p>
        </div>
      </Container>
    </Section>
  );
}
