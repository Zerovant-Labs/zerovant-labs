export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectSummary {
  slug: "zekcap" | "tokenscope";
  name: string;
  shortLabel: string;
  category: string;
  ecosystem: string;
  statusBadge: string;
  license: string;
  headline: string;
  summary: string;
  logo: string;
  logoAlt: string;
  primaryUrl: string;
  primaryUrlLabel: string;
  repoUrl: string;
  caseStudyHref: string;
  highlights: string[];
  metrics: ProjectMetric[];
  shippedCapabilities: string[];
  limitationsAndRoadmap: string[];
  screenshots: ProjectScreenshot[];
}

export const PROJECTS: ProjectSummary[] = [
  {
    slug: "zekcap",
    name: "ZekCap",
    shortLabel: "Protocol 01 · Financial Infrastructure",
    category: "Privacy-Preserving Credit",
    ecosystem: "Stellar · Soroban (Protocol 30 Testnet)",
    statusBadge: "Stellar Testnet · Unaudited · Test Assets Only",
    license: "MIT (circuits use GPL-3.0 circomlib/snarkjs)",
    headline:
      "Private borrower eligibility via browser-side BN254 Groth16 proofs and shared cross-market exposure control.",
    summary:
      "Borrowers prove income, debt-to-income, and asset thresholds inside the browser without placing underlying financial records on-chain. Four independent Soroban markets share one USD risk controller so a borrower cannot draw a full limit multiple times.",
    logo: "/projects/zekcap/zekcap-logo.svg",
    logoAlt: "ZekCap circular emblem",
    primaryUrl: "https://zekcap.tech",
    primaryUrlLabel: "Open ZekCap Testnet",
    repoUrl: "https://github.com/Zerovant-Labs/ZekCap",
    caseStudyHref: "/build/zekcap",
    highlights: [
      "Original CreditAuthorizationV3 Circom circuit (12,058 R1CS constraints, 18 public signals) over BN254",
      "Unified creditControllerV3 enforcing one global USD allowance across tUSDC, tEURC, tUSDT0, and tETH markets",
      "Dual-tranche Lending Vaults separating senior Lend liquidity from junior first-loss Cover capacity",
      "21 Soroban contracts compiled, wired, and verified through Caatinga deployment scripts",
    ],
    metrics: [
      {
        label: "Circuit Size",
        value: "12,058 R1CS",
        detail: "CreditAuthorizationV3 with 18 domain-bound public signals",
      },
      {
        label: "Browser / Node Proving",
        value: "2,098 ms p50",
        detail: "Single-thread BN254 Groth16 proving measured on Node v22.13.1",
      },
      {
        label: "On-Chain Verification",
        value: "33.9M insns",
        detail: "zkVerifierV3 on Stellar Protocol 30 Testnet (13,953 stroops)",
      },
      {
        label: "Contract Topology",
        value: "21 instances",
        detail: "Acyclic Soroban call graph managed via Caatinga CLI",
      },
    ],
    shippedCapabilities: [
      "In-browser Groth16 BN254 proof generation using SHA-256 verified circuit WASM and zkey artifacts",
      "Strict canonical scalar validation rejecting nullifier + r replay aliases on verifier and controller contracts",
      "Live Testnet borrow, shared-risk accounting, repayment, and XLM collateral release flows",
      "Interactive /security-lab simulating and executing on-chain refusals (#50 Replay, #64 TierLocked, #69 RiskBoundExceeded, #72 NotLiquidatable)",
      "Reproducible cargo test workspace invariant suite (10,000-step model) and Vitest soundness suite",
    ],
    limitationsAndRoadmap: [
      "Deployed strictly on Stellar Testnet with project-issued synthetic assets; no mainnet deployment claimed",
      "Internal security assessment (SECURITY_AUDIT.md) completed; independent third-party external audit pending",
      "Single-party reproducible Phase 2 setup; production deployment requires a multi-party ceremony",
      "History-unlocked collateral tiers (Sapphire 100%, Emerald 90%, Diamond 70%) are verified via Rust ledger time-travel tests rather than live multi-month Testnet borrowing histories",
      "Keeper liquidation scripts operate manually rather than as a hosted keeper network",
    ],
    screenshots: [
      {
        src: "/projects/zekcap/01-hero.png",
        alt: "ZekCap V3 overview interface running on Stellar Testnet",
        caption:
          "V3 Testnet landing at zekcap.tech showing borrower flow across four synthetic markets.",
      },
      {
        src: "/projects/zekcap/06-proof-workbench.png",
        alt: "ZekCap Credit Passport and Groth16 Proof Workbench",
        caption:
          "CreditAuthorizationV3 workbench verifying circuit SHA-256 hashes prior to browser proving.",
      },
      {
        src: "/projects/zekcap/07-security-lab.png",
        alt: "ZekCap interactive Security Lab running live Testnet rejection checks",
        caption:
          "Adversarial /security-lab validating rejection of forged proofs, non-canonical scalars (nonce + r), and replays.",
      },
      {
        src: "/projects/zekcap/08-caatinga-protocol.png",
        alt: "ZekCap acyclic protocol architecture and contract call graph",
        caption:
          "Acyclic contract graph: markets invoke controller and vaults without reverse callbacks.",
      },
    ],
  },
  {
    slug: "tokenscope",
    name: "TokenScope",
    shortLabel: "Protocol 02 · Security Infrastructure",
    category: "Adversarial Runtime Verification",
    ecosystem: "Solana · Token-2022 · Mollusk SVM",
    statusBadge: "v0.1.0 · Apache-2.0 · 12 Rust Crates",
    license: "Apache-2.0",
    headline:
      "Adversarial Token-2022 security scanner executing un-mocked SBF bytecode inside Mollusk SVM.",
    summary:
      "Paste any Solana Program ID, Explorer URL, Anchor 0.30+ IDL, or BatchSpec JSON to load live SBF ELF bytecode against the real mainnet Token-2022 program in-process, evaluate decoded account invariants, minimize failing traces, and emit SARIF 2.1.0 reports.",
    logo: "/projects/tokenscope/tokenscope-logo-1x1.svg",
    logoAlt: "TokenScope vector emblem",
    primaryUrl: "https://tokenscope.79-137-204-191.nip.io/",
    primaryUrlLabel: "Open Live Scanner",
    repoUrl: "https://github.com/Zerovant-Labs/tokenscope",
    caseStudyHref: "/build/tokenscope",
    highlights: [
      "Executes un-mocked mainnet-snapshot Token-2022 ELF bytecode directly inside Mollusk SVM",
      "12-crate Rust workspace supporting Web Scanner (tokenscope serve), CLI, and 9-screen Ratatui TUI",
      "Evaluates 13 built-in invariants across decoded on-chain account state with 0–100 Safety Score",
      "Deterministic delta shrinking and OASIS SARIF 2.1.0 output for GitHub Code Scanning CI gates",
    ],
    metrics: [
      {
        label: "Instruction Speed",
        value: "43.2 us",
        detail: "In-memory Token-2022 instruction execution inside Mollusk SVM",
      },
      {
        label: "Workspace Scope",
        value: "12 crates / 303 tests",
        detail: "Verified unit, differential, CPI forwarder, and release-check tests",
      },
      {
        label: "Built-In Checks",
        value: "13 invariants",
        detail: "6 core solvency/accounting invariants plus 7 --extended checks",
      },
      {
        label: "Export Standard",
        value: "SARIF 2.1.0",
        detail: "Native CodeQL / GitHub Security tab reporting plus JSON & Markdown",
      },
    ],
    shippedCapabilities: [
      "Live RPC SBF ELF inspection and declarative GenericSbfAdapter BatchSpec execution (POST /api/sbf-run)",
      "1-click verification presets demonstrating vulnerable (75/100 INV-ACCT-001) vs corrected (100/100) escrows plus live mainnet audits",
      "Verified coverage for TransferFeeConfig (2-epoch fee delay, harvest, withdraw), CPI Guard (direct & forwarder), MemoTransfer atomic rollback, Multisig M > N fund-lock runtime behavior, Pausable, PermanentDelegate, DefaultAccountState, and Pointer extensions",
      "Delta-minimizing shrinker (tokenscope minimize) and regression corpus replay (tokenscope corpus)",
      "Ratatui 9-screen interactive TUI with verified terminal restoration under signals",
    ],
    limitationsAndRoadmap: [
      "An invariant violation demonstrates a state property mismatch under test assumptions, not automatic proof of exploitability",
      "Scenario generation & shrinking currently target the two built-in demo escrow flavors; external programs execute explicit hand-defined sbf-run specs",
      "Confidential Transfers (ZK ElGamal) and internal TokenMetadata TLV payload decoding are deliberately out of scope",
      "Transfer-hook tests run against a fixture hook program (demo-hook) rather than dynamic spl-tlv-account-resolution across arbitrary third-party PDAs",
      "In-process SVM execution abstracts validator Gossip/Tower BFT latency and cryptographic Ed25519 signature checks to is_signer state",
    ],
    screenshots: [
      {
        src: "/projects/tokenscope/screenshot-web-hero.png",
        alt: "TokenScope live web scanner showcase with Devnet and Mainnet presets",
        caption:
          "Live Web Scanner landing displaying Devnet fee-accounting detection and mainnet Locker inspection.",
      },
      {
        src: "/projects/tokenscope/screenshot-web-scanner.png",
        alt: "TokenScope Mainnet Meteora Locker analysis scoring 75 out of 100",
        caption:
          "Live SBF bytecode profile and automated 2% transfer-fee reachability audit (75/100 Safety Score).",
      },
      {
        src: "/projects/tokenscope/screenshot-1-tui.png",
        alt: "TokenScope 9-screen interactive Ratatui terminal interface",
        caption:
          "Interactive Ratatui TUI inspecting INV-ACCT-001 and INV-SOLV-001 discrepancies (1000 nominal vs 980 vault balance).",
      },
      {
        src: "/projects/tokenscope/screenshot-3-sarif-report.png",
        alt: "TokenScope SARIF 2.1.0 security gate report",
        caption:
          "Structured OASIS SARIF 2.1.0 output designed for automated CI pull-request security gates.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectSummary | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
