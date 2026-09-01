# VeriMatrix AI — REST API Documentation

## Base URL
`http://localhost:4000/api`

## Response Envelope
All API endpoints return standardized JSON payloads:

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE_STRING",
    "message": "Human-readable explanation of error condition."
  }
}
```

---

## Endpoints

### 1. System Health Check
- **`GET /api/health`**
- **Status**: `IMPLEMENTED`
- **Response**: Returns service operational status, version, and verification engine availability.

---

### 2. Credential Registry
- **`GET /api/credentials`**
  - **Status**: `IMPLEMENTED`
  - **Response**: Returns all registered credential records.
- **`GET /api/credentials/:id`**
  - **Status**: `IMPLEMENTED`
  - **Response**: Returns single credential record by identifier, or `404 CREDENTIAL_NOT_FOUND`.

---

### 3. Direct Credential Verification
- **`POST /api/credentials/verify`**
- **Status**: `IMPLEMENTED`
- **Request Body**:
  ```json
  {
    "credentialId": "VM-DEMO-001",
    "uploadedHash": "0x...",
    "ocrData": { ... }
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "credentialId": "VM-DEMO-001",
      "status": "VERIFIED",
      "statusLabel": "🟢 VERIFIED",
      "veriScore": 97.4,
      "breakdown": [
        { "signal": "Cryptographic Integrity", "score": 40, "weight": 40, "status": "PASSED" },
        { "signal": "Issuer Verification", "score": 25, "weight": 25, "status": "PASSED" },
        { "signal": "Document Forensics (ELA)", "score": 13.4, "weight": 15, "status": "PASSED" },
        { "signal": "OCR & Typography Consistency", "score": 9.0, "weight": 10, "status": "PASSED" },
        { "signal": "Seal / Logo Consistency", "score": 5.0, "weight": 5, "status": "PASSED" },
        { "signal": "Revocation Registry Status", "score": 5.0, "weight": 5, "status": "PASSED" }
      ],
      "evidence": {
        "documentHash": "0x...",
        "canonicalHash": "0x...",
        "merkleRoot": "0x...",
        "cryptoMatch": "PASSED",
        "signatureValid": true,
        "merkleInclusion": true,
        "revocationStatus": "ACTIVE",
        "forensicRisk": "LOW",
        "issuerPublicKey": "ed25519:..."
      },
      "processingTimeMs": 0.248
    }
  }
  ```

---

### 4. Multipart File Upload & Verification Pipeline
- **`POST /api/credentials/upload`**
- **Status**: `IMPLEMENTED`
- **Form Data**: `file` (Multipart: PDF, PNG, JPG, JPEG, SVG), optional `credentialId`.
- **Pipeline**:
  1. Validates MIME type and file size (< 25MB).
  2. Computes document SHA-256 fingerprint from buffer.
  3. Executes OCR text extraction on content.
  4. Resolves credential ID strictly from content (zero filename influence).
  5. Executes cryptographic signature and Merkle inclusion verification.
  6. Computes Six-Signal VeriScore and returns structured evidence.

---

### 5. Institutional Revocation
- **`POST /api/credentials/revoke`**
- **Status**: `IMPLEMENTED`
- **Request Body**:
  ```json
  {
    "credentialId": "VM-DEMO-003",
    "reason": "Post-graduation disciplinary inquiry confirmed thesis plagiarism.",
    "revokedBy": "Office of the Aura State Registrar"
  }
  ```
- **Response**: Returns updated credential record with `status: "REVOKED"` and records revocation nullifier in repository.

---

### 6. Accredited Institutions Directory
- **`GET /api/institutions`**
- **Status**: `IMPLEMENTED`
- **Security Audit**: Institutional private keys are strictly stripped; only SPKI public keys and metadata are returned.

---

### 7. Transfer Credit Curriculum Bridge
- **`GET /api/transfer/evaluations`**
  - **Status**: `IMPLEMENTED`
  - **Response**: Returns transfer evaluation history.
- **`POST /api/transfer/evaluate`**
  - **Status**: `IMPLEMENTED`
  - **Request Body**:
    ```json
    {
      "studentName": "Elena Rostova",
      "sourceInstitution": "Meridian Technical University",
      "targetInstitution": "Northstar Institute of Technology",
      "sourceCourse": "CS-106B: Programming Abstractions",
      "sourceCredits": 4,
      "targetCourse": "CS-401: Distributed & System Structures"
    }
    ```
  - **Response**: Returns deterministic 5-metric score breakdown and outcome (`ACCEPTED`, `ACCEPTED_CONVERTED`, `DUPLICATE_CREDIT`, `REJECTED_PREREQUISITE_MISMATCH`, `MANUAL_REVIEW`).

---

### 8. Multi-Institution Credential Passport
- **`GET /api/passport/:id`**
- **Status**: `IMPLEMENTED` (DID-Based Identity Prototype)
- **Response**: Aggregates verified qualifications across multiple campuses into a unified sovereign identity.

---

### 9. VeriCopilot Evidence Explanation
- **`POST /api/copilot/explain`**
- **Status**: `IMPLEMENTED`
- **Response**: Evaluates structured evidence JSON and returns natural language explanations with explicit source attribution (`AI-GENERATED EXPLANATION` when LLM is active; `SYSTEM-GENERATED EXPLANATION` in deterministic fallback mode).

---

### 10. Performance Benchmark
- **`GET /api/benchmark`**
- **Status**: `IMPLEMENTED`
- **Response**: Runs 100 verification iterations measuring Isolated Latency (Avg, Median, Min, Max, P95) and Engine Throughput.

---

### 11. Immutable Audit Logs
- **`GET /api/audit-logs`**
  - **Status**: `IMPLEMENTED`
  - **Response**: Returns system audit trail.
- **`POST /api/demo/reset`**
  - **Status**: `IMPLEMENTED`
  - **Response**: Restores demonstration repository to deterministic initial seed state.
