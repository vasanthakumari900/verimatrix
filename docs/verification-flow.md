# VeriMatrix AI — Verification Flow

## 1. Multi-Signal Verification Pipeline

The verification of an academic credential follows a sequential, deterministic multi-signal pipeline:

```
[Candidate / Recruiter Submits Credential Document / ID]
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
        │  Sum of 6 signal point scores     │
        └─────────────────┬─────────────────┘
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Final Determination & Audit Log  │
        │  VERIFIED / SUSPICIOUS / REVOKED  │
        └───────────────────────────────────┘
```

## 2. Deterministic Override Rules

While the point sum determines the numerical VeriScore, critical trust failures override the overall status deterministically:

1. **Revocation Override**: If a credential has a confirmed revocation record in the registrar registry, the status is immediately set to `REVOKED` and the active composite trust score is set to `0.0`.
2. **Cryptographic Forgery / Alteration Override**: If the computed SHA-256 hash or digital signature fails verification, or if ELA identifies high-risk quantization manipulation in key fields, the status is set to `SUSPICIOUS`.
3. **Accreditation Failure Override**: If the issuing institution is not registered with recognized accreditation authorities, the status is set to `INVALID / UNACCREDITED`.
4. **All Passed**: If all 6 signals validate successfully, the status is set to `VERIFIED` with a VeriScore >= 95.0/100.
