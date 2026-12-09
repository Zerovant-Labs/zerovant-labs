export interface NavNode {
  id: string;
  label: string;
  href?: string;
  description: string;
  external?: boolean;
  tag?: string;
  iconName:
    | "compass"
    | "layers"
    | "shield"
    | "lock"
    | "book"
    | "code"
    | "mail"
    | "file"
    | "cpu"
    | "terminal";
  children?: NavNode[];
}

export const SITE_CONFIG = {
  name: "Zerovant Labs",
  shortName: "Zerovant",
  description:
    "Building secure protocols and privacy-preserving credit infrastructure.",
  heroTitleLines: ["Building the foundations", "of an open future."],
  heroSubtitle:
    "Zerovant Labs develops secure protocols, decentralized financial infrastructure and open-source systems.",
  intendedDomain: "https://zerovantlabs.tech",
  contactEmail: "contact@zekcap.space",
  githubOrg: "https://github.com/Zerovant-Labs",
  githubOrgHandle: "Zerovant-Labs",
  zekcapUrl: "https://zekcap.tech",
  tokenscopeUrl: "https://tokenscope.79-137-204-191.nip.io/",
  logoPath: "/brand/zerovant-mark.png",
  contributors: [
    {
      handle: "Dimank92",
      profileUrl: "https://github.com/Dimank92",
      focus: "Protocol systems, Stellar & Solana engineering, security verification",
    },
    {
      handle: "integral-830",
      profileUrl: "https://github.com/integral-830",
      focus: "Zero-knowledge circuits, architecture, adversarial tooling",
    },
  ],
} as const;

export const TOP_NAV_LINKS = [
  { id: "company", label: "Company", href: "/company", hasDropdown: false },
  { id: "build", label: "Build", href: "/build", hasDropdown: true },
  { id: "research", label: "Research", href: "/research", hasDropdown: true },
  { id: "open-source", label: "Open Source", href: "/open-source", hasDropdown: false },
  { id: "contact", label: "Contact", href: "/contact", hasDropdown: false },
] as const;

export const COLLAPSIBLE_MENU_TREE: NavNode[] = [
  {
    id: "company",
    label: "Company",
    href: "/company",
    description:
      "Engineering philosophy, verified milestones, and open-source stewardship.",
    iconName: "compass",
    tag: "OVERVIEW",
    children: [
      {
        id: "company-overview",
        label: "Mission & Principles",
        href: "/company",
        description:
          "How we separate provable claims from unverified protocol assumptions.",
        iconName: "file",
      },
      {
        id: "company-timeline",
        label: "Delivery Ledger",
        href: "/company#ledger",
        description:
          "Chronological log of shipped repositories and protocol engineering gates.",
        iconName: "terminal",
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    href: "/build",
    description:
      "Production-grade protocol prototypes, ZK credit markets, and SVM security scanners.",
    iconName: "layers",
    tag: "SYSTEMS",
    children: [
      {
        id: "build-directory",
        label: "Product Directory",
        href: "/build",
        description: "Coordinated overview of ZekCap and TokenScope.",
        iconName: "layers",
      },
      {
        id: "zekcap-group",
        label: "ZekCap — Private Credit",
        href: "/build/zekcap",
        description:
          "Groth16 BN254 credit authorization and shared exposure lending on Stellar Testnet.",
        iconName: "lock",
        tag: "STELLAR",
        children: [
          {
            id: "zekcap-case-study",
            label: "Architecture & Case Study",
            href: "/build/zekcap",
            description:
              "21 Soroban contracts, CreditAuthorizationV3 (12,058 R1CS), and dual-tranche vaults.",
            iconName: "cpu",
          },
          {
            id: "zekcap-live",
            label: "Launch ZekCap Testnet",
            href: "https://zekcap.tech",
            description: "Interactive Stellar Protocol 30 Testnet application.",
            external: true,
            iconName: "compass",
          },
        ],
      },
      {
        id: "tokenscope-group",
        label: "TokenScope — SVM Security",
        href: "/build/tokenscope",
        description:
          "Adversarial Solana Token-2022 bytecode verification in un-mocked Mollusk SVM.",
        iconName: "shield",
        tag: "SOLANA",
        children: [
          {
            id: "tokenscope-case-study",
            label: "Pipeline & Case Study",
            href: "/build/tokenscope",
            description:
              "12 Rust crates, 13 built-in invariants, 0–100 Safety Score and SARIF 2.1.0.",
            iconName: "terminal",
          },
          {
            id: "tokenscope-live",
            label: "Launch Live Web Scanner",
            href: "https://tokenscope.79-137-204-191.nip.io/",
            description: "Run live Program ID or BatchSpec checks in Mollusk SVM.",
            external: true,
            iconName: "shield",
          },
        ],
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    href: "/research",
    description:
      "Engineering notes documented strictly from implementation and protocol runtime findings.",
    iconName: "book",
    tag: "NOTES",
    children: [
      {
        id: "research-index",
        label: "All Engineering Notes",
        href: "/research",
        description: "Indexed technical findings from ZekCap and TokenScope.",
        iconName: "book",
      },
      {
        id: "note-bn254",
        label: "BN254 Non-Canonical Scalar Replay",
        href: "/research/bn254-non-canonical-scalar-replay",
        description:
          "Preventing nullifier alias replays modulo field order r on Soroban hosts.",
        iconName: "lock",
      },
      {
        id: "note-t22",
        label: "Token-2022 Runtime Invariants",
        href: "/research/token-2022-extension-hazards-mollusk",
        description:
          "Executing un-mocked Token-2022 SBF binaries across fee lag, CPI guard, and multisig quirks.",
        iconName: "shield",
      },
      {
        id: "note-acyclic",
        label: "Acyclic Shared Exposure Lending",
        href: "/research/shared-exposure-acyclic-lending",
        description:
          "Isolating multi-market credit caps behind an acyclic Soroban call graph.",
        iconName: "cpu",
      },
    ],
  },
  {
    id: "open-source",
    label: "Open Source",
    href: "/open-source",
    description:
      "Public Apache-2.0 and MIT repositories, verification scripts, and contributor pathways.",
    iconName: "code",
    tag: "GITHUB",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    description:
      "Direct technical correspondence, partnerships, and responsible vulnerability disclosure.",
    iconName: "mail",
    tag: "INQUIRY",
  },
];
