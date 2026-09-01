# VeriMatrix AI — Six-Signal Trust Scoring Engine & Overrides

## 1. Overview
The VeriScore algorithm computes an objective, mathematically rigorous trust score on a `0.0 – 100.0` scale. Unlike opaque machine learning models that generate probabilistic confidences, VeriScore is **strictly deterministic**: the final score is exactly the sum of its 6 component signals, governed by explicit critical override rules.

---

## 2. Six Signals & Weight Distribution

```
Signal                           Weight (%)  Authentic Vector   Tampered Vector
-------------------------------------------------------------------------------
1. Cryptographic Integrity          40%          40.0 pts            0.0 pts
2. Issuer Verification              25%          25.0 pts            0.0 pts
3. Document Forensics (ELA)         15%          13.4 pts            3.2 pts
4. OCR & Typography Consistency     10%           9.0 pts            2.0 pts
5. Seal / Logo Consistency           5%           5.0 pts            2.0 pts
6. Revocation Registry Status        5%           5.0 pts            5.0 pts (Unrevoked)
-------------------------------------------------------------------------------
TOTAL COMPOSITE SCORE              100%          97.4 / 100         12.2 / 100
```

### Signal 1: Cryptographic Integrity (40%)
- Evaluates SHA-256 hash match of document payload against registered Merkle tree leaf.
- Traverses Merkle proof path to verify cryptographic commitment against the issuing institution root.
- **Pass (40.0 pts)**: Exact leaf hash match and valid Merkle inclusion proof.
- **Fail (0.0 pts)**: Document digest mismatch or Merkle branch invalid.

### Signal 2: Issuer Verification (25%)
- Authenticates Ed25519 digital signature of canonical academic claims using the issuer's registered public key.
- Verifies institutional accreditation against official registrar directories.
- **Pass (25.0 pts)**: Valid signature by accredited institution.
- **Fail (0.0 pts)**: Invalid signature, unaccredited institution, or revoked issuer key.

### Signal 3: Document Forensics (15%)
- Error Level Analysis (ELA) evaluates pixel compression consistency.
- **Pass (13.4 pts)**: Uniform compression quantization across document canvas.
- **Anomaly (3.2 pts)**: Compression quantization anomalies detected in critical coordinate zones (e.g. GPA box).

### Signal 4: OCR & Typography Consistency (10%)
- Compares extracted OCR text (Candidate Name, Degree, GPA, Dates) against registered issuer records.
- Inspects font glyph kerning and baseline alignment against institutional registrar templates.
- **Pass (9.0 pts)**: All extracted fields match canonical claims.
- **Anomaly (2.0 pts)**: Discrepancy between document text and registry claims.

### Signal 5: Seal / Logo Consistency (5%)
- Analyzes institutional vector seal placement, resolution, and boundary compression.
- **Pass (5.0 pts)**: Authentic vector seal matching issuer template.
- **Warning (2.0 pts)**: Overlay artifacts or secondary compression boundary detected.

### Signal 6: Revocation Registry Status (5%)
- Queries institutional registrar revocation registry in real-time.
- **Pass (5.0 pts)**: Credential active with zero recorded revocation nullifiers.
- **Fail (0.0 pts)**: Active revocation record found.

---

## 3. Deterministic Critical Override Rules

Critical trust failures dominate the numerical score:

```
Condition                                      Outcome
-----------------------------------------------------------------------------
Confirmed Revocation Record             ───>   STATUS = REVOKED, Score = 0.0
Invalid Digital Signature               ───>   STATUS = SUSPICIOUS
Merkle Proof Verification Failure       ───>   STATUS = SUSPICIOUS
Document Hash Mismatch                  ───>   STATUS = SUSPICIOUS
High Forensic Tamper Risk               ───>   STATUS = SUSPICIOUS
Unaccredited Issuing Entity             ───>   STATUS = INVALID / UNACCREDITED
All Critical Pass + Score >= 80.0       ───>   STATUS = VERIFIED
```

### Rule 1: Revocation Strictly Zeroes Trust Score
If a university registrar revokes a qualification (e.g. following post-graduation disciplinary action), the composite trust score is strictly clamped to `0.0 / 100` and status is set to `REVOKED`. The physical document may remain unchanged, but its legal validity is nullified.

### Rule 2: Cryptographic Forgery Overrides Forensic Ambiguity
If cryptographic signature validation or Merkle proof traversal fails, the credential is immediately classified as `SUSPICIOUS`, regardless of visual appearance.

---

## 4. Implementation Status

| Feature | Status | Details |
| :--- | :--- | :--- |
| **Six-Signal Weighted Sum** | **IMPLEMENTED** | Exact mathematical arithmetic verified by automated test suites. |
| **Revocation Zeroing (0.0)** | **IMPLEMENTED** | Verified in automated tests and live registrar switchboard. |
| **Critical Override Logic** | **IMPLEMENTED** | Deterministic state machine governing `VERIFIED`, `SUSPICIOUS`, `REVOKED`, `INVALID`. |
| **Configurable Thresholds** | **PROTOTYPE** | Institutional admins can adjust minimum passing score thresholds. |
| **Automated Bayesian Weight Calibration** | **PRODUCTION ROADMAP** | Dynamic signal weighting based on historical cohort tampering prevalence. |
