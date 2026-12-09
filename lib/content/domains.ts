export interface EngineeringDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  artifacts: string[];
  linkedRoute: string;
  linkedLabel: string;
}

export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    id: "protocol-security",
    index: "01",
    title: "Protocol Security",
    subtitle: "Adversarial execution against un-mocked runtimes",
    description:
      "Static heuristics miss runtime extension interactions, fee-withholding rounding, and cross-program invocation quirks. We execute raw compiled binaries against authentic virtual machines and assert post-instruction state invariants directly.",
    artifacts: [
      "TokenScope Mollusk SVM executor",
      "ZekCap /security-lab live refusal checks",
      "SARIF 2.1.0 CI security gates",
    ],
    linkedRoute: "/build/tokenscope",
    linkedLabel: "Inspect TokenScope",
  },
  {
    id: "financial-infrastructure",
    index: "02",
    title: "Financial Infrastructure",
    subtitle: "Shared exposure and acyclic risk boundaries",
    description:
      "Undercollateralized or reputation-weighted credit markets collapse when independent venues count borrowing capacity in isolation. ZekCap enforces one canonical risk budget per verified credential across isolated Soroban asset markets.",
    artifacts: [
      "creditControllerV3 global exposure controller",
      "Dual-tranche senior/junior Lending Vaults",
      "Monotonic snapshot tier versioning",
    ],
    linkedRoute: "/build/zekcap",
    linkedLabel: "Inspect ZekCap",
  },
  {
    id: "applied-cryptography",
    index: "03",
    title: "Applied Cryptography",
    subtitle: "Client-side zero-knowledge proofs with strict domain binding",
    description:
      "Borrowers prove financial solvency and policy compliance locally in Web Workers without writing raw income or balances onto public ledgers, while host contracts reject non-canonical scalar aliases and cross-market replays.",
    artifacts: [
      "CreditAuthorizationV3 (12,058 R1CS, BN254)",
      "Canonical scalar < R_BE enforcement",
      "Protocol 25/26 Soroban host verification",
    ],
    linkedRoute: "/research/bn254-non-canonical-scalar-replay",
    linkedLabel: "Read scalar note",
  },
  {
    id: "systems-engineering",
    index: "04",
    title: "Systems Engineering",
    subtitle: "Deterministic pipelines, minimal dependencies, reproducible builds",
    description:
      "Every critical artifact is hashed and cross-verified from circuit compilation to contract deployment manifests. When toolchain assumptions break (such as BLS12-381 vs BN254 host parity), we document exact friction metrics publicly.",
    artifacts: [
      "12-crate Rust workspace & Pinocchio SBF targets",
      "Caatinga 21-contract topological deployment",
      "Offline & online artifact parity verifiers",
    ],
    linkedRoute: "/open-source",
    linkedLabel: "Browse repositories",
  },
];
