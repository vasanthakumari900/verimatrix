# VeriMatrix AI — Quality Gate & Automated Testing Suite

## 1. Overview
VeriMatrix AI maintains a comprehensive, zero-dependency automated test suite covering cryptographic primitives, mathematical trust scoring, verification pipelines, curriculum transfer mapping, REST API endpoints, and hostile adversarial attack vectors.

---

## 2. Running Test Suites

### Complete Quality Gate
```bash
npm test
```
Executes all 8 test modules sequentially, ensuring a 100% success rate across every gate.

### Cryptographic Engine Benchmark
```bash
npm run benchmark
```
Executes a 100-iteration performance benchmark measuring isolated cryptographic verification latency and throughput.

---

## 3. Test Suites Breakdown

### 3.1 Cryptography Suite (`tests/crypto.test.js`)
- **SHA-256 Hash Determinism**: Verifies identical hex output for identical inputs and avalanche effect for 1-bit changes.
- **Canonical Serialization**: Validates deterministic JSON payload serialization independent of object key insertion ordering.
- **Ed25519 Key Generation, Signing, and Verification**: Validates SPKI PEM keys, signature generation, genuine verification, and rejection of altered payloads.
- **Merkle Tree Construction & Inclusion Proofs**: Builds binary trees, verifies valid proofs against root commitments, and rejects fake leaves.

### 3.2 VeriScore Mathematical Suite (`tests/scoring.test.js`)
- **Weight Sum**: Confirms signal weights sum to exactly 100%.
- **Exact Point Sum (Authentic)**: Confirms `40.0 + 25.0 + 13.4 + 9.0 + 5.0 + 5.0 = 97.4 / 100`.
- **Exact Point Sum (Tampered)**: Confirms `0.0 + 0.0 + 3.2 + 2.0 + 2.0 + 5.0 = 12.2 / 100`.
- **Revocation Enforcement**: Confirms revoked credential strictly zeroes to `0.0`.

### 3.3 Credential Verification Suite (`tests/verification.test.js`)
- Validates authentic credential (`VM-DEMO-001`).
- Validates altered GPA detection (`VM-DEMO-002`).
- Validates revoked credential nullification (`VM-DEMO-003`).
- Validates multi-institution cross-campus passport (`VM-DEMO-004`).
- Validates standardized `CREDENTIAL_NOT_FOUND` error handling.

### 3.4 Transfer Credit Suite (`tests/transfer.test.js`)
- Validates 5-signal deterministic curriculum matching algorithm without randomness.
- Verifies automated credit conversion (ECTS to US Semester credits).
- Validates prerequisite mismatch rejection.

### 3.5 Credibility Patch Suite (`tests/credibilityPatch.test.js`)
- **Test A**: Verification outcome does not change based on file renaming.
- **Test B**: 1-byte payload change causes SHA-256 mismatch & Merkle proof rejection.
- **Test C**: 20/20 identical transfer evaluation runs without randomness.
- **Test D**: 20/20 deterministic verification iterations.
- **Test E**: Revocation immediately yields `REVOKED` and `0.0 / 100`.
- **Test F**: Clean state restoration via `/api/demo/reset`.

### 3.6 Adversarial Attack Vectors (`tests/adversarial.test.js`)
Specifically executes the 7 required hackathon hostile attack tests:
- **ATTACK 1 — Rename**: `forged.pdf` renamed to `certificate.pdf` produces strictly identical results.
- **ATTACK 2 — One-Byte Mutation**: Altering a single byte causes SHA-256 digest delta and Merkle proof rejection.
- **ATTACK 3 — GPA Modification**: 3.82 -> 3.92 detected via claim mismatch, signature failure, and forensic anomaly.
- **ATTACK 4 — Fake Merkle Proof**: Tampered sibling hashes or invalid proof paths are strictly rejected.
- **ATTACK 5 — Fake Signature**: Signatures from unauthorized private keys fail verification against registered issuer public key.
- **ATTACK 6 — Revocation Cycle**: Credential verified Authentic -> Revoked by Registrar -> Verified again yields `REVOKED` and `0.0`.
- **ATTACK 7 — Unknown Credential**: Unregistered credential IDs return `CREDENTIAL_NOT_FOUND` and unresolvable documents return `CREDENTIAL_ID_UNRESOLVED` (never silently verified).
- **Tests 8–10**: Candidate name alteration, credential ID alteration, and wrong institution key rejection.
- **Tests 11–13**: Determinism over 20 iterations and validation of all 5 transfer outcomes (`ACCEPTED`, `ACCEPTED_CONVERTED`, `DUPLICATE_CREDIT`, `REJECTED_PREREQUISITE_MISMATCH`, `MANUAL_REVIEW`).

### 3.7 REST API Suite (`tests/api.test.js`)
Tests all 13 REST API endpoints against an active Express instance:
- `GET /api/health`
- `GET /api/credentials` & `GET /api/credentials/:id` (valid and 404)
- `POST /api/credentials/verify` (authentic and tampered)
- `GET /api/institutions` (auditing that zero private keys are leaked)
- `POST /api/transfer/evaluate` & `GET /api/transfer/evaluations`
- `GET /api/passport/:id`
- `POST /api/copilot/explain`
- `GET /api/benchmark`
- `GET /api/audit-logs`
- `POST /api/credentials/revoke` & `POST /api/demo/reset`

---

## 4. Performance Benchmark Methodology

The benchmark measures isolated execution latency of the cryptographic verification engine across 100 sequential iterations:

```text
======================================================
⚡ VERIMATRIX AI PERFORMANCE BENCHMARK REPORT
======================================================
  Iterations Evaluated:     100
  Average Verification:    0.25 ms
  Median Verification:     0.22 ms
  Min Latency:             0.19 ms
  Max Latency:             1.63 ms
  95th Percentile (p95):   0.42 ms
  Engine Throughput:       4000+ operations / sec
======================================================
```

> **Note on Performance Claims**: The benchmark measures isolated in-memory verification engine latency using high-resolution monotonic clocks (`performance.now()` / `process.hrtime.bigint()`). It does not falsely claim end-to-end network latency or full-document OCR processing times.
