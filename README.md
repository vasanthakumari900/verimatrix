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

## 📌 Executive Summary
**VeriMatrix AI** is an evidence-driven academic credential verification platform that combines document analysis, cryptographic integrity, issuer verification, revocation status, multi-institution credential management, and explainable AI.

Rather than relying on non-deterministic AI as an arbiter of truth, VeriMatrix enforces a strict engineering principle: **Deterministic cryptographic verification is the source of truth; AI strictly explains structured evidence.**

---

## 🚀 Key Technical Pillars

### 1. Deterministic Multi-Signal Verification Pipeline
- **Ed25519 Institutional Signatures**: Generates and verifies cryptographic signatures against registered registrar public keys.
- **Merkle Tree Inclusion Proofs**: Validates that credential leaves mathematically commit to authorized institutional batch roots ($O(\log N)$ verification complexity).
- **SHA-256 Canonical Hashing**: Ensures deterministic data serialization and binary document integrity.
- **Real-Time Revocation Registry**: Database-backed nullification checks that strictly override compromised credentials to `REVOKED` (VeriScore: `0.0/100`).

### 2. Canvas Error Level Analysis (ELA) Forensic Engine
- Client-side pixel analysis computing quantization error differentials across lossy compression layers.
- Detects localized visual modifications (e.g. photoshopped GPAs) and generates real-time neon forensic heatmaps and structured anomaly bounding boxes.

### 3. VeriScore Mathematical Trust Engine
- Transparent, strictly additive 100-point composite scoring model:
  - **Cryptographic Integrity (40 pts)**
  - **Issuer Verification (25 pts)**
  - **Document Forensics (15 pts)**
  - **OCR & Typography Consistency (10 pts)**
  - **Institutional Seal / Logo Consistency (5 pts)**
  - **Revocation Registry Status (5 pts)**
- No hardcoded score overrides: composite scores strictly equal the exact mathematical sum of signal points.

### 4. VeriCopilot Explainable AI
- Non-autonomous AI reasoning assistant grounded strictly on structured verification evidence JSON.
- Provides recruiter-friendly explanations with automatic `SYSTEM-GENERATED EXPLANATION` fallback if external LLM APIs are unreachable.

### 5. Multi-Institution Credential Passport & Transfer Credit Bridge
- Reconciles transfer credits and exchange program credentials from multiple campuses into a unified W3C DID identity (Elena Rostova demo vector).
- Deterministic syllabus matching engine comparing course prerequisites, ECTS/US semester credit conversions, and duplicate credit prevention.

---

## ⚡ Quick Start & Running Locally

### Prerequisites
- Node.js (v18.0 or later)
- npm or pnpm / yarn

### Installation
```bash
# 1. Clone repository & install dependencies
git clone https://github.com/your-org/verimatrix-ai.git
cd verimatrix-ai
npm install

# 2. Start the Express REST API backend (Port 4000)
npm run server

# 3. Start the Vite React Frontend (Port 5173) in a second terminal
npm run dev

# 4. Run automated test suite
npm test

# 5. Run performance benchmark (100 iterations)
npm run benchmark
```

Open `http://localhost:5173` in your web browser.

---

## 🧪 Demonstration Test Vectors

| Credential ID | Candidate | Issuing Institution | Verification Outcome | VeriScore | Key Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`VM-DEMO-001`** | Taylor Smith | Northstar Institute of Tech | **`🟢 VERIFIED`** | **97.4 / 100** | SHA-256 hash matched, Ed25519 signature valid, clean ELA. |
| **`VM-DEMO-002`** | Alex Miller | Meridian Technical University | **`🔴 SUSPICIOUS`** | **12.2 / 100** | Hash mismatch, GPA bounding box anomaly (altered 3.92 vs registered 2.45). |
| **`VM-DEMO-003`** | Jordan Lee | Aura State University | **`⚫ REVOKED`** | **0.0 / 100** | Nullified on Nov 14, 2024 by registrar disciplinary board for plagiarism. |
| **`VM-DEMO-004`** | Elena Rostova | Multi-Institution Mesh | **`🟢 VERIFIED`** | **97.4 / 100** | 120 reconciled credits across Meridian, Northstar, and Apex Polytech. |

---

## 📚 Technical Documentation Guides

Detailed technical specifications are available in the [`docs/`](docs/) directory:

- [**System Architecture**](docs/architecture.md): Architectural topology and module contracts.
- [**Verification Flow**](docs/verification-flow.md): Step-by-step deterministic decision pipeline.
- [**Cryptography Reference**](docs/cryptography.md): Ed25519, SHA-256, and Merkle tree implementation details.
- [**AI & Explainability**](docs/ai.md): Structured evidence grounding and system fallback protocol.
- [**Database Schema**](docs/database.md): 16 Prisma relational entities and repository layer.
- [**REST API Documentation**](docs/api.md): Complete endpoint definitions and request/response payloads.
- [**Security & Threat Model**](docs/security.md): Threat mitigation matrix and security boundaries.
- [**2-Minute Demo Script**](docs/demo.md): Step-by-step hackathon judging presentation guide.
- [**Engineering Limitations**](docs/limitations.md): Transparent technical boundaries and production roadmap.

---

## 📊 Performance Benchmarks

Measured on Node.js v26 runtime (100 verification iterations):
- **Average Verification Latency**: ~0.21 ms
- **Median Latency**: ~0.18 ms
- **95th Percentile (P95)**: ~0.29 ms
- **Engine Throughput**: > 4,800 operations / second

---

## 📄 License
Distributed under the MIT License. Built for hackathon engineering excellence.
