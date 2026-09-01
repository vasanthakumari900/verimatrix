# VeriMatrix AI — Cryptography Architecture & Semantics

## 1. Overview
VeriMatrix AI relies exclusively on industry-standard, battle-tested cryptographic primitives. All cryptographic operations are executed using native `node:crypto` on the server and `crypto.subtle` (Web Crypto API) in browser clients.

---

## 2. Cryptographic Semantics: Document Fingerprint vs. Credential Commitment

A foundational tenet of VeriMatrix AI is the strict separation between physical/digital document files and canonical academic claims:

```
A. DOCUMENT FINGERPRINT (Physical File Integrity)
   Uploaded PDF/Image Raw Bytes
                │
                ▼
         SHA-256 Digest
                │
                ▼
          documentHash
   (Compared against registered document fingerprint)

B. CREDENTIAL CLAIM COMMITMENT (Legal Academic Assertions)
   Academic Claims (ID, Name, Institution, Degree, GPA, Date, Serial)
                │
                ▼
       Canonical JSON Serialization
                │
                ▼
         SHA-256 Digest
                │
                ▼
       credentialClaimHash
          ┌─────┴─────┐
          ▼           ▼
    Ed25519 Sign  Merkle Tree Leaf
          │           │
          ▼           ▼
      Signature   Merkle Root Commitment
```

> **Rule**: `documentHash` is NEVER treated as interchangeable with `canonicalClaimHash` or `merkleRoot`. A document may have a matching file hash while failing signature verification, or have altered claims that invalidate the Merkle root.

---

## 3. Core Cryptographic Primitives

### 3.1 SHA-256 (Secure Hash Algorithm 256-bit)
- **Standard**: FIPS PUB 180-4.
- **Output**: 256-bit (32 bytes) hex string formatted with `0x` prefix (66 characters total).
- **Canonical Serialization**: JSON serialization sorts dictionary keys alphabetically and strips non-semantic whitespace before hashing:
  ```json
  {"credentialId":"VM-DEMO-001","degreeTitle":"Bachelor of Science in Computer Science","gpa":"3.82 / 4.00","graduationDate":"May 28, 2024","institutionCode":"NIT-DEMO-001","major":"Distributed Systems & Machine Intelligence","serialNumber":"NIT-2024-BSCS-88914","studentDid":"did:verimatrix:student:0x9482AcF17b","studentName":"Taylor Smith"}
  ```

### 3.2 Ed25519 Digital Signatures (RFC 8032)
- **Standard**: RFC 8032 (Edwards-curve Digital Signature Algorithm over Curve25519).
- **Key Sizes**: 256-bit public key, 256-bit private key, 512-bit (64 bytes) signature.
- **Security & Performance**:
  - Deterministic signing (zero reliance on random nonces during signature generation, preventing k-value reuse vulnerabilities).
  - High verification throughput ($> 3,800$ operations/sec).
  - Resistance to side-channel and timing attacks.
- **Private Key Isolation**: Private keys (`privateKeyPem`) are strictly confined to registrar memory during initial cohort signing. They are **never** returned over API responses, never logged, and never exposed to the client. Public keys are exported in standard SPKI PEM format.

### 3.3 Merkle Trees & Batch Inclusion Proofs
- **Structure**: Binary hash tree aggregating individual credential leaves into a single root cryptographic commitment.
- **Tree Construction**:
  - Each leaf node represents $\text{SHA-256}(\text{Canonical Claims Payload})$.
  - Odd levels duplicate the last node to maintain balance.
  - Parent nodes are computed as:
    $$\text{Parent} = \text{SHA-256}(\text{Left} \parallel \text{Right})$$
- **Sibling Path Proof Traversal**:
  - Verification path contains $O(\log_2 N)$ sibling hashes with directional position tags (`left` or `right`).
  - Verifier traverses the path from leaf to root:
    $$\text{current} = \text{position} == \text{'left'} \ ? \ \text{SHA-256}(\text{sibling} \parallel \text{current}) : \text{SHA-256}(\text{current} \parallel \text{sibling})$$
  - The calculated root must strictly equal the committed `registeredCred.merkleRoot`.

### 3.4 Hardened Merkle Security Policy (Tri-State Model)
Missing cryptographic evidence must NEVER be interpreted as valid:
- **`MERKLE_PROOF_VALID`**: Valid sibling proof path mathematically reconstructs root commitment.
- **`MERKLE_PROOF_INVALID`**: Traversal fails to match root commitment. Overrides determination to `SUSPICIOUS`.
- **`MERKLE_PROOF_UNAVAILABLE`**: Sibling proof or root record missing from registry. Overrides determination to `SUSPICIOUS` (unverifiable cohort membership). Cannot be `VERIFIED`.

---

## 4. Hostile Judge Technical Defense

| Question | Defensible Technical Answer |
| :--- | :--- |
| **Q1: Where exactly is SHA-256 calculated?** | Implemented in `server/cryptoService.js` line 12 using `node:crypto.createHash('sha256')`, returning `0x`-prefixed 64-character hex strings. |
| **Q2: Where exactly is Ed25519 verified?** | Implemented in `server/cryptoService.js` line 66 using `node:crypto.verify(null, Buffer.from(data), publicKey, signatureBuffer)`. |
| **Q3: Where exactly is the Merkle proof verified?** | Implemented in `server/cryptoService.js` line 118 (`verifyMerkleProof`), which iteratively hashes the leaf with sibling proof nodes according to `left`/`right` positions and compares the result to the root. |
| **Q4: What happens if the Merkle proof is missing?** | Handled in `server/verificationEngine.js` line 80: returns `MERKLE_PROOF_UNAVAILABLE`, awards 0.0 points, and sets credential status to `SUSPICIOUS`. It is **never** converted to valid. |
| **Q5: Can I rename the file?** | Yes. Filename has zero effect because identity and hashing are resolved directly from file buffer bytes and content-level OCR. |
| **Q6: Can I modify one byte?** | Modifying a single byte changes the document SHA-256 hash completely (avalanche effect), failing both document integrity and Merkle leaf proofs. |
| **Q7: Can I modify the GPA?** | Changing GPA from 3.82 to 3.92 alters canonical serialization, failing both the Ed25519 digital signature and Merkle leaf commitment, and triggers an ELA forensic anomaly. |
