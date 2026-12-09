import type { Metadata } from "next";
import { Container, Section, SectionLabel } from "@/components/ui/editorial";
import { SITE_CONFIG } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Data processing and local storage disclosure for Zerovant Labs.",
};

export default function PrivacyPage() {
  return (
    <Section className="border-t-0">
      <Container className="max-w-3xl">
        <SectionLabel>Policy · Accurate Data Processing</SectionLabel>
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-[var(--text-primary)]">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            This corporate site is a static and server-rendered technical
            showcase for Zerovant Labs. It operates with no user accounts, no
            database tracking, no advertising cookies, and no third-party
            behavioral analytics scripts.
          </p>
          <h2 className="font-serif text-2xl text-[var(--text-primary)]">
            Local Browser Storage
          </h2>
          <p>
            The interface stores your selected color theme (`light`, `dark`, or
            `system`) locally under the key `zerovant-theme` and plays the entry
            splash animation once per session using `zerovant-splash-played`.
            Neither value is transmitted to any external analytics service.
          </p>
          <h2 className="font-serif text-2xl text-[var(--text-primary)]">
            Server Metadata Fetch
          </h2>
          <p>
            The `/open-source` route periodically queries public GitHub REST
            metadata (`api.github.com/orgs/Zerovant-Labs`) on the server with
            1-hour HTTP caching to display accurate repository status.
          </p>
          <h2 className="font-serif text-2xl text-[var(--text-primary)]">
            Direct Correspondence
          </h2>
          <p>
            When you email{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-[var(--accent)] underline underline-offset-4"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            , your message is handled solely for technical or administrative
            reply via standard email infrastructure.
          </p>
        </div>
      </Container>
    </Section>
  );
}
