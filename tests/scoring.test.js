import { calculateVeriScore } from "../src/utils/scoring.js";
import { TEST_SCENARIOS } from "../src/data/mockData.js";

export function runScoringTests() {
  console.log("▶ Running VeriScore Engine Tests...");

  const genuine = TEST_SCENARIOS.find(s => s.id === "scenario-genuine");
  const forged = TEST_SCENARIOS.find(s => s.id === "scenario-forged");
  const revoked = TEST_SCENARIOS.find(s => s.id === "scenario-revoked");

  // Test 1: Genuine Credential
  const scoreGenuine = calculateVeriScore(genuine);
  if (scoreGenuine.score < 90 || scoreGenuine.status !== "VERIFIED") {
    throw new Error(`Genuine credential test failed: ${scoreGenuine.score} (${scoreGenuine.status})`);
  }
  console.log(`  ✓ Genuine Credential VeriScore: ${scoreGenuine.score} / 100 (${scoreGenuine.status})`);

  // Test 2: Forged GPA
  const scoreForged = calculateVeriScore(forged);
  if (scoreForged.score > 25 || scoreForged.status !== "SUSPICIOUS") {
    throw new Error(`Forged credential test failed: ${scoreForged.score} (${scoreForged.status})`);
  }
  console.log(`  ✓ Forged Credential VeriScore: ${scoreForged.score} / 100 (${scoreForged.status})`);

  // Test 3: Revoked Credential
  const scoreRevoked = calculateVeriScore(revoked);
  if (scoreRevoked.status !== "REVOKED" || scoreRevoked.score !== 0) {
    throw new Error(`Revoked credential test failed: ${scoreRevoked.score} (${scoreRevoked.status})`);
  }
  console.log(`  ✓ Revoked Credential VeriScore: ${scoreRevoked.score} / 100 (${scoreRevoked.status})`);

  console.log("✅ All Scoring Tests Passed!\n");
  return true;
}
