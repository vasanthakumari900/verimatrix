# VeriMatrix AI — Cryptography Architecture

## 1. Overview
VeriMatrix AI relies on industry-standard, battle-tested cryptographic primitives rather than proprietary encryption schemes. All cryptographic operations use `node:crypto` on the server and native `crypto.subtle` (Web Crypto API) in browser clients.

## 2. Core Primitives

### 2.1 SHA-256 (Secure Hash Algorithm 256-bit)
- **Standard**: FIPS PUB 180-4.
- **Output**: 256-bit (32 bytes) hex string formatted with `0x` prefix (66 characters total).
- **Role**: Computes deterministic fingerprints of canonical credential JSON payloads and raw uploaded binary documents.

### 2.2 Ed25519 Digital Signatures
- **Standard**: RFC 8032 (Edwards-curve Digital Signature Algorithm over Curve25519).
- **Key Sizes**: 256-bit public key, 256-bit private key, 512-bit (64 bytes) signature.
- **Why Ed25519?**: Ed25519 provides high performance, immunity to side-channel timing attacks, deterministic signature generation (no reliance on random nonce generation during signing), and compact key sizes.
- **Format**: Public keys are formatted as `ed25519:<hex>` and exported in standard SPKI PEM format.

### 2.3 Merkle Trees & Batch Inclusion Proofs
- **Structure**: Binary hash tree aggregating individual credential leaves into a single root cryptographic commitment.
- **Tree Construction**:
  - Each leaf node represents $H(\text{Canonical Credential Payload})$.
  - For levels with an odd number of nodes, the last leaf is duplicated to maintain a balanced binary structure.
  - Parent nodes are computed as $H(\text{Left} \parallel \text{Right})$.
- **Inclusion Proof**:
  - Verification path contains $O(\log_2 N)$ sibling hashes and directional tags (`left` or `right`).
  - Verifier reconstructs the root hash in $O(\log_2 N)$ time without needing access to any other credentials in the cohort.

### 2.4 Zero-Knowledge Selective Disclosure (Prototype)
- **Concept**: Enables credential holders to prove qualification predicates (such as $\text{GPA} \ge 3.5$) without revealing exact numeric grades, non-major coursework, or personally identifiable data.
- **Mechanism**: Implemented as a zero-knowledge commitment scheme with nullifiers. Production deployments target a Groth16 / Plonk zk-SNARK circuit.
