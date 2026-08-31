# VeriMatrix AI — Transparent Limitations & Engineering Boundaries

In accordance with rigorous engineering ethics and hackathon standards, this document explicitly details the boundaries, assumptions, and future roadmap of the VeriMatrix AI prototype.

## 1. What VeriMatrix AI DOES
- **Deterministic Cryptographic Verification**: Calculates real SHA-256 hashes, generates and validates Ed25519 digital signatures, and verifies Merkle tree branch inclusion proofs.
- **Client-Side Pixel Forensics**: Executes Error Level Analysis (ELA) on canvas pixels to detect compression quantization inconsistencies.
- **Structured Point Scoring**: Computes exact composite VeriScores without arbitrary hardcoded overrides.
- **Evidence Explanation Assistant**: Strictly grounds explanations on structured verification evidence JSON objects with automatic system-generated fallback.
- **Relational Data Modeling**: Implements 16 entities covering credentials, institutions, claims, proofs, and audit logs.

## 2. What VeriMatrix AI Does NOT Do (Current Prototype Scope)
- **Not a Live Public Blockchain**: The demonstration ledger is a cryptographic hash chain simulation. Storing private student transcripts on public blockchains violates student privacy regulations.
- **Zero-Knowledge Circuit Execution**: The selective disclosure feature is a commitment and nullifier prototype demonstrating zero-knowledge verification flow, not a compiled Circom / SnarkJS prover running in WebAssembly.
- **Standalone Proof of Fraud via ELA**: Error Level Analysis is a heuristic detection tool. Visual compression artifacts can occasionally occur from multiple re-saves; ELA must always be evaluated in conjunction with cryptographic proofs and repository checks.
- **Global Accreditation Integration**: The current institution registry is a demonstration dataset representing recognized universities.

## 3. Production Roadmap
- **Production Registrar Revocation Registry Integration**: Direct webhook feeds and OCSP-style nullification protocols with institutional registrar backends.
- **Authoritative Accreditation Registry Integration**: Direct API connectors with CHEA, WASC, European ENIC-NARIC, and national ministries of education.
- **Decentralized Identity (DID) Resolver Integration**: Production DID resolution infrastructure for W3C Verifiable Credentials Data Model v2.0.
- **Hardware Security Module (HSM) Key Management**: Registrar KMS and HSM signing integration for production diploma issuance.
- **zk-SNARK Circuit Compilation**: Formally verified Groth16 / Plonk Circom circuits running client-side in WebAssembly.
