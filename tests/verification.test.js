// VeriMatrix AI - Full Credential Verification Test Suite
import assert from 'node:assert';
import { verifyCredentialRecord } from '../server/verificationEngine.js';

console.log('\n--- Running Credential Verification Pipeline Tests ---');

// Test 1: Verify VM-DEMO-001 (Taylor Smith - Authentic)
{
  const result = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.status, 'VERIFIED');
  assert.ok(result.data.veriScore >= 95.0, 'VM-DEMO-001 score >= 95');
  assert.strictEqual(result.data.evidence.cryptoMatch, 'PASSED');
  assert.strictEqual(result.data.evidence.merkleInclusion, 'MERKLE_PROOF_VALID');
  assert.strictEqual(result.data.evidence.merkleStatus, 'MERKLE_PROOF_VALID');
  assert.strictEqual(result.data.evidence.documentFingerprint.status, 'MATCHED');
  assert.strictEqual(result.data.evidence.credentialCommitment.status, 'MATCHED');
  assert.strictEqual(result.data.evidence.signature.status, 'VALID');
  assert.strictEqual(result.data.evidence.merkle.status, 'MERKLE_PROOF_VALID');
  assert.strictEqual(result.data.evidence.revocationStatus, 'ACTIVE');

  // Verify standardized 6-signal schema: { signal, weight, maxScore, score, status, evidence, detail }
  assert.strictEqual(result.data.breakdown.length, 6);
  for (const s of result.data.breakdown) {
    assert.ok(s.signal, 'signal name present');
    assert.ok(typeof s.weight === 'number', 'weight is number');
    assert.ok(typeof s.maxScore === 'number', 'maxScore is number');
    assert.ok(typeof s.score === 'number', 'score is number');
    assert.ok(['PASS', 'FAIL', 'UNAVAILABLE'].includes(s.status), `status is PASS/FAIL/UNAVAILABLE (got ${s.status})`);
    assert.ok(s.evidence, 'evidence string present');
  }
  console.log('✓ VM-DEMO-001 (Taylor Smith) -> Verified Authentic with standard 6-signal schema');
}

// Test 2: Verify VM-DEMO-002 (Alex Miller - Forged GPA)
{
  const result = await verifyCredentialRecord({ credentialId: 'VM-DEMO-002' });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.status, 'SUSPICIOUS');
  assert.strictEqual(result.data.evidence.cryptoMatch, 'FAILED');
  assert.strictEqual(result.data.evidence.forensicRisk, 'HIGH');
  assert.ok(result.data.tamperDetails !== null, 'Tamper details must be present');
  console.log('✓ VM-DEMO-002 (Alex Miller) -> Suspicious / Altered GPA detected');
}

// Test 3: Verify VM-DEMO-003 (Jordan Lee - Revoked)
{
  const result = await verifyCredentialRecord({ credentialId: 'VM-DEMO-003' });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.status, 'REVOKED');
  assert.strictEqual(result.data.veriScore, 0.0);
  assert.strictEqual(result.data.evidence.revocationStatus, 'REVOKED');
  assert.ok(result.data.revocationDetails !== null, 'Revocation details must be present');
  console.log('✓ VM-DEMO-003 (Jordan Lee) -> Revoked Credential identified');
}

// Test 4: Verify VM-DEMO-004 (Elena Rostova - Multi-Institution Passport)
{
  const result = await verifyCredentialRecord({ credentialId: 'VM-DEMO-004' });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.status, 'VERIFIED');
  console.log('✓ VM-DEMO-004 (Elena Rostova) -> Multi-Institution Passport validated');
}

// Test 5: Missing Credential Returns Standardized Error
{
  const result = await verifyCredentialRecord({ credentialId: 'VM-INVALID-NONEXISTENT' });
  assert.strictEqual(result.success, false);
  assert.strictEqual(result.error.code, 'CREDENTIAL_NOT_FOUND');
  console.log('✓ Nonexistent credential returns CREDENTIAL_NOT_FOUND error');
}

console.log('--- All Credential Verification Tests Passed! ---\n');
