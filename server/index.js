import express from "express";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json({ limit: "10mb" }));

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "HEALTHY",
    service: "VeriMatrix Trust API",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

// Mock Verification API Endpoint
app.post("/api/credentials/verify", async (req, res) => {
  try {
    const { credentialId, canonicalHash } = req.body;
    
    // Deterministic simulation
    if (!credentialId && !canonicalHash) {
      return res.status(400).json({ error: "Missing credential identifier or document hash" });
    }

    const isAltered = credentialId === "VM-2026-002" || (canonicalHash && canonicalHash.includes("3a99"));
    const isRevoked = credentialId === "VM-2026-003";

    const veriScore = isAltered ? 18.2 : isRevoked ? 0.0 : 98.4;
    const status = isAltered ? "SUSPICIOUS" : isRevoked ? "REVOKED" : "VERIFIED";

    return res.json({
      status,
      veriScore,
      evidence: {
        cryptoMatch: isAltered ? "FAILED" : "PASSED",
        signatureValid: !isAltered,
        merkleInclusion: !isAltered,
        revocationStatus: isRevoked ? "REVOKED" : "ACTIVE",
        forensicRisk: isAltered ? "HIGH" : "LOW"
      },
      verifiedAt: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ error: "Internal verification engine error" });
  }
});

// Transfer Evaluation Endpoint
app.post("/api/transfer/evaluate", (req, res) => {
  const { sourceCourse, targetCourse, sourceCredits } = req.body;
  res.json({
    status: "ACCEPTED",
    syllabusMatch: 94.5,
    reconciledCredits: sourceCredits || 4,
    reason: "Curriculum mapping verified with identical algorithmic topics and rigor."
  });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`VeriMatrix Trust API running on port ${PORT}`);
  });
}

export default app;
