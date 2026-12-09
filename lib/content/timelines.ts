import type { ChangelogEntry } from "@/components/ui/changelog-timeline";

export const COMPANY_MILESTONES: ChangelogEntry[] = [
  {
    id: "2026-12-08-tokenscope-scope-reconciled",
    date: "2026-12-08",
    category: "improved",
    title: "TokenScope public scope & release verification reconciled",
    subsystem: "TokenScope · Security",
    summary:
      "Aligned public roadmap gates, checksummed archive verification, and honest scan-check reporting across the 12-crate Rust workspace (303 passing tests, 13 built-in invariants, Web Scanner + CLI + TUI).",
    tags: ["Solana", "Mollusk SVM", "SARIF 2.1.0", "Apache-2.0"],
    href: "https://github.com/Zerovant-Labs/tokenscope",
  },
  {
    id: "2026-12-07-zekcap-v3-testnet",
    date: "2026-12-07",
    category: "new",
    title: "ZekCap V3 multi-market privacy lending running on Stellar Testnet",
    subsystem: "ZekCap · Protocol 30",
    summary:
      "Shipped 21 Soroban contract instances wired with Caatinga, CreditAuthorizationV3 (12,058 R1CS constraints, 18 signals), dual-tranche Lend/Cover vaults, and /security-lab live adversarial refusal suite.",
    tags: ["Stellar", "BN254 Groth16", "Soroban", "MIT"],
    href: "https://github.com/Zerovant-Labs/ZekCap",
  },
  {
    id: "2026-12-06-zekcap-parity-verification",
    date: "2026-12-06",
    category: "fixed",
    title: "Cross-layer V3 circuit, WASM hash & canonical scalar verification",
    subsystem: "ZekCap · Cryptography",
    summary:
      "Enforced strict scalar canonicality (< R_BE) on both zkVerifierV3 and creditControllerV3 to eliminate nullifier + r alias replays, and verified all 21 deployed contract hashes against caatinga.artifacts.json.",
    tags: ["Circom 2.2.3", "R_BE Guard", "Caatinga"],
    href: "https://github.com/Zerovant-Labs/ZekCap/blob/main/scripts/verify-artifacts.ts",
  },
  {
    id: "2026-12-05-org-formation",
    date: "2026-12-05",
    category: "new",
    title: "Zerovant Labs public GitHub organization established",
    subsystem: "Organization · Open Source",
    summary:
      "Consolidated protocol infrastructure and security verification work under github.com/Zerovant-Labs with open repositories, reproducible Quickstarts, and explicit trust-assumption documentation.",
    tags: ["GitHub Org", "Open Source", "Reproducibility"],
    href: "https://github.com/Zerovant-Labs",
  },
  {
    id: "2026-11-19-tokenscope-v010",
    date: "2026-11-19",
    category: "new",
    title: "TokenScope v0.1.0 multi-extension SVM engine & differential model",
    subsystem: "TokenScope · Core",
    summary:
      "Released in-process Token-2022 adversarial engine covering transfer fee 2-epoch lags, CPI Guard forwarder checks, MemoTransfer atomic rollbacks, Multisig M > N locks, and pure TokenReferenceModel differential checks.",
    tags: ["Rust 1.99", "Token-2022", "Pinocchio SBF"],
    href: "https://github.com/Zerovant-Labs/tokenscope/blob/main/CHANGELOG.md",
  },
];

export const ZEKCAP_MILESTONES: ChangelogEntry[] = [
  {
    id: "zk-m1-encoding",
    date: "2026-12-01",
    category: "new",
    title: "BN254 host research & canonical Circom <-> TypeScript <-> Rust golden vectors",
    subsystem: "Cryptographic Codec",
    summary:
      "Benchmarked Soroban Protocol 25/26 host functions (CAP-0074/0075/0080) and locked byte-exact G1/G2 big-endian layout and Fr scalar bounds across all layers.",
    tags: ["BN254", "CAP-0074", "Vitest + Cargo"],
  },
  {
    id: "zk-m3-scalar-guard",
    date: "2026-12-03",
    category: "fixed",
    title: "Eliminated non-canonical nullifier + r replay vulnerability",
    subsystem: "zkVerifierV3 + Controller",
    summary:
      "Rejected every 32-byte public signal >= BN254 scalar field order R_BE prior to field reduction, closing silent aliasing inside Soroban CryptoHazmat host primitives.",
    tags: ["Nullifiers", "Security", "Soroban"],
  },
  {
    id: "zk-m6-caatinga",
    date: "2026-12-06",
    category: "new",
    title: "21-contract acyclic deployment & strict Caatinga wiring",
    subsystem: "Caatinga CLI",
    summary:
      "Orchestrated registries, oracle router, tier policy registry, creditControllerV3, four synthetic markets, and four dual-tranche vaults on Testnet.",
    tags: ["ctg deploy", "ctg wire", "ctg status --strict"],
  },
  {
    id: "zk-m8-web-lab",
    date: "2026-12-07",
    category: "new",
    title: "Browser Web Worker prover & live /security-lab refusal harness",
    subsystem: "Web App · zekcap.tech",
    summary:
      "Embedded single-thread snarkjs prover validating artifact SHA-256 checksums before proof generation alongside live adversarial RPC simulation & validator refusal tests.",
    tags: ["zekcap.tech", "Web Worker", "18 Public Signals"],
    href: "https://zekcap.tech",
  },
];

export const TOKENSCOPE_MILESTONES: ChangelogEntry[] = [
  {
    id: "ts-r1-core",
    date: "2026-11-19",
    category: "new",
    title: "Mollusk SVM executor, 6 core invariants & delta-minimized shrinker",
    subsystem: "Core Engine",
    summary:
      "Executed un-mocked Token-2022 bytecode against Pinocchio vulnerable vs corrected escrow targets, surfacing 1000 nominal vs 980 withheld-fee vault discrepancies.",
    tags: ["INV-ACCT-001", "Pinocchio", "Shrinker"],
  },
  {
    id: "ts-r3-ext",
    date: "2026-11-26",
    category: "improved",
    title: "Extension suite: 2-epoch fee delay, CPI Guard forwarder & Multisig M > N",
    subsystem: "Extension Matrix",
    summary:
      "Added executable integration coverage across TransferFeeConfig epoch transitions, CPI stack-height bounds, MemoTransfer atomic rollbacks, and immutable pointers.",
    tags: ["13 Invariants", "TokenReferenceModel"],
  },
  {
    id: "ts-sarif-web",
    date: "2026-12-08",
    category: "new",
    title: "Live Web Scanner (POST /api/sbf-run), 0-100 Safety Score & SARIF 2.1.0",
    subsystem: "Web + CI/CD",
    summary:
      "Enabled zero-setup inspection of Devnet and Mainnet Solana Program IDs with Anchor 0.30+ IDL attachment, downloadable OASIS SARIF reports, and checksummed releases.",
    tags: ["SARIF 2.1.0", "Web Scanner", "303 Tests"],
    href: "https://tokenscope.79-137-204-191.nip.io/",
  },
];
