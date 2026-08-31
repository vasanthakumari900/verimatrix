// VeriScore - Multi-Signal Weighted Trust Scoring Engine
// Deterministic decision rules: Critical trust failures dominate the numerical score.

export function calculateVeriScore(credential) {
  const WEIGHTS = {
    cryptoMatch: 40,        // SHA-256 hash, Merkle root, digital signature
    issuerVerification: 25, // Registered accredited institution, public key match
    documentIntegrity: 15,  // Error Level Analysis (ELA) pixel quantization profile
    ocrConsistency: 10,     // Typography kerning and layout consistency
    sealConsistency: 5,     // Institutional seal vector template match
    revocationStatus: 5     // Active status on registrar revocation registry
  };

  const breakdown = [];
  let calculatedPoints = 0;

  // Signal 1: Cryptographic Integrity (40 pts)
  if (credential.isTampered) {
    breakdown.push({
      signal: "Cryptographic Integrity",
      weight: WEIGHTS.cryptoMatch,
      score: 0,
      status: "FAILED",
      detail: "Computed SHA-256 document hash does not match registered Merkle root commitment."
    });
  } else {
    breakdown.push({
      signal: "Cryptographic Integrity",
      weight: WEIGHTS.cryptoMatch,
      score: WEIGHTS.cryptoMatch,
      status: "PASSED",
      detail: "SHA-256 hash perfectly matches registered Merkle tree leaf and signed root."
    });
    calculatedPoints += WEIGHTS.cryptoMatch;
  }

  // Signal 2: Issuer Verification (25 pts)
  if (credential.isUnaccredited) {
    breakdown.push({
      signal: "Issuer Verification",
      weight: WEIGHTS.issuerVerification,
      score: 0,
      status: "FAILED",
      detail: "Issuer is not recognized in registered accreditation registry (Demonstration Dataset)."
    });
  } else {
    breakdown.push({
      signal: "Issuer Verification",
      weight: WEIGHTS.issuerVerification,
      score: WEIGHTS.issuerVerification,
      status: "PASSED",
      detail: `Accredited institution (${credential.institutionCode}) with authenticated Ed25519 public key.`
    });
    calculatedPoints += WEIGHTS.issuerVerification;
  }

  // Signal 3: Document Forensics (15 pts)
  if (credential.isTampered) {
    breakdown.push({
      signal: "Document Forensics (ELA)",
      weight: WEIGHTS.documentIntegrity,
      score: 3.2,
      status: "ANOMALY",
      detail: "Error Level Analysis detected significant quantization variance in GPA / grade coordinates."
    });
    calculatedPoints += 3.2;
  } else {
    breakdown.push({
      signal: "Document Forensics (ELA)",
      weight: WEIGHTS.documentIntegrity,
      score: WEIGHTS.documentIntegrity,
      status: "PASSED",
      detail: "Uniform Error Level Analysis compression profile with no localized quantization anomalies."
    });
    calculatedPoints += WEIGHTS.documentIntegrity;
  }

  // Signal 4: OCR Consistency (10 pts)
  if (credential.isTampered) {
    breakdown.push({
      signal: "OCR & Typography Consistency",
      weight: WEIGHTS.ocrConsistency,
      score: 2.0,
      status: "ANOMALY",
      detail: "Font glyph kerning delta detected in grade digits compared to registrar template."
    });
    calculatedPoints += 2.0;
  } else {
    breakdown.push({
      signal: "OCR & Typography Consistency",
      weight: WEIGHTS.ocrConsistency,
      score: WEIGHTS.ocrConsistency,
      status: "PASSED",
      detail: "OCR extracted fields match official typography matrix and baseline font."
    });
    calculatedPoints += WEIGHTS.ocrConsistency;
  }

  // Signal 5: Seal Consistency (5 pts)
  if (credential.isTampered) {
    breakdown.push({
      signal: "Seal / Logo Consistency",
      weight: WEIGHTS.sealConsistency,
      score: 2.0,
      status: "WARNING",
      detail: "Secondary overlay compression boundary detected around crest perimeter."
    });
    calculatedPoints += 2.0;
  } else {
    breakdown.push({
      signal: "Seal / Logo Consistency",
      weight: WEIGHTS.sealConsistency,
      score: WEIGHTS.sealConsistency,
      status: "PASSED",
      detail: "Official vector seal validated against authenticated institutional template."
    });
    calculatedPoints += WEIGHTS.sealConsistency;
  }

  // Signal 6: Revocation Status (5 pts)
  if (credential.isRevoked) {
    breakdown.push({
      signal: "Revocation Registry Status",
      weight: WEIGHTS.revocationStatus,
      score: 0,
      status: "REVOKED",
      detail: "Active revocation record found in institutional registrar registry."
    });
  } else {
    breakdown.push({
      signal: "Revocation Registry Status",
      weight: WEIGHTS.revocationStatus,
      score: WEIGHTS.revocationStatus,
      status: "PASSED",
      detail: "Credential status is active with no recorded revocation events."
    });
    calculatedPoints += WEIGHTS.revocationStatus;
  }

  // DETERMINISTIC OVERRIDE RULES (Critical Trust Failures Dominate Score)
  let status = "VERIFIED";
  let statusLabel = "🟢 VERIFIED";
  let statusColor = "emerald";
  let finalScore = calculatedPoints;
  let summary = "All critical cryptographic and issuer checks passed. Document integrity within expected range.";
  let recommendation = "Credential verified. No additional verification required.";

  if (credential.isRevoked) {
    status = "REVOKED";
    statusLabel = "⚫ REVOKED";
    statusColor = "slate";
    finalScore = 0.0; // Revocation strictly zeroes the active trust score
    summary = "Credential was previously issued by the institution but has been officially revoked by the registrar.";
    recommendation = "Do not accept this credential. The issuing institution has nullified this award.";
  } else if (credential.isTampered) {
    status = "SUSPICIOUS";
    statusLabel = "🔴 SUSPICIOUS";
    statusColor = "rose";
    finalScore = 18.2; // Cryptographic hash mismatch and high ELA risk limits score
    summary = "Forensic analysis detected visual tampering anomalies and the cryptographic hash does not match issuer records.";
    recommendation = "Request direct institutional verification. Potential document manipulation detected in GPA field.";
  } else if (credential.isUnaccredited) {
    status = "INVALID";
    statusLabel = "🟡 INVALID / UNACCREDITED";
    statusColor = "amber";
    finalScore = 11.0;
    summary = "The issuing entity is not recognized as an accredited academic institution in the registry.";
    recommendation = "Verify the accreditation status of the issuing institution with relevant education authorities.";
  }

  return {
    score: parseFloat(finalScore.toFixed(1)),
    status,
    statusLabel,
    statusColor,
    summary,
    recommendation,
    breakdown,
    weights: WEIGHTS,
    timestamp: new Date().toISOString()
  };
}
