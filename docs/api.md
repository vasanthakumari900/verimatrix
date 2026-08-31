# VeriMatrix AI — REST API Documentation

## Base URL
`http://localhost:4000/api`

## Response Formats
- **Success**: `{ "success": true, "data": { ... } }`
- **Error**: `{ "success": false, "error": { "code": "ERROR_CODE", "message": "Description" } }`

---

## Endpoints

### 1. Health Check
- **`GET /api/health`**
- Returns the runtime status, version, and verification engine status.

### 2. Credentials
- **`GET /api/credentials`**: Returns all registered credentials.
- **`GET /api/credentials/:id`**: Returns a single credential by identifier.

### 3. Credential Verification
- **`POST /api/credentials/verify`**
- **Request Body**:
  ```json
  {
    "credentialId": "VM-DEMO-001",
    "uploadedHash": "0x...",
    "isAlteredSimulation": false
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "credentialId": "VM-DEMO-001",
      "status": "VERIFIED",
      "veriScore": 97.4,
      "breakdown": [...],
      "evidence": { ... }
    }
  }
  ```

### 4. File Upload & Verification Pipeline
- **`POST /api/credentials/upload`**
- **Form Data**: `file` (Multipart PDF, PNG, JPG), optional `credentialId`.
- **Response**: Computes SHA-256 buffer hash, runs verification pipeline, and returns metadata and determination.

### 5. Credential Revocation
- **`POST /api/credentials/revoke`**
- **Request Body**:
  ```json
  {
    "credentialId": "VM-DEMO-003",
    "reason": "Post-graduation disciplinary inquiry confirmed thesis plagiarism.",
    "revokedBy": "Office of the Aura State Registrar"
  }
  ```

### 6. Institutions Registry
- **`GET /api/institutions`**
- Returns all accredited academic institutions with public keys and reputation metrics.

### 7. Transfer Credit Evaluation
- **`GET /api/transfer/evaluations`**: Returns transfer credit history.
- **`POST /api/transfer/evaluate`**: Deterministically evaluates course equivalencies and credit conversions.

### 8. Multi-Institution Passport
- **`GET /api/passport/:did`**
- Returns unified multi-campus credential passport for a student DID.

### 9. AI Explanation Service
- **`POST /api/copilot/explain`**
- Evaluates structured evidence objects and returns natural language explanations with honest attribution.

### 10. Performance Benchmarking
- **`GET /api/benchmark`**
- Runs 100 verification iterations measuring Avg, Median, Min, Max, and P95 latency.

### 11. Audit Logs
- **`GET /api/audit-logs`**: Returns immutable audit trail.
- **`POST /api/demo/reset`**: Resets demonstration database to initial seed state.
