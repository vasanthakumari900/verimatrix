# 🔌 VeriMatrix AI — REST API Documentation

### Base URL: `/api/v1`

---

### 1. Verify Credential
`POST /api/credentials/verify`

**Request Body:**
```json
{
  "credentialId": "VM-2026-001",
  "canonicalHash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069"
}
```

**Response (200 OK):**
```json
{
  "status": "VERIFIED",
  "veriScore": 98.4,
  "evidence": {
    "cryptoMatch": "PASSED",
    "signatureValid": true,
    "merkleInclusion": true,
    "revocationStatus": "ACTIVE",
    "forensicRisk": "LOW"
  },
  "verifiedAt": "2026-08-31T07:40:00.000Z"
}
```

---

### 2. Transfer Credit Evaluation
`POST /api/transfer/evaluate`

**Request Body:**
```json
{
  "sourceInstitution": "Stanford University",
  "targetInstitution": "UC Berkeley",
  "sourceCourse": "CS106B: Programming Abstractions",
  "sourceCredits": 4
}
```

**Response (200 OK):**
```json
{
  "status": "ACCEPTED",
  "syllabusMatch": 96.0,
  "reconciledCredits": 4.0,
  "reason": "Curriculum mapping verified with identical algorithmic topics and rigor."
}
```
