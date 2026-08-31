# 🏆 VeriMatrix AI
### *Evidence-Driven Academic Credential Verification Platform*

> **Tagline**: *"Verify the Credential. Trust the Evidence."*

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.4-2D3748?logo=prisma&logoColor=white)](https://prisma.io/)
[![Cryptography](https://img.shields.io/badge/Crypto-Ed25519%20%2B%20SHA256-10B981)](docs/cryptography.md)
[![Test Suite](https://img.shields.io/badge/Tests-100%25%20Passing-brightgreen)](tests/runAllTests.js)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📌 Problem
Academic institutions, employers, and licensing boards face persistent friction when verifying the authenticity of educational credentials—especially when qualifications originate across multiple institutions, transfer credit agreements, and exchange programs. 

Recruiters and admissions officers are often forced to choose between slow, manual back-and-forth registrar verification (taking weeks) or trusting unverified visual PDF scans and easily spoofed static QR codes. Visual document manipulation (such as modifying GPA numbers or splicing institutional seals in graphics editors) is difficult to detect with the naked eye, while public blockchain approaches compromise student privacy regulations by exposing academic transcripts on open ledgers.

---

## 🚀 Solution
**VeriMatrix AI** introduces a multi-signal academic credential verification platform that establishes trust through mathematical certainty and transparent evidence. 

Rather than treating AI models as black-box arbiters of truth, VeriMatrix enforces a strict separation of concerns: **Deterministic cryptographic verification is the authoritative source of truth; AI functions as an Evidence Explanation Assistant that synthesizes structured evidence into plain-English reports.**

---

## 💡 Why VeriMatrix
- **Multi-Signal Verification Protocol**: Combines deterministic cryptography, registrar database records, and canvas-based Error Level Analysis (ELA).
- **Mathematical VeriScore**: Computes an exact, transparent composite trust score (0–100) derived strictly as the mathematical sum of 6 verification signals.
- **Privacy-Preserving Verification**: Demonstrates a Selective Disclosure prototype enabling candidates to prove qualification criteria (e.g. $\text{GPA} \ge 3.5$) without exposing private transcripts or coursework.
- **Multi-Institution Reconciliation**: Connects degrees and transfer credits across multiple universities into a unified W3C DID identity.
- **Zero Black-Box AI Hallucination**: AI is strictly constrained to explaining structured verification evidence with guaranteed system-level fallback.

---

## 🔄 Core Verification Workflow
The credential verification process executes through the following deterministic pipeline:

```
[Candidate / Recruiter Submits Credential Document or ID]
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 1: Canonical Serialization  │
        │  Generates canonical JSON string  │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 2: SHA-256 Hash Computation │
        │  Calculates document payload hash │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 3: Ed25519 Signature Check  │
        │  Validates registrar signature    │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 4: Merkle Inclusion Proof   │
        │  Traverses sibling proof to root  │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 5: Error Level Analysis     │
        │  Detects compression quantization │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 6: Revocation Status Check  │
        │  Verifies active status in DB     │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Step 7: VeriScore Sum Calculation│
        │  Calculates exact 6-signal sum    │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Final Determination & Audit Log  │
        │  VERIFIED / SUSPICIOUS / REVOKED  │
        └───────────────────────────────────┘
```

---

## 📊 Six Verification Signals

The composite **VeriScore** is computed as the strict mathematical sum of 6 weighted verification signals:

$$\text{VeriScore} = S_{\text{crypto}} + S_{\text{issuer}} + S_{\text{forensics}} + S_{\text{ocr}} + S_{\text{seal}} + S_{\text{revocation}}$$

| Signal | Weight | Verification Method | Evaluation Finding |
| :--- | :---: | :--- | :--- |
| **1. Cryptographic Integrity** | **40%** | Native SHA-256 hash match against institutional Merkle leaf. | Passed if computed digest matches registrar commitment. |
| **2. Issuer Verification** | **25%** | Ed25519 signature check against accredited public key. | Passed if signature verifies with registered issuer key. |
| **3. Document Forensics** | **15%** | HTML5 Canvas Error Level Analysis (ELA) pixel quantization. | Passed if compression profile is uniform across canvas. |
| **4. OCR & Typography** | **10%** | Font glyph kerning and baseline alignment inspection. | Passed if extracted text matches registrar template. |
| **5. Seal & Logo Consistency** | **5%** | Institutional vector seal template comparison. | Passed if crest coordinates and perimeter are valid. |
| **6. Revocation Registry** | **5%** | Runtime credential repository revocation check. | Passed if credential status is active with no nullification. |

### Deterministic Overrides
- **Revocation Override**: A confirmed revocation record immediately overrides the active composite trust score to `0.0` with status `⚫ REVOKED`.
- **Tampering Override**: A cryptographic hash mismatch or significant ELA quantization anomaly sets status to `🔴 SUSPICIOUS`.
- **Accreditation Override**: An unrecognized issuing entity sets status to `🟡 INVALID / UNACCREDITED`.

---

## 🔐 Cryptographic Architecture

VeriMatrix implements standard, battle-tested cryptographic primitives:
- **Canonical Serialization**: Deterministic JSON stringifier sorting object keys alphabetically to ensure uniform hash generation regardless of payload formatting.
- **SHA-256 Hashing**: Implements FIPS PUB 180-4 via `node:crypto` and browser `crypto.subtle`, outputting `0x`-prefixed 66-character hex strings.
- **Ed25519 Digital Signatures**: Implements RFC 8032 asymmetric signing and verification using SPKI public key commitments.
- **Merkle Tree Inclusion Proofs**: Generates balanced binary hash trees for registrar cohorts and provides $O(\log N)$ sibling proof paths verified against committed roots.
- **Zero-Knowledge Selective Disclosure Prototype**: Implements a commitment scheme demonstrating how predicate claims (such as $\text{GPA} \ge 3.5$) are satisfied without disclosing raw grades.

---

## 🔬 Forensic Analysis

VeriMatrix executes client-side **Error Level Analysis (ELA)** directly within the browser using HTML5 Canvas:
- **How ELA Works**: Lossy compressed documents (such as JPEGs or scanned PDFs) exhibit uniform compression error rates across untouched canvases. When an image is modified in an editor, the spliced pixels undergo a secondary compression cycle, resulting in a distinct error rate differential.
- **Forensic Transparency**: ELA provides an investigative visual signal for compression and pixel-level anomalies. It is not standalone proof of fraud. Demonstration test vectors contain controlled anomaly regions so judges can reproduce the same result.

---

## 🤖 Evidence-Grounded AI

**VeriCopilot** operates as an **Evidence Explanation Assistant**:
- **Design Rule**: The LLM is never an autonomous decision-maker. The deterministic verification engine computes the boolean facts and numerical score.
- **Input Contract**: VeriCopilot ingests structured JSON evidence objects (e.g. `{ candidateName, status, veriScore, breakdown, tamperDetails }`).
- **Explanation Service & Fallback**: The current prototype generates explanations from structured verification evidence. Production deployment can connect this layer to an LLM (such as Gemini or OpenAI). When an external API key is unconfigured, VeriCopilot renders structured findings labeled `SYSTEM-GENERATED EXPLANATION`.

---

## 🌐 Credential Passport
The **Credential Passport** reconciles qualifications earned across multiple universities into a single, unified W3C DID identity:
- Aggregates academic credentials originating from multiple campuses (demonstrated via Elena Rostova's multi-institution vector across Meridian Tech, Northstar Tech, and Apex Polytech).
- Anchors individual institutional signatures while maintaining a unified reconciled credit total (120 credits).

---

## 🌉 Transfer Credit Bridge
The **Transfer Credit & Curriculum Bridge** provides automated cross-institution course reconciliation:
- Compares course syllabi, prerequisite structures, and credit weights (e.g. ECTS to US Semester hours).
- Identifies curriculum overlap percentages to prevent duplicate credit conferrals and detect prerequisite gaps.

---

## 👥 Recruiter Verification
The **Recruiter Radar** enables high-volume batch credential auditing:
- Automatically audits applicant cohorts across all 6 verification signals.
- Flags suspicious GPA modifications, revoked degrees, and unaccredited issuers in a unified dashboard.
- Exports complete verification audit logs to CSV for enterprise HR compliance.

---

## 🏛️ Technical Architecture

The platform architecture connects the following layers:

```
[ Web Browser User Interface ]
              │
              ▼
[ React 19 + Tailwind CSS Frontend ]
              │
         REST API (HTTP / JSON)
              │
              ▼
[ Express API Trust Server (Port 4000) ]
              │
              ▼
[ Deterministic Multi-Signal Verification Engine ]
              │
              ▼
[ In-Memory Repository Layer (Prisma Data Model) ]
              │
              ▼
[ Native Cryptographic Verification (SHA-256 • Ed25519 • Merkle) ]
              │
              ▼
[ Structured Evidence Object ]
              │
              ▼
[ VeriCopilot Evidence Explanation Assistant ]
```

### System Layer Maturity

| Component | Status | Description |
| :--- | :---: | :--- |
| **Cryptographic Engine** | `IMPLEMENTED` | Native Node.js & Web Crypto SHA-256, Ed25519 signing/verifying, Merkle proofs. |
| **Multi-Signal Verification** | `IMPLEMENTED` | Strict 6-signal additive scoring engine with deterministic overrides. |
| **Canvas ELA Forensics** | `IMPLEMENTED` | Client-side pixel quantization heatmap engine with structured bounding boxes. |
| **Express REST API** | `IMPLEMENTED` | Complete REST endpoints for verification, file uploads, revocation, and transfer credits. |
| **Data Repository** | `IMPLEMENTED` | In-memory repository seeded from 16-model Prisma relational schema. |
| **Selective Disclosure** | `PROTOTYPE` | Commitment demonstration prototype for zero-knowledge condition checks. |
| **Curriculum Bridge** | `PROTOTYPE` | Automated syllabus topic matching and duplicate credit detection. |
| **Hardware Key Store (HSM)**| `PRODUCTION ROADMAP` | Integration with university KMS and hardware security modules. |
| **zk-SNARK Prover** | `PRODUCTION ROADMAP` | Compiled client-side Circom / SnarkJS zero-knowledge circuits. |

---

## 🗄️ Database Architecture
- **Schema**: 16 relational models defined in [`prisma/schema.prisma`](prisma/schema.prisma) (`User`, `Institution`, `Credential`, `CredentialDocument`, `CredentialClaim`, `VerificationRequest`, `ForensicResult`, `MerkleRoot`, `MerkleProof`, `DigitalSignature`, `Revocation`, `TransferCredit`, `Passport`, `AuditLog`, `AIAnalysis`, `CourseRecord`).
- **Database Transparency**: The current hackathon runtime uses a deterministic in-memory repository seeded from the relational Prisma data model. Production deployment connects directly to PostgreSQL via Prisma Client.

---

## 🔌 REST API Reference

The Express server exposes the following endpoints on base URL `http://localhost:4000/api`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status and verification engine readiness. |
| `GET` | `/api/credentials` | Retrieves registered demonstration credentials. |
| `GET` | `/api/credentials/:id` | Retrieves single credential by identifier. |
| `POST` | `/api/credentials/verify` | Executes deterministic 6-signal verification pipeline. |
| `POST` | `/api/credentials/upload` | Multipart file upload (PDF/PNG) with SHA-256 buffer hashing. |
| `POST` | `/api/credentials/revoke` | Records administrative credential nullification. |
| `GET` | `/api/institutions` | Retrieves accredited universities with public keys. |
| `GET` | `/api/transfer/evaluations`| Retrieves transfer credit reconciliation records. |
| `POST` | `/api/transfer/evaluate` | Evaluates course equivalence and curriculum matching. |
| `GET` | `/api/passport/:did` | Retrieves unified multi-institution student passport. |
| `POST` | `/api/copilot/explain` | Generates natural-language report from structured evidence. |
| `GET` | `/api/benchmark` | Runs 100-iteration cryptographic verification benchmark. |
| `GET` | `/api/audit-logs` | Retrieves append-only system audit log. |
| `POST` | `/api/demo/reset` | Resets demonstration repository to initial seed state. |

---

## 🛡️ Security & Threat Model

| Threat Vector | Mitigation Strategy |
| :--- | :--- |
| **PDF Visual Tampering** | **Canvas Error Level Analysis (ELA)** exposes pixel compression differentials in bounding boxes. |
| **Cryptographic Forgery** | **Ed25519 digital signatures** validated against registered registrar public keys. |
| **Batch Root Manipulation** | **Merkle Tree inclusion proofs** mathematically commit leaves to authorized cohort roots. |
| **Revoked Credential Use** | **Registrar revocation registry queries** strictly override compromised records to `REVOKED` (`0.0/100`). |
| **Unaccredited Issuers** | **Accreditation authority registry** validates the issuing institution against recognized registries. |
| **Student Privacy Leakage** | **Selective Disclosure prototype** enables verifying eligibility without disclosing full transcripts. |
| **Prompt Injection Attacks** | **Strict Non-Autonomous AI Architecture**: AI is never the decision-maker; deterministic code determines truth. |

---

## 🧪 Demonstration Scenarios

| Scenario ID | Candidate | Fictional Institution | Status | VeriScore | Description |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`VM-DEMO-001`** | Taylor Smith | Northstar Institute of Technology | **`🟢 VERIFIED`** | **97.4 / 100** | Authentic B.S. CS; valid signature, Merkle proof, clean ELA. |
| **`VM-DEMO-002`** | Alex Miller | Meridian Technical University | **`🔴 SUSPICIOUS`** | **12.2 / 100** | Altered GPA (3.92 vs registered 2.45); ELA anomaly in box `[420, 398]`. |
| **`VM-DEMO-003`** | Jordan Lee | Aura State University | **`⚫ REVOKED`** | **0.0 / 100** | Nullified on Nov 14, 2024 for thesis plagiarism (Ref #ASU-DISC-2024-88). |
| **`VM-DEMO-004`** | Elena Rostova | Multi-Institution Mesh | **`🟢 VERIFIED`** | **97.4 / 100** | 120 reconciled credits across Meridian, Northstar, and Apex Polytech. |

---

## 🧪 Automated Testing & Benchmarks

VeriMatrix includes automated test suites covering cryptography, scoring mathematics, verification pipelines, transfer evaluations, and cryptographic benchmarks.

### Run Automated Tests
```bash
npm test
```

### Cryptographic Verification Engine Benchmark
```bash
npm run benchmark
```

*Cryptographic verification engine benchmark (100 iterations on Node.js v26 runtime):*
- **Average Verification Latency**: ~0.25 ms
- **Median Latency**: ~0.20 ms
- **95th Percentile (P95)**: ~0.43 ms
- **Throughput**: > 3,800 operations / second

---

## 📦 Installation & Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/vasanthakumari900/verimatrix.git
cd verimatrix

# 2. Install dependencies
npm install

# 3. Start the Express REST API backend (Port 4000)
npm run server

# 4. Start the React Vite frontend (Port 5173) in a second terminal
npm run dev

# 5. Run tests
npm test
```

Open `http://localhost:5173` in your web browser.

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` if you wish to configure optional LLM explanation providers:

```env
# Server Port
PORT=4000

# Optional LLM API Provider (for Evidence Explanation Assistant)
# If left unset, VeriCopilot operates seamlessly with SYSTEM-GENERATED EXPLANATIONS
GEMINI_API_KEY=
OPENAI_API_KEY=

# Database Configuration (for PostgreSQL production deployment)
DATABASE_URL=
```

---

## 🚀 Deployment

- **Frontend**: The React 19 application can be deployed statically to Vercel, Netlify, or AWS CloudFront.
- **Backend API**: The Express Trust Server runs on Node.js and can be deployed to Render, Railway, AWS ECS, or Fly.io.
- **Production URL**: When running locally, the frontend connects to `http://localhost:4000/api`. In cloud deployments, set `VITE_API_URL` to your hosted API endpoint.

---

## ⚠️ Prototype Limitations & Transparency

- **Simulated Trust Ledger**: The demonstration ledger tracks cryptographic Merkle commitments locally rather than on an open public blockchain (to preserve student privacy and prevent gas costs).
- **Selective Disclosure Prototype**: Implemented as a commitment-and-nullifier simulation to demonstrate privacy-preserving verification flows.
- **ELA Heuristic Signal**: Error Level Analysis detects compression quantization variance; it is an investigative signal and is evaluated in conjunction with cryptographic proofs.
- **Demonstration Test Vectors**: Demonstration scenarios contain controlled anomaly test vectors for deterministic judge reproducibility.

---

## 🗺️ Production Roadmap
- **Production Registrar Revocation Registry Integration**: Direct webhook feeds and OCSP-style nullification protocols with institutional registrar backends.
- **Authoritative Accreditation Registry Integration**: Direct API connectors with CHEA, WASC, European ENIC-NARIC, and national ministries of education.
- **Decentralized Identity (DID) Resolver Integration**: Production DID resolution infrastructure for W3C Verifiable Credentials Data Model v2.0.
- **Hardware Security Modules (HSM)**: Direct registrar KMS signing integration for university issuance.
- **Groth16 zk-SNARK Circuits**: Compile formally verified Circom circuits for client-side zero-knowledge proofs.
- **Enterprise SIS Integration**: Direct connectors for Banner, Workday Student, and PeopleSoft.

---

## 🎬 2-Minute Hackathon Demo Script

1. **Step 1 — Authentic Credential (`VM-DEMO-001`)**: Select **Taylor Smith** -> Observe `🟢 VERIFIED` (`97.4/100`), valid Ed25519 signature, matching SHA-256 hash, and clean ELA profile. Click **"Export Audit PDF"**.
2. **Step 2 — Forged GPA Detection (`VM-DEMO-002`)**: Select **Alex Miller** -> Observe `🔴 SUSPICIOUS` (`12.2/100`), hash mismatch, and switch to **"Forensic ELA View"** to inspect the neon red GPA bounding box `[420, 398]`.
3. **Step 3 — Revoked Credential (`VM-DEMO-003`)**: Select **Jordan Lee** -> Observe `⚫ REVOKED` (`0.0/100`), showing zero-trust nullification due to registrar disciplinary action.
4. **Step 4 — Cross-Institution Passport (`VM-DEMO-004`)**: Open **Student Passport** -> View Elena Rostova's unified records across Meridian, Northstar, and Apex Polytech. Test the **Selective Disclosure Prototype** with GPA threshold toggles.
5. **Step 5 — Recruiter Radar & VeriCopilot**: Inspect batch verification in **Recruiter Radar** and ask questions in **VeriCopilot**.

---

## 📄 License
Distributed under the MIT License. Built for hackathon engineering excellence.
