export interface GitHubRepoInfo {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  license: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubOrgSnapshot {
  source: "live-github-api" | "curated-fallback";
  syncedAtLabel: string;
  org: {
    name: string;
    login: string;
    description: string;
    htmlUrl: string;
    email: string;
  };
  repos: GitHubRepoInfo[];
}

const FALLBACK_SNAPSHOT: GitHubOrgSnapshot = {
  source: "curated-fallback",
  syncedAtLabel: "Static baseline verified against Zerovant-Labs repositories",
  org: {
    name: "Zerovant Labs",
    login: "Zerovant-Labs",
    description:
      "Building secure protocols and privacy-preserving credit infrastructure.",
    htmlUrl: "https://github.com/Zerovant-Labs",
    email: "contact@zekcap.space",
  },
  repos: [
    {
      name: "ZekCap",
      fullName: "Zerovant-Labs/ZekCap",
      description:
        "Privacy-preserving DeFi lending infrastructure on Stellar, powered by zero-knowledge credit authorization, shared exposure accounting and dual-tranche lending vaults.",
      htmlUrl: "https://github.com/Zerovant-Labs/ZekCap",
      homepage: "https://zekcap.tech",
      language: "TypeScript / Rust / Circom",
      license: "MIT",
      topics: ["stellar", "soroban", "groth16", "bn254", "zero-knowledge", "caatinga"],
      stars: 1,
      forks: 0,
      updatedAt: "2026-12-07",
    },
    {
      name: "tokenscope",
      fullName: "Zerovant-Labs/tokenscope",
      description:
        "Adversarial Token-2022 security scanner for Solana — paste any Program ID to run un-mocked Mollusk SVM bytecode audits, get a 0–100 Safety Score and SARIF 2.1.0 report.",
      htmlUrl: "https://github.com/Zerovant-Labs/tokenscope",
      homepage: "https://tokenscope.79-137-204-191.nip.io/",
      language: "Rust",
      license: "Apache-2.0",
      topics: ["solana", "token-2022", "mollusk-svm", "rust", "sarif", "security-scanner"],
      stars: 2,
      forks: 1,
      updatedAt: "2026-12-08",
    },
  ],
};

export async function fetchZerovantGitHubSnapshot(): Promise<GitHubOrgSnapshot> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zerovant-labs-site",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [orgRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/orgs/Zerovant-Labs", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/orgs/Zerovant-Labs/repos?sort=updated", {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!orgRes.ok || !reposRes.ok) {
      return FALLBACK_SNAPSHOT;
    }

    const orgData = (await orgRes.json()) as {
      name?: string;
      login?: string;
      description?: string;
      html_url?: string;
      email?: string;
    };
    const reposData = (await reposRes.json()) as Array<{
      name: string;
      full_name: string;
      description: string | null;
      html_url: string;
      homepage: string | null;
      language: string | null;
      license?: { spdx_id?: string | null } | null;
      topics?: string[];
      stargazers_count?: number;
      forks_count?: number;
      pushed_at?: string;
    }>;

    if (!Array.isArray(reposData) || reposData.length === 0) {
      return FALLBACK_SNAPSHOT;
    }

    return {
      source: "live-github-api",
      syncedAtLabel: "Server-cached GitHub API metadata (1h revalidation)",
      org: {
        name: orgData.name || FALLBACK_SNAPSHOT.org.name,
        login: orgData.login || FALLBACK_SNAPSHOT.org.login,
        description:
          orgData.description || FALLBACK_SNAPSHOT.org.description,
        htmlUrl: orgData.html_url || FALLBACK_SNAPSHOT.org.htmlUrl,
        email: orgData.email || FALLBACK_SNAPSHOT.org.email,
      },
      repos: reposData.map((repo) => ({
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description || "Open-source protocol infrastructure.",
        htmlUrl: repo.html_url,
        homepage:
          repo.name.toLowerCase() === "zekcap"
            ? "https://zekcap.tech"
            : repo.homepage || null,
        language: repo.language || "Rust / TypeScript",
        license: repo.license?.spdx_id || "See repository",
        topics: repo.topics || [],
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        updatedAt: (repo.pushed_at || "").slice(0, 10) || "2026-12",
      })),
    };
  } catch {
    return FALLBACK_SNAPSHOT;
  }
}
