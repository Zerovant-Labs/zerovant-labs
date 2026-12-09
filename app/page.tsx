import { HomeHero } from "@/components/sections/home-hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { ResearchDomains } from "@/components/sections/research-domains";
import { HomeNotesAndCta } from "@/components/sections/home-notes-cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <SelectedWork />
      <ResearchDomains />
      <HomeNotesAndCta />
    </>
  );
}
