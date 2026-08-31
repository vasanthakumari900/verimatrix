# VeriMatrix AI — Security Architecture & Threat Model

## 1. Threat Model & Mitigation Strategies

| Threat Vector | Potential Impact | VeriMatrix Mitigation |
| :--- | :--- | :--- |
| **PDF Visual Tampering** | Changing grades or degree titles in image editors | **Error Level Analysis (ELA)** detects pixel compression quantization anomalies in bounding boxes. |
| **Cryptographic Forgery** | Fabricating certificates without registrar private key | **Ed25519 digital signatures** verified against accredited public keys in the demonstration registry. |
| **Batch Root Tampering** | Modifying student records in registrar cohorts | **Merkle Tree inclusion proofs** validate unbroken mathematical paths to committed cohort roots. |
| **Revoked Credential Presentation** | Presenting genuine diplomas that were later nullified | **Real-time registrar revocation registry check** overrides composite score to 0.0 with status `REVOKED`. |
| **Unaccredited Diploma Mills** | Issuing fake credentials from unrecognized entities | **Accreditation Authority validation** verifies issuing entity against recognized registrar directory. |
| **Student Privacy Leakage** | Exposing full course history or private birthdates to third parties | **Selective Disclosure (ZK Prototype)** allows proving qualification thresholds (e.g. GPA $\ge 3.5$) without transcript disclosure. |
| **Prompt Injection Attacks** | Tricking AI into asserting fraudulent diplomas are authentic | **Strict Non-Autonomous AI Architecture**: AI is never the decision-maker; deterministic code determines truth. |

## 2. API Security Safeguards
- **MIME Type Validation**: Server enforces strict allowlist (`application/pdf`, `image/png`, `image/jpeg`).
- **Payload Limits**: Max file upload size capped at 25MB to prevent memory exhaustion.
- **Sanitized Errors**: No internal stack traces or database connection strings leaked in API error responses.
- **Append-Only Audit Logs**: Every verification, issuance, and revocation transaction is recorded with timestamps and entity references.
