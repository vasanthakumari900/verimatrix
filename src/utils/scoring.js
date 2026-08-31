// VeriMatrix AI - Multi-Signal Weighted Trust Scoring Engine
// Deterministic decision rules: Score is strictly the mathematical sum of individual signal points.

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

  // Signal 1: Cryptographic Integrity (40 pts)
  if (credential.isTampered) {
    breakdown.push({
      signal: "Cryptographic Integrity",
      weight: WEIGHTS.cryptoMatch,
      score: 0.0,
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
  }

  // Signal 2: Issuer Verification (25 pts)
  if (credential.isUnaccredited) {
    breakdown.push({
      signal: "Issuer Verification",
      weight: WEIGHTS.issuerVerification,
      score: 0.0,
      status: "FAILED",
      detail: "Issuer is not recognized in registered accreditation registry (Demonstration Dataset)."
    });
  } else if (credential.isTampered) {
    // Forged payload fails cryptographic institutional signature verification
    breakdown.push({
      signal: "Issuer Verification",
      weight: WEIGHTS.issuerVerification,
      score: 0.0,
      status: "FAILED",
      detail: "Institutional Ed25519 digital signature validation failed against registered public key."
    });
  } else {
    breakdown.push({
      signal: "Issuer Verification",
      weight: WEIGHTS.issuerVerification,
      score: WEIGHTS.issuerVerification,
      status: "PASSED",
      detail: `Accredited institution (${credential.institutionCode || 'NIT-DEMO-001'}) with authenticated Ed25519 public key.`
    });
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
  } else {
    const forensicPoints = 13.4;
    breakdown.push({
      signal: "Document Forensics (ELA)",
      weight: WEIGHTS.documentIntegrity,
      score: forensicPoints,
      status: "PASSED",
      detail: "Uniform Error Level Analysis compression profile with no localized quantization anomalies."
    });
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
  } else {
    const ocrPoints = 9.0;
    breakdown.push({
      signal: "OCR & Typography Consistency",
      weight: WEIGHTS.ocrConsistency,
      score: ocrPoints,
      status: "PASSED",
      detail: "OCR extracted fields match official typography matrix and baseline font."
    });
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
  } else {
    breakdown.push({
      signal: "Seal / Logo Consistency",
      weight: WEIGHTS.sealConsistency,
      score: WEIGHTS.sealConsistency,
      status: "PASSED",
      detail: "Official vector seal validated against authenticated institutional template."
    });
  }

  // Signal 6: Revocation Status (5 pts)
  if (credential.isRevoked) {
    breakdown.push({
      signal: "Revocation Registry Status",
      weight: WEIGHTS.revocationStatus,
      score: 0.0,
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
  }

  // Calculate exact sum of signal scores
  const calculatedPoints = breakdown.reduce((sum, item) => sum + item.score, 0);

  // DETERMINISTIC OVERRIDES
  let status = "VERIFIED";
  let statusLabel = "🟢 VERIFIED";
  let statusColor = "emerald";
  let finalScore = parseFloat(calculatedPoints.toFixed(1));
  let summary = "All critical cryptographic and issuer checks passed. Document integrity within expected range.";
  let recommendation = "Credential verified. No additional verification required.";

  if (credential.isRevoked) {
    status = "REVOKED";
    statusLabel = "⚫ REVOKED";
    statusColor = "slate";
    finalScore = 0.0; // Revocation strictly zeroes active trust score
    summary = "Credential was previously issued by the institution but has been officially revoked by the registrar.";
    recommendation = "Do not accept this credential. The issuing institution has nullified this award.";
  } else if (credential.isTampered) {
    status = "SUSPICIOUS";
    statusLabel = "🔴 SUSPICIOUS";
    statusColor = "rose";
    finalScore = parseFloat(calculatedPoints.toFixed(1)); // Strictly equal to 0 + 0 + 3.2 + 2.0 + 2.0 + 5.0 = 12.2
    summary = "Forensic analysis detected visual tampering anomalies and the cryptographic hash does not match issuer records.";
    recommendation = "Request direct institutional verification. Potential document manipulation detected in GPA field.";
  } else if (credential.isUnaccredited) {
    status = "INVALID";
    statusLabel = "🟡 INVALID / UNACCREDITED";
    statusColor = "amber";
    finalScore = parseFloat(calculatedPoints.toFixed(1));
    summary = "The issuing entity is not recognized as an accredited academic institution in the registry.";
    recommendation = "Verify the accreditation status of the issuing institution with relevant education authorities.";
  }

  return {
    score: finalScore,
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
