# 🏆 VeriMatrix AI
### *Evidence-Driven Academic Credential Trust Platform*

> **Tagline**: *"Verify the Credential. Trust the Evidence."*

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.4-2D3748?logo=prisma&logoColor=white)](https://prisma.io/)
[![Cryptography](https://img.shields.io/badge/Crypto-Ed25519%20%2B%20SHA256%20%2B%20Merkle-10B981)](docs/cryptography.md)
[![Test Suite](https://img.shields.io/badge/Tests-100%25%20Passing%20(8%20Suites)-brightgreen)](tests/runAllTests.js)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 1. Product

**VeriMatrix AI** is an evidence-driven academic credential verification platform. It evaluates the authenticity of academic diplomas, transcripts, and qualifications through cryptographically verifiable evidence and deterministic decision rules, digital signatures, Merkle inclusion proofs, and pixel-level document forensics—accompanied by explainable, non-autonomous AI reports.

---

## 2. Problem

> *"Institutions and employers may find it difficult to verify the authenticity of academic certificates, transcripts, and qualifications, particularly when records originate from multiple institutions."*

Recruiters and admissions officers are often forced to choose between slow, manual back-and-forth registrar verification (taking weeks) or trusting unverified visual PDF scans and easily spoofed static QR codes. Visual document manipulation (such as modifying GPA numbers or splicing institutional seals in graphics editors) is difficult to detect with the naked eye, while public blockchain approaches compromise student privacy regulations by exposing academic transcripts on open ledgers.

---

## 3. Solution

VeriMatrix AI bridges academic trust by coupling **deterministic verification** with **explainable evidence**:
1. **Deterministic Cryptographic Verification**: Calculates document SHA-256 digests, authenticates issuer Ed25519 digital signatures, and verifies Merkle inclusion proofs against committed registrar roots.
2. **Computer Vision Forensics**: Executes client-side Canvas Error Level Analysis (ELA) to detect JPEG compression quantization differentials in critical fields (e.g. GPA bounding boxes).
3. **Six-Signal VeriScore**: Derives an objective, mathematically transparent composite trust score ($0.0 - 100.0$) as the exact sum of 6 weighted verification signals, governed by deterministic critical overrides.
4. **VeriCopilot Evidence Explanation**: AI is strictly non-autonomous—it never decides authenticity, but translates structured evidence JSON into plain-English audits.

---

## 4. Differentiation

| Dimension | Generic QR / PDF Scanner | VeriMatrix AI Trust Platform |
| :--- | :--- | :--- |
| **Trust Source** | Static URL redirect (easily cloned) | Deterministic Ed25519 signature + Merkle root commitment |
| **Tampering Detection** | None (visual inspection only) | Dual check: SHA-256 payload mismatch + Canvas ELA quantization delta |
| **Scoring Model** | Binary or opaque heuristic | Transparent 6-signal additive score ($0.0 - 100.0$) with critical overrides |
| **Revocation** | Stale static links | Real-time registrar revocation registry check (strictly zeroes trust score) |
| **Privacy** | Full transcript exposed | Selective Disclosure prototype (proves qualification predicates without disclosure) |
| **Cross-Campus Trust** | Single-school silos | Multi-institution passport & 5-metric deterministic curriculum transfer bridge |
| **AI Role** | Black-box decision maker (hallucinates) | Non-autonomous Evidence Explanation Assistant grounded on structured JSON |

---

## 5. User Roles

The platform supports 4 key user roles:
1. **STUDENT**: Holds sovereign academic credentials, views unified multi-institution passports, and generates privacy-preserving selective disclosure proofs.
2. **ISSUER (INSTITUTION REGISTRAR)**: Generates graduation cohorts, computes SHA-256 Merkle tree commitments, anchors roots, and issues real-time credential revocations.
3. **RECRUITER / ADMISSIONS**: Executes single or high-volume batch credential audits, inspects visual ELA forensic heatmaps, queries VeriCopilot, and exports compliance reports.
4. **SYSTEM ADMINISTRATOR**: Audits immutable system logs, manages registered institutional public keys, and monitors verification engine health.

---

## 6. Verification Workflow

```
[Candidate / Recruiter Submits Credential Document or ID]
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 1: File Validation & Hash   │
        │  MIME validation, SHA-256 digest  │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 2: Content-Level OCR Parser │
        │  Extracts ID & claims from buffer │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 3: Canonical Serialization  │
        │  Deterministic JSON claim format  │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 4: Ed25519 Signature Check  │
        │  Validates registrar public key   │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 5: Merkle Proof Traversal   │
        │  Verifies sibling path to root    │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 6: Error Level Analysis     │
        │  Quantization differential canvas │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 7: Revocation Check         │
        │  Queries repository registry      │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 8: VeriScore Computation    │
        │  Exact additive sum + overrides   │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Final Determination & Audit Log  │
        │  VERIFIED / SUSPICIOUS / REVOKED  │
        └───────────────────────────────────┘
```

---

## 7. Six Verification Signals & Overrides

The composite **VeriScore** is computed strictly as the mathematical sum of 6 signals:

$$\text{VeriScore} = S_{\text{crypto}} + S_{\text{issuer}} + S_{\text{forensics}} + S_{\text{ocr}} + S_{\text{seal}} + S_{\text{revocation}}$$

| Signal | Weight | Authentic (`VM-DEMO-001`) | Tampered (`VM-DEMO-002`) | Verification Detail |
| :--- | :---: | :---: | :---: | :--- |
| **1. Cryptographic Integrity** | **40%** | 40.0 pts | 0.0 pts | SHA-256 hash match against Merkle tree leaf & valid root path. |
| **2. Issuer Verification** | **25%** | 25.0 pts | 0.0 pts | Ed25519 digital signature verified against accredited public key. |
| **3. Document Forensics (ELA)**| **15%** | 13.4 pts | 3.2 pts | Canvas JPEG re-compression quantization differential profile. |
| **4. OCR & Typography** | **10%** | 9.0 pts | 2.0 pts | Font glyph kerning and text extraction matched against claims. |
| **5. Seal / Logo Consistency** | **5%** | 5.0 pts | 2.0 pts | Official vector seal boundary and resolution verification. |
| **6. Revocation Registry** | **5%** | 5.0 pts | 5.0 pts | Registrar repository status (active with zero revocation events). |
| **TOTAL COMPOSITE SCORE** | **100%** | **97.4 / 100** | **12.2 / 100** | **Strict mathematical sum of displayed signal scores.** |

### Standardized Six-Signal Return Schema
Every signal evaluated returns a strict, machine-readable verification schema:
```json
{
  "signal": "Cryptographic Integrity",
  "weight": 40,
  "maxScore": 40,
  "score": 40.0,
  "status": "PASS",
  "evidence": "SHA-256 canonical hash matches registered Merkle tree leaf and sibling proof path validates to root commitment.",
  "detail": "SHA-256 hash perfectly matches registered Merkle tree leaf and signed root."
}
```
- `status`: Strictly one of `'PASS'`, `'FAIL'`, or `'UNAVAILABLE'`.
- Missing cryptographic evidence is strictly treated as `'UNAVAILABLE'` and never converted into a passing result.

### Deterministic Critical Overrides
- **REVOKED Override**: An active revocation record in the repository strictly zeroes the score to `0.0 / 100` with status `⚫ REVOKED`.
- **INVALID SIGNATURE / MERKLE FAILURE**: Immediately overrides determination to `🔴 SUSPICIOUS`.
- **MISSING MERKLE PROOF**: Evaluated as `MERKLE_PROOF_UNAVAILABLE`; status is capped at `SUSPICIOUS` (cannot be `VERIFIED`).
- **DOCUMENT HASH MISMATCH**: Sets status to `🔴 SUSPICIOUS`.
- **HIGH FORENSIC ANOMALY RISK**: Sets status to `🔴 SUSPICIOUS`.
- **ALL CRITICAL SIGNALS PASS + Score $\ge 80.0$**: Status is set to `🟢 VERIFIED`.

---

## 8. Cryptography Architecture

- **Document Fingerprint vs. Credential Commitment**:
  - *Document Fingerprint*: SHA-256 digest of the raw uploaded binary file (PDF/image).
  - *Credential Commitment*: SHA-256 digest of the canonical JSON claims, committed as a Merkle tree leaf.
- **Canonical Serialization**: Deterministic stringifier sorting dictionary keys alphabetically to ensure uniform hash generation regardless of whitespace or key insertion order.
- **Ed25519 Digital Signatures**: Implements RFC 8032 using Node.js `crypto.sign()` and `crypto.verify()`. Public keys are SPKI PEM format; private keys are strictly guarded and never sent over the API.
- **Merkle Trees & Inclusion Proofs**: Balanced binary hash trees aggregating student cohort leaves into a root commitment. Verifiers traverse $O(\log N)$ sibling hashes (`left`/`right`) to validate inclusion.
- **Tri-State Merkle Security Model**:
  - `MERKLE_PROOF_VALID`: Traverses sibling branch directly to root commitment (PASS).
  - `MERKLE_PROOF_INVALID`: Sibling branch traversal fails to match root (FAIL, overrides to `SUSPICIOUS`).
  - `MERKLE_PROOF_UNAVAILABLE`: Missing cryptographic proof or uncommitted cohort record (UNAVAILABLE, status capped at `SUSPICIOUS`, cannot be `VERIFIED`).
- **Selective Disclosure Prototype**: Demonstrates privacy-preserving condition proofs ($\text{GPA} \ge 3.5$) using deterministic commitments and nullifiers without disclosing raw transcripts.

---

## 9. Forensic Analysis (ELA)

- **Principle**: Lossy JPEG images exhibit uniform error rates across the canvas. Editing an image introduces a second compression cycle, creating measurable quantization differentials in altered regions.
- **Canvas Implementation**: Browser memory canvas re-compresses image at $Q = 0.75$, computes absolute pixel RGB deltas multiplied by a gain amplifier ($S = 20$), and renders an interactive neon heatmap.
- **Investigative Signal**: ELA identifies visual and structural anomalies. It is an investigative indicator, not standalone proof of fraud. Demonstration test vectors contain controlled anomaly regions for reproducible judging.

---

## 10. Evidence-Grounded AI (VeriCopilot)

- **Non-Autonomous Role**: VeriCopilot is an Evidence Explanation Assistant. The deterministic engine decides authenticity; AI explains evidence.
- **Input Contract**: VeriCopilot receives structured JSON evidence objects (cryptographic results, ELA bounding boxes, registrar records).
- **Honest Attribution**:
  - If a real LLM is configured via `GEMINI_API_KEY`, the explanation is rendered with an `AI-GENERATED EXPLANATION` badge.
  - If no external API key is present, the platform seamlessly provides structured findings labeled `SYSTEM-GENERATED EXPLANATION`.

---

## 11. Credential Passport

- **Multi-Institution Trust**: Aggregates academic records originating from multiple universities (demonstrated via Elena Rostova's dual specialization across Meridian Tech, Northstar Tech, and Apex Polytech).
- **DID Model**: Labeled as `DID-BASED IDENTITY PROTOTYPE` to accurately reflect W3C DID modeling without falsely claiming live DID network infrastructure.

---

## 12. Transfer Credit Curriculum Bridge

- **Deterministic 5-Signal Curriculum Engine**:
  - Course Title Match (30%)
  - Credit Weight Match (20%)
  - Syllabus Topic Overlap (30%)
  - Learning Outcomes Match (15%)
  - Prerequisite Validation (5%)
- **Zero Randomness**: Completely deterministic; zero pseudo-random number generator calls. Outcomes (`ACCEPTED`, `ACCEPTED_CONVERTED`, `DUPLICATE_CREDIT`, `REJECTED_PREREQUISITE_MISMATCH`, `MANUAL_REVIEW`) are strictly reproducible.

---

## 13. Recruiter Bulk Verification

- **Recruiter Radar**: Batch verification for applicant cohorts.
- **Engine Consistency**: Every applicant is verified using the same deterministic multi-signal engine.
- **Transparency**: Labeled `DEMONSTRATION BATCH` to avoid exaggerating live enterprise throughput.
- **Export**: Generates full audit logs in CSV format.

---

## 14. Architecture

```
[ Client User Interface (React 19 + Tailwind CSS + Canvas ELA) ]
                              │
                         REST API (HTTP / JSON)
                              │
                              ▼
        [ Express API Trust Server (Port 4000) ]
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
    [ OCR Service ]   [ Verification Engine ] [ Transfer Bridge ]
          │                   │                   │
          │             ┌─────┼─────┐             │
          │             ▼     ▼     ▼             │
          │           SHA256 Ed25519 Merkle       │
          └───────────────────┼───────────────────┘
                              ▼
               [ Clean Repository Layer ]
                              │
                              ▼
       [ In-Memory Store / PostgreSQL via Prisma ]
```

---

## 15. Database Architecture

- **Schema**: 16 relational models defined in [`prisma/schema.prisma`](prisma/schema.prisma) (`User`, `Institution`, `Credential`, `CredentialDocument`, `CredentialClaim`, `VerificationRequest`, `ForensicResult`, `MerkleRoot`, `MerkleProof`, `DigitalSignature`, `Revocation`, `TransferCredit`, `Passport`, `AuditLog`, `AIAnalysis`, `CourseRecord`).
- **Clean Repository Abstraction**: Located in [`server/repository/credentialRepository.js`](server/repository/credentialRepository.js). The verification engine never directly depends on UI demo constants.
- **Storage Transparency**: The current hackathon deployment uses a deterministic in-memory repository seeded from the Prisma relational schema, ready to connect directly to PostgreSQL via Prisma Client.

---

## 16. REST API Reference

Base URL: `http://localhost:4000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status and verification engine readiness. |
| `GET` | `/api/credentials` | Retrieves registered demonstration credentials. |
| `GET` | `/api/credentials/:id` | Retrieves single credential by identifier. |
| `POST` | `/api/credentials/verify` | Executes deterministic 6-signal verification pipeline. |
| `POST` | `/api/credentials/upload` | Multipart file upload (PDF/PNG/JPG) with content OCR and hash check. |
| `POST` | `/api/credentials/revoke` | Records administrative credential nullification. |
| `GET` | `/api/institutions` | Retrieves demonstration institution registry universities (private keys strictly stripped). |
| `GET` | `/api/transfer/evaluations`| Retrieves transfer credit reconciliation records. |
| `POST` | `/api/transfer/evaluate` | Evaluates course equivalence and curriculum matching deterministically. |
| `GET` | `/api/passport/:id` | Retrieves unified multi-institution student passport. |
| `POST` | `/api/copilot/explain` | Generates natural-language report from structured evidence. |
| `GET` | `/api/benchmark` | Runs 100-iteration cryptographic verification benchmark. |
| `GET` | `/api/audit-logs` | Retrieves append-only system audit log. |
| `POST` | `/api/demo/reset` | Resets demonstration repository to initial seed state. |

---

## 17. Security & Threat Model

- **Private Key Isolation**: Private keys are strictly confined to server memory during issuance and are never exposed over any API endpoint or in client code.
- **Strict Input & MIME Validation**: Uploads are validated for allowed MIME types (`application/pdf`, `image/png`, `image/jpeg`, `image/svg+xml`) and enforced to 25MB max size.
- **Zero Filename Influence**: Verification identity is resolved strictly from document byte/OCR content or explicit parameters.
- **Adversarial Resilience**: Defends against single-byte payload tampering, GPA modifications, forged Ed25519 signatures, and fake Merkle proofs.

---

## 18. Demonstration Scenarios

| Scenario ID | Candidate | Institution | Status | VeriScore | Demonstration Finding |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`VM-DEMO-001`** | Taylor Smith | Northstar Institute of Technology | **`🟢 VERIFIED`** | **97.4 / 100** | Authentic B.S. CS; valid signature, Merkle proof, clean ELA. |
| **`VM-DEMO-002`** | Alex Miller | Meridian Technical University | **`🔴 SUSPICIOUS`** | **12.2 / 100** | Altered GPA (3.92 vs registered 2.45); ELA anomaly in box `[420, 398]`. |
| **`VM-DEMO-003`** | Jordan Lee | Aura State University | **`⚫ REVOKED`** | **0.0 / 100** | Nullified for plagiarism (Ref #ASU-DISC-2024-88); active score strictly zeroes to 0.0. |
| **`VM-DEMO-004`** | Elena Rostova | Multi-Institution Trust Mesh | **`🟢 VERIFIED`** | **97.4 / 100** | 120 reconciled credits across Meridian, Northstar, and Apex Polytech. |

---

## 19. Automated Testing & Quality Gate

VeriMatrix includes an 8-module automated quality gate covering all technical requirements:

```bash
# Run all test suites
npm test

# Run isolated cryptographic performance benchmark
npm run benchmark
```

### Adversarial Attack Vectors Tested (100% Pass Rate)
- **ATTACK A — Filename Attack**: Renaming `forged.pdf` to `certificate.pdf` produces identical verification results.
- **ATTACK B — One-Byte Mutation**: Altering a single byte causes SHA-256 mismatch and Merkle proof rejection.
- **ATTACK C — GPA Modification**: 3.82 -> 3.92 detected via claim mismatch, signature failure, and forensic anomaly.
- **ATTACK D — Fake Signature**: Signatures from unauthorized keys fail against registered issuer public key.
- **ATTACK E — Fake Merkle Proof**: Tampered sibling hashes or invalid proof paths strictly rejected.
- **ATTACK F — Missing Merkle Proof**: Missing proof returns `MERKLE_PROOF_UNAVAILABLE` (never treated as valid).
- **ATTACK G — Unknown Credential**: Unregistered credential IDs return `CREDENTIAL_NOT_FOUND` / `CREDENTIAL_ID_UNRESOLVED`.
- **ATTACK H — Revocation Cycle**: Credential verified -> Revoked by Registrar -> Verified again yields `REVOKED` and strictly `0.0`.
- **ATTACK I — Verification Determinism**: 20/20 verification iterations produce identical deterministic outputs.
- **ATTACK J — Transfer Determinism**: 20/20 transfer evaluations yield identical deterministic results.

### Measured Performance Benchmark (100 Iterations)
- **Average Verification**: `~0.25 - 0.38 ms`
- **Median Verification**: `~0.21 - 0.42 ms`
- **Min Latency**: `~0.19 ms`
- **Max Latency**: `~1.38 ms`
- **P95 Latency**: `~0.44 - 0.63 ms`
- **Engine Throughput**: `> 2,500 operations / second`

*(Measured using high-resolution monotonic clocks on isolated in-memory verification engine execution).*

---

## 20. Installation & Local Setup

```bash
# 1. Clone repository
git clone https://github.com/vasanthakumari900/verimatrix.git
cd verimatrix

# 2. Install dependencies
npm install

# 3. Start Express REST API (Port 4000)
npm run server

# 4. In a second terminal, start Vite React frontend (Port 5173)
npm run dev

# 5. Run automated test gate
npm test
```

Open `http://localhost:5173` in your browser.

---

## 21. Environment Variables

See [`.env.example`](.env.example) for configuration options:

```env
PORT=4000
VITE_API_BASE_URL="http://localhost:4000/api"
NODE_ENV="development"

# Optional: LLM API key for VeriCopilot
GEMINI_API_KEY=""
OPENAI_API_KEY=""
```

---

## 22. Deployment

- **Frontend**: Vite bundle deployed to Vercel, Netlify, or AWS CloudFront.
- **Backend API**: Express Trust Server deployable to Render, Railway, AWS ECS, or Fly.io.
- **Database**: Connect PostgreSQL by setting `DATABASE_URL` and running `npx prisma migrate deploy`.

---

## 23. Transparent Prototype Limitations

- **Simulated Trust Ledger**: Demonstration ledger tracks cryptographic Merkle commitments locally rather than on a public blockchain (preserving student privacy regulations and avoiding gas costs).
- **Selective Disclosure Prototype**: Implemented as a commitment-and-nullifier simulation to demonstrate privacy workflows rather than compiled Circom / WebAssembly circuits.
- **ELA Investigative Signal**: Error Level Analysis is an investigative signal; it is evaluated in conjunction with cryptographic proofs and registrar records.
- **Controlled Test Vectors**: Demonstration scenarios contain controlled anomaly test vectors for deterministic judge reproducibility.

---

## 24. Production Roadmap

1. **Hardware Security Module (HSM)**: AWS CloudHSM / Google Cloud KMS registrar key signing.
2. **OCSP-Style Revocation Webhooks**: Real-time registrar event streaming for sub-second global revocation.
3. **zk-SNARK Circuit Compilation**: Production Groth16 / Plonk Circom circuits for client-side privacy proofs.
4. **SIS / ERP Integrations**: Turnkey plugins for Banner, Workday Student, and PeopleSoft.

---

## 📄 License
Distributed under the MIT License. Built for hackathon engineering excellence.
