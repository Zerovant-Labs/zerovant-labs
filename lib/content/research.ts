export type ResearchCategory =
  | "Applied Cryptography"
  | "Protocol Security"
  | "Financial Infrastructure";

export interface ResearchHeading {
  id: string;
  label: string;
}

export interface ResearchNote {
  slug: string;
  title: string;
  category: ResearchCategory;
  project: "ZekCap" | "TokenScope";
  summary: string;
  readingMinutes: number;
  sourceLabel: string;
  sourceUrl: string;
  headings: ResearchHeading[];
  tags: string[];
}

export const RESEARCH_CATEGORIES: ("All" | ResearchCategory)[] = [
  "All",
  "Applied Cryptography",
  "Protocol Security",
  "Financial Infrastructure",
];

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    slug: "bn254-non-canonical-scalar-replay",
    title: "Eliminating Non-Canonical BN254 Scalar Replay (n vs n + r) on Soroban",
    category: "Applied Cryptography",
    project: "ZekCap",
    summary:
      "Why silent modulo-r reduction inside cryptographic host primitives breaks nullifier replay protection unless verifier and controller contracts reject unreduced 256-bit scalar encodings before conversion.",
    readingMinutes: 5,
    sourceLabel: "ZekCap · RESEARCH_REPORT.md & CIRCUIT.md",
    sourceUrl: "https://github.com/Zerovant-Labs/ZekCap/blob/main/docs/RESEARCH_REPORT.md",
    headings: [
      { id: "problem", label: "Silent field reduction hazard" },
      { id: "encoding", label: "Canonical scalar boundary R_BE" },
      { id: "defense", label: "Defense-in-depth across verifier and controller" },
    ],
    tags: ["BN254", "Groth16", "Soroban", "CAP-0074", "Nullifiers"],
  },
  {
    slug: "token-2022-extension-hazards-mollusk",
    title: "Executing Un-Mocked Solana Token-2022 Bytecode in Mollusk SVM",
    category: "Protocol Security",
    project: "TokenScope",
    summary:
      "Observed runtime behavior across transfer-fee epoch lag, CPI Guard stack-height rules, MemoTransfer atomic rollbacks, and Multisig M > N fund locks executed directly against the bundled mainnet ELF.",
    readingMinutes: 6,
    sourceLabel: "TokenScope · docs/supported-extensions.md",
    sourceUrl:
      "https://github.com/Zerovant-Labs/tokenscope/blob/main/docs/supported-extensions.md",
    headings: [
      { id: "motivation", label: "Why off-chain mocks diverge from runtime" },
      { id: "observations", label: "Runtime observations across extensions" },
      { id: "invariants", label: "Decoded account-state invariants" },
    ],
    tags: ["Solana", "Token-2022", "Mollusk SVM", "SARIF 2.1.0"],
  },
  {
    slug: "shared-exposure-acyclic-lending",
    title: "Acyclic Cross-Contract Topology & Shared Risk Accounting on Stellar",
    category: "Financial Infrastructure",
    project: "ZekCap",
    summary:
      "Preventing double-borrowing across independent asset pools by funneling credit authorization through one global controller while maintaining an acyclic call graph.",
    readingMinutes: 5,
    sourceLabel: "ZekCap · README & ARCHITECTURE.md",
    sourceUrl: "https://github.com/Zerovant-Labs/ZekCap/blob/main/README.md",
    headings: [
      { id: "double-spend", label: "Cross-market allowance fragmentation" },
      { id: "acyclic", label: "Acyclic market -> controller boundaries" },
      { id: "tranches", label: "Dual-tranche Lend/Cover separation" },
    ],
    tags: ["Stellar", "DeFi Lending", "Caatinga", "Risk Accounting"],
  },
];

export function getResearchNote(slug: string): ResearchNote | undefined {
  return RESEARCH_NOTES.find((n) => n.slug === slug);
}
