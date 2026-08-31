# VeriMatrix AI — Security Architecture & Threat Model

## 1. Threat Model & Mitigation Strategies

| Threat Vector | Potential Impact | VeriMatrix Mitigation |
| :--- | :--- | :--- |
| **PDF Visual Tampering** | Changing grades or degree titles in image editors | **Error Level Analysis (ELA)** detects pixel compression quantization anomalies in bounding boxes. |
| **Cryptographic Forgery** | Fabricating certificates without registrar private key | **Ed25519 digital signatures** verified against accredited public keys in the demonstration institution registry. |
| **Batch Root Tampering** | Modifying student records in registrar cohorts | **Merkle Tree inclusion proofs** validate unbroken mathematical paths to committed cohort roots. |
| **Revoked Credential Presentation** | Presenting genuine diplomas that were later nullified | **Runtime credential repository revocation check** overrides composite score to 0.0 with status `REVOKED`. |
| **Unaccredited Diploma Mills** | Issuing fake credentials from unrecognized entities | **Demonstration institution registry** validates issuing entity against recognized test vector records. |
| **Student Privacy Leakage** | Exposing full course history or private birthdates to third parties | **DID-based identity prototype & Selective Disclosure (ZK Prototype)** allows proving qualification thresholds without transcript disclosure. |
| **Prompt Injection Attacks** | Tricking AI into asserting fraudulent diplomas are authentic | **Evidence Explanation Assistant Architecture**: Deterministic engine determines truth; AI strictly explains structured evidence. |

## 2. API Security Safeguards
- **MIME Type Validation**: Server enforces strict allowlist (`application/pdf`, `image/png`, `image/jpeg`, `image/svg+xml`).
- **Payload Limits**: Max file upload size capped at 25MB to prevent memory exhaustion.
- **Sanitized Errors**: No internal stack traces or database connection strings leaked in API error responses.
- **Append-Only Audit Logs**: Every verification, issuance, and revocation transaction is recorded with timestamps and entity references.
