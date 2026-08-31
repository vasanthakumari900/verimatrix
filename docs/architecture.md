# 🏛️ VeriMatrix AI — System Architecture & Trust Protocol

## 1. System Overview
VeriMatrix AI is an academic credential verification and document forensics platform engineered to solve qualification fraud across multiple academic institutions and transfer programs.

```mermaid
graph TD
    User([Candidate / Verifier / Employer]) --> UI[VeriMatrix Web Application]
    UI --> FL[Forensics Layer: Canvas ELA Engine]
    UI --> CL[Cryptographic Layer: Web Crypto API]
    UI --> RE[Registrar Layer: Trust Ledger & Revocation Registry]
    UI --> AI[Reasoning Layer: VeriCopilot AI]
    
    FL --> VS[VeriScore Engine: 0-100 Weighted Score]
    CL --> VS
    RE --> VS
    AI --> VS
    
    VS --> Audit[Tamper-Evident PDF Audit Report]
```

## 2. Multi-Signal Verification Pipeline
The platform evaluates credentials across 6 independent verification signals:

1. **Cryptographic Match (40%)**: Canonical SHA-256 leaf calculation and Merkle inclusion proof against issuer root commitment.
2. **Issuer Verification (25%)**: Authenticated Ed25519 digital signature and public key validation against accredited registrar registries.
3. **Document Integrity & ELA (15%)**: Error Level Analysis (ELA) pixel quantization variance detection on uploaded documents.
4. **OCR & Typography (10%)**: Glyph kerning, font matrix, and structural field consistency.
5. **Seal & Crest Match (5%)**: Vector template matching against official institutional seals.
6. **Revocation Registry (5%)**: Nullification query against registrar disciplinary records.

## 3. Privacy Architecture
- **No On-Chain PII**: Student names, raw course grades, and personal identifiers are never stored on public ledgers.
- **Selective Disclosure**: Zero-knowledge demonstration prototype allows students to prove condition claims (e.g. `GPA >= 3.5`) while masking exact grades and non-major courses.
