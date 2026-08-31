# VeriMatrix AI — Transparent Limitations & Engineering Boundaries

In accordance with rigorous engineering ethics and hackathon standards, this document explicitly details the boundaries, assumptions, and future roadmap of the VeriMatrix AI prototype.

## 1. What VeriMatrix AI DOES
- **Deterministic Cryptographic Verification**: Calculates real SHA-256 hashes, generates and validates Ed25519 digital signatures, and verifies Merkle tree branch inclusion proofs.
- **Client-Side Pixel Forensics**: Executes Error Level Analysis (ELA) on canvas pixels to detect compression quantization inconsistencies.
- **Structured Point Scoring**: Computes exact composite VeriScores without arbitrary hardcoded overrides.
- **Non-Autonomous Explainable AI**: Strictly grounds LLM explanations on structured evidence JSON objects with automatic system fallback.
- **Relational Data Modeling**: Implements 16 entities covering credentials, institutions, claims, proofs, and audit logs.

## 2. What VeriMatrix AI Does NOT Do (Current Prototype Scope)
- **Not a Live Public Blockchain**: The demonstration ledger is a cryptographic hash chain simulation. Storing private student transcripts on public blockchains violates student privacy regulations.
- **Zero-Knowledge Circuit Execution**: The selective disclosure feature is a commitment and nullifier prototype demonstrating zero-knowledge verification flow, not a compiled Circom / SnarkJS prover running in WebAssembly.
- **Standalone Proof of Fraud via ELA**: Error Level Analysis is a heuristic detection tool. Visual compression artifacts can occasionally occur from multiple re-saves; ELA must always be confirmed against cryptographic signatures and registrar databases.
- **Global Accreditation Integration**: The current institution registry is a curated demonstration dataset representing recognized universities.

## 3. Production Roadmap
- Compile formally verified Circom circuits for client-side zero-knowledge proof generation.
- Implement hardware security module (HSM) key management for university registrars.
- Expand OCR support with Tesseract.js / Google Document AI for arbitrary scanned diploma PDFs.
- Enable decentralized identity wallet exports (W3C Verifiable Credentials Data Model v2.0).
