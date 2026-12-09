import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG } from "../lib/content/site";
import { PROJECTS } from "../lib/content/projects";
import { RESEARCH_NOTES } from "../lib/content/research";

const ROOT = path.resolve(__dirname, "..");

describe("Zerovant Labs content integrity", () => {
  it("keeps exact owner-specified brand text, contact email, and primary ZekCap domain", () => {
    expect(SITE_CONFIG.description).toBe(
      "Building secure protocols and privacy-preserving credit infrastructure."
    );
    expect(SITE_CONFIG.contactEmail).toBe("contact@zekcap.space");
    expect(SITE_CONFIG.zekcapUrl).toBe("https://zekcap.tech");
  });

  it("references existing brand and product asset files on disk", () => {
    const logoFile = path.join(ROOT, "public", SITE_CONFIG.logoPath);
    expect(fs.existsSync(logoFile)).toBe(true);

    for (const project of PROJECTS) {
      expect(
        fs.existsSync(path.join(ROOT, "public", project.logo))
      ).toBe(true);
      for (const shot of project.screenshots) {
        expect(
          fs.existsSync(path.join(ROOT, "public", shot.src))
        ).toBe(true);
      }
    }
  });

  it("ensures every research note maps to a real MDX file", () => {
    for (const note of RESEARCH_NOTES) {
      const mdxPath = path.join(ROOT, "content", "research", `${note.slug}.mdx`);
      expect(fs.existsSync(mdxPath)).toBe(true);
    }
  });
});
