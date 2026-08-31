# VeriMatrix AI — System Architecture

## 1. Overview
VeriMatrix AI is an evidence-driven academic credential verification platform designed to evaluate educational qualifications deterministically. Rather than relying on non-deterministic AI models as arbiters of truth or insecure static PDF claims, VeriMatrix couples deterministic cryptographic verification (Ed25519 signatures, Merkle inclusion proofs, SHA-256 canonical hashing) with computer vision forensics (Error Level Analysis) and explainable AI.

```
+-------------------------------------------------------------------------+
|                           VeriMatrix Frontend                           |
|       (React 19 + Tailwind CSS + Canvas ELA Engine + Web Crypto)        |
+------------------------------------+------------------------------------+
                                     |
                                REST API
                                     |
+------------------------------------v------------------------------------+
|                         Express Trust API Engine                        |
|                                                                         |
|  +-------------------------------------------------------------------+  |
|  |                 Deterministic Verification Pipeline               |  |
|  |  1. Canonical Payload Serializer                                   |  |
|  |  2. SHA-256 Hash Computation                                      |  |
|  |  3. Ed25519 Digital Signature Authenticator                        |  |
|  |  4. Merkle Inclusion Proof Path Validator                         |  |
|  |  5. Multi-Scale Error Level Analysis (ELA)                        |  |
|  |  6. Registrar Real-Time Revocation Registry Lookup                 |  |
|  |  7. VeriScore Mathematical Point Sum Engine                       |  |
|  +-------------------------------------------------------------------+  |
|                                                                         |
|  +---------------------------+       +-------------------------------+  |
|  |  VeriCopilot AI Service   |       | Transfer Credit Reconciliation|  |
|  |  (Structured Evidence)    |       | (Deterministic Syllabus Match)|  |
|  +---------------------------+       +-------------------------------+  |
+------------------------------------+------------------------------------+
                                     |
+------------------------------------v------------------------------------+
|                           Data & Storage Layer                          |
|         (Prisma ORM • 16 Entity Relational Schema • SQLite / PG)        |
+-------------------------------------------------------------------------+
```

## 2. Core Components

### 2.1 Deterministic Verification Engine
The verification engine is strictly deterministic. Given identical inputs (credential payload, cryptographic proofs, issuer public keys, and document binaries), the engine will always produce identical boolean determinations and mathematical trust scores.

### 2.2 VeriScore Trust Engine
The VeriScore algorithm computes an exact composite score out of 100 points based on 6 weighted signals:
- **Cryptographic Integrity (40%)**: SHA-256 hash match against institutional Merkle leaf.
- **Issuer Verification (25%)**: Validated against registered institutional public key and accreditation board.
- **Document Forensics (15%)**: Uniform Error Level Analysis compression profile with no localized quantization anomalies.
- **OCR & Typography (10%)**: Font glyph kerning, baseline alignment, and text extraction matching template.
- **Seal & Logo Consistency (5%)**: Official vector seal template comparison.
- **Revocation Registry (5%)**: Registrar database verification of active, non-nullified status.

### 2.3 Error Level Analysis (ELA) Engine
ELA operates on the principle that digital images saved in lossy compression formats (such as JPEG) exhibit uniform error rates across the document canvas. When an image is modified (e.g. altering grade numbers in an image editor), the modified region undergoes a secondary compression cycle, leaving distinct quantization differences in the error profile.

### 2.4 VeriCopilot Explainability Service
VeriCopilot ingests structured evidence objects produced by the deterministic engine. The LLM is restricted to synthesizing and translating deterministic findings into plain English explanations for recruiters and admissions officers. If the LLM service is offline or unconfigured, the system automatically provides a `SYSTEM-GENERATED EXPLANATION` with zero downtime.

### 2.5 Transfer Credit & Curriculum Bridge
Automated cross-institution prerequisite reconciliation mapping syllabus topics, credit conversions (e.g. ECTS to US Semester credits), and duplicate fulfillment checks.
