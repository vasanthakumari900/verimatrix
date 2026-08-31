# 🏆 VeriMatrix AI
### *A Trust Layer for Academic Credentials*

> **Tagline**: *"Verify the Credential. Trust the Evidence."*

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Web Crypto API](https://img.shields.io/badge/Web%20Crypto-SHA256-10B981)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📌 Problem Statement
Academic institutions and employers struggle to verify the authenticity of academic certificates, transcripts, and qualifications—particularly when student records originate across multiple institutions, transfer credits, and exchange programs. Fraudsters routinely alter GPAs, splice institutional seals in image editors, and present forged transcripts.

## 🚀 The VeriMatrix AI Solution
**VeriMatrix AI** introduces a breakthrough **Multi-Signal Verification Protocol**:
1. **Document Forensics (HTML5 Canvas ELA Heatmap)**:
   - Real-time client-side **Error Level Analysis (ELA)** detects pixel compression quantization anomalies in under 150ms.
   - Identifies digitally altered GPAs (e.g. photoshopped "3.92" vs original "2.45") and spliced seals with an interactive split comparison lens.
2. **Cryptographic SHA-256 Merkle Trust Mesh**:
   - Anchors cryptographic SHA-256 Merkle root commitments from accredited universities.
   - **Selective Disclosure Prototype**: Demonstrates how students can prove claims (e.g. *"Cumulative GPA ≥ 3.5 & B.S. CS"*) without disclosing private course grades or personal PII.
3. **Multi-Institution Credential Passport**:
   - Aggregates multi-institution transfer credits (e.g. Stanford + UC Berkeley + MIT) into a single, unified W3C DID passport.
4. **Transfer Credit & Curriculum Bridge**:
   - Automated syllabus reconciliation engine evaluating course equivalencies and preventing duplicate credit confers.
5. **Enterprise HR Batch Radar**:
   - Parallel AI auditing engine processing 50+ applicant documents in seconds with automated risk scoring.
6. **VeriCopilot AI**:
   - Autonomous conversational assistant reasoning over structured verification evidence.

---

## ⚡ Quick Start & Running Locally

### Prerequisites
- Node.js (v18.0 or later)
- npm or pnpm / yarn

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/your-org/verimatrix-ai.git
cd verimatrix-ai

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Run automated test suite
node tests/runAllTests.js
```

Open `http://localhost:5173` in your browser.

---

## 🎬 2-Minute Judge Demo Flow

1. **Step 1 — Forged GPA Detection**: Select **`2. Forged GPA (Alex Miller)`** -> View the glowing red ELA heatmap around GPA 3.92 -> Merkle hash mismatch yields a VeriScore of **18.2 / 100**.
2. **Step 2 — AI Evidence Reasoning**: Open **`VeriCopilot AI`** to see natural language explanations of the exact forensic signals.
3. **Step 3 — Genuine Credential**: Select **`1. Genuine Certificate (Jane Doe)`** -> All 6 independent signals pass (VeriScore: **98.4 / 100**).
4. **Step 4 — Multi-Institution Passport**: Open **`Credential Passport`** to view Elena Rostova's unified records across Stanford, Berkeley, and MIT.
5. **Step 5 — Transfer Credit Bridge**: Open **`Transfer Bridge`** to inspect automated course equivalency reconciliation.
6. **Step 6 — Recruiter Bulk Radar**: Open **`Recruiter Radar`** to run parallel screening across candidate pools.

---

## 🏗️ Technical Architecture & Credibility

| System Layer | Implementation Status | Technical Mechanism |
| :--- | :--- | :--- |
| **Cryptography** | **Implemented** | Native Web Crypto SHA-256, Merkle Tree construction, Merkle proof validation |
| **Forensics** | **Implemented** | HTML5 Canvas Error Level Analysis (ELA) pixel differential quantization |
| **Scoring** | **Implemented** | Multi-signal weighted algorithm (Crypto 40%, Issuer 25%, Forensics 15%, OCR 10%, Seal 5%, Revocation 5%) |
| **Selective Disclosure** | **Prototype** | Demonstrates condition validation without PII exposure |
| **Trust Ledger** | **Prototype** | Local demonstration environment tracking Merkle commitments |
| **Production Roadmap** | **Future** | Direct SIS integrations (Banner, Workday Student) & production Groth16 zk-SNARK circuits |

---

## 📄 License
Distributed under the MIT License. Built for hackathon excellence.
