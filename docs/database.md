# VeriMatrix AI — Database Architecture & Schema

## 1. Overview
The VeriMatrix database layer is designed for production PostgreSQL deployment using Prisma ORM, accompanied by an in-memory repository layer for zero-configuration hackathon demonstration.

## 2. 16 Prisma Relational Models
The schema defined in `prisma/schema.prisma` contains 16 core entities:

1. **`User`**: System accounts, roles (`STUDENT`, `ISSUER_ADMIN`, `RECRUITER_VERIFIER`, `AUDITOR`), and W3C DIDs.
2. **`Institution`**: Accredited issuing institutions, public key commitments, reputation scores, and accreditation details.
3. **`Credential`**: Core academic credential records including degree titles, majors, honors, GPAs, and conferral dates.
4. **`CredentialDocument`**: Associated binary artifacts, MIME types, and document SHA-256 integrity hashes.
5. **`CredentialClaim`**: Granular claims (e.g. GPA claim, Honors claim) supporting selective disclosure.
6. **`VerificationRequest`**: Audited verification transactions with requester information, timestamps, and overall determination.
7. **`ForensicResult`**: Error Level Analysis metrics, anomaly scores, and bounding box coordinates.
8. **`MerkleRoot`**: Institutional cohort batch roots committed by registrars.
9. **`MerkleProof`**: Branch paths enabling $O(\log N)$ inclusion verification.
10. **`DigitalSignature`**: Ed25519 signature commitments and verification status.
11. **`Revocation`**: Formal nullification events with timestamps, reasons, and authorized actor references.
12. **`TransferCredit`**: Cross-institution credit evaluations, syllabus overlap scores, and equivalency status.
13. **`Passport`**: Unified student credential aggregations connecting multiple campuses.
14. **`AuditLog`**: Append-only system event logs for security auditing.
15. **`AIAnalysis`**: Recorded VeriCopilot explanation logs with structured inputs.
16. **`CourseRecord`**: Itemized transcript course details, grades, and credit hours.
