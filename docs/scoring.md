# VeriMatrix AI — Six-Signal Trust Scoring Engine & Overrides

## 1. Overview
The VeriScore algorithm computes an objective, mathematically rigorous trust score on a `0.0 – 100.0` scale. Unlike opaque machine learning models that generate probabilistic confidences, VeriScore is **strictly deterministic**: the final score is exactly the sum of its 6 component signals, governed by explicit critical override rules.

---

## 2. Standardized Signal Return Schema

Every signal evaluated by the verification engine returns a standardized schema:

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

- **`status`**: Strictly one of `'PASS'`, `'FAIL'`, or `'UNAVAILABLE'`. Missing evidence is **never** converted into a passing result.
- **`score`**: Actual points awarded ($0.0 \le \text{score} \le \text{maxScore}$).
- **`evidence`**: Technical cryptographic and empirical verification findings.
- **`detail`**: Human-readable explanation.

---

## 3. Six Signals & Weight Distribution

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
- Evaluates SHA-256 hash match of document payload and canonical claims against registered Merkle tree leaf.
- Traverses Merkle proof path to verify cryptographic commitment against the issuing institution root.
- **Tri-State Merkle Security Model**:
  - **`MERKLE_PROOF_VALID` (`PASS` — 40.0 pts)**: Exact leaf hash match and valid sibling path to root commitment.
  - **`MERKLE_PROOF_INVALID` (`FAIL` — 0.0 pts)**: Merkle path fails to reconstruct root commitment. Triggers `SUSPICIOUS`.
  - **`MERKLE_PROOF_UNAVAILABLE` (`UNAVAILABLE` — 0.0 pts)**: Missing Merkle proof or root. Zero points awarded. Credential status is capped at `SUSPICIOUS` and cannot be `VERIFIED`.

### Signal 2: Issuer Verification (25%)
- Authenticates Ed25519 digital signature of canonical academic claims using the issuer's registered public key.
- Verifies institutional accreditation against official registrar directories.
- **`PASS` (25.0 pts)**: Valid signature by accredited institution.
- **`FAIL` (0.0 pts)**: Invalid signature, unaccredited institution, or revoked issuer key.

### Signal 3: Document Forensics (15%)
- Error Level Analysis (ELA) evaluates pixel compression consistency.
- **`PASS` (13.4 pts)**: Uniform compression quantization across document canvas.
- **`FAIL` (3.2 pts)**: Compression quantization anomalies detected in critical coordinate zones (e.g. GPA box).

### Signal 4: OCR & Typography Consistency (10%)
- Compares extracted OCR text (Candidate Name, Degree, GPA, Dates) against registered issuer records.
- Inspects font glyph kerning and baseline alignment against institutional registrar templates.
- **`PASS` (9.0 pts)**: All extracted fields match canonical claims.
- **`FAIL` (2.0 pts)**: Discrepancy between document text and registry claims.

### Signal 5: Seal / Logo Consistency (5%)
- Analyzes institutional vector seal placement, resolution, and boundary compression.
- **`PASS` (5.0 pts)**: Authentic vector seal matching issuer template.
- **`FAIL` (2.0 pts)**: Overlay artifacts or secondary compression boundary detected.

### Signal 6: Revocation Registry Status (5%)
- Queries institutional registrar revocation registry in real-time.
- **`PASS` (5.0 pts)**: Credential active with zero recorded revocation nullifiers.
- **`FAIL` (0.0 pts)**: Active revocation record found.

---

## 4. Deterministic Critical Override Rules

Critical trust failures dominate the numerical score:

```
Condition                                      Outcome
-----------------------------------------------------------------------------
Confirmed Revocation Record             ───>   STATUS = REVOKED, Score = 0.0
Invalid Digital Signature               ───>   STATUS = SUSPICIOUS
Invalid Merkle Proof                    ───>   STATUS = SUSPICIOUS
Missing Merkle Proof (UNAVAILABLE)      ───>   STATUS = SUSPICIOUS (Cannot be VERIFIED)
Document Fingerprint Mismatch           ───>   STATUS = SUSPICIOUS
Claim Commitment Hash Mismatch          ───>   STATUS = SUSPICIOUS
High Forensic Tamper Risk               ───>   STATUS = SUSPICIOUS
Unaccredited Issuing Entity             ───>   STATUS = INVALID / UNACCREDITED
All Critical Pass + Score >= 80.0       ───>   STATUS = VERIFIED
```

### Rule 1: Revocation Strictly Zeroes Trust Score
If a university registrar revokes a qualification (e.g. following post-graduation disciplinary action), the composite trust score is strictly clamped to `0.0 / 100` and status is set to `REVOKED`. The physical document may remain unchanged, but its legal validity is nullified.

### Rule 2: Cryptographic Forgery Overrides Forensic Ambiguity
If cryptographic signature validation or Merkle proof traversal fails, the credential is immediately classified as `SUSPICIOUS`, regardless of visual appearance.

### Rule 3: Missing Proof Never Means Valid
If a credential lacks a Merkle proof in the registry, it is classified as `MERKLE_PROOF_UNAVAILABLE`. It receives 0.0 points for cryptographic integrity and cannot be verified without complete commitment records.

---

## 5. Implementation Status

| Feature | Status | Details |
| :--- | :--- | :--- |
| **Six-Signal Weighted Sum** | **IMPLEMENTED** | Exact mathematical arithmetic verified by automated test suites. |
| **Tri-State Merkle Model** | **IMPLEMENTED** | `MERKLE_PROOF_VALID`, `MERKLE_PROOF_INVALID`, `MERKLE_PROOF_UNAVAILABLE`. |
| **Revocation Zeroing (0.0)** | **IMPLEMENTED** | Verified in automated tests and live registrar switchboard. |
| **Critical Override Logic** | **IMPLEMENTED** | Deterministic state machine governing `VERIFIED`, `SUSPICIOUS`, `REVOKED`, `INVALID`. |
| **Configurable Thresholds** | **PROTOTYPE** | Institutional admins can adjust minimum passing score thresholds. |
| **Automated Bayesian Calibration** | **PRODUCTION ROADMAP** | Dynamic signal weighting based on historical cohort tampering prevalence. |
