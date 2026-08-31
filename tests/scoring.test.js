// VeriMatrix AI - VeriScore Mathematical Scoring Test Suite
import assert from 'node:assert';
import { calculateVeriScore } from '../src/utils/scoring.js';

console.log('\n--- Running VeriScore Mathematical Tests ---');

// Test 1: Weights Sum to Exactly 100
{
  const mockCred = {
    institutionCode: 'NIT-DEMO-001',
    isTampered: false,
    isRevoked: false,
    isUnaccredited: false
  };

  const result = calculateVeriScore(mockCred);
  const weightsSum = Object.values(result.weights).reduce((a, b) => a + b, 0);
  assert.strictEqual(weightsSum, 100, 'Signal weights must sum to exactly 100');
  console.log('✓ Signal weights sum to exactly 100');
}

// Test 2: Authentic Credential Exact Points Sum
{
  const authenticCred = {
    credentialId: 'VM-DEMO-001',
    studentName: 'Taylor Smith',
    institutionCode: 'NIT-DEMO-001',
    isTampered: false,
    isRevoked: false,
    isUnaccredited: false
  };

  const result = calculateVeriScore(authenticCred);
  assert.strictEqual(result.status, 'VERIFIED');
  
  // Verify strict mathematical sum
  const sumOfBreakdown = result.breakdown.reduce((sum, item) => sum + item.score, 0);
  assert.strictEqual(result.score, parseFloat(sumOfBreakdown.toFixed(1)), 'VeriScore must equal sum of breakdown scores');
  assert.ok(result.score >= 90.0, 'Authentic credential VeriScore must be >= 90');
  console.log(`✓ Authentic Credential score (${result.score}/100) strictly equals breakdown sum`);
}

// Test 3: Tampered Credential Exact Points Sum
{
  const tamperedCred = {
    credentialId: 'VM-DEMO-002',
    studentName: 'Alex Miller',
    institutionCode: 'MTU-DEMO-002',
    isTampered: true,
    isRevoked: false,
    isUnaccredited: false
  };

  const result = calculateVeriScore(tamperedCred);
  assert.strictEqual(result.status, 'SUSPICIOUS');
  
  const sumOfBreakdown = result.breakdown.reduce((sum, item) => sum + item.score, 0);
  assert.strictEqual(result.score, parseFloat(sumOfBreakdown.toFixed(1)), 'VeriScore must equal sum of breakdown scores');
  assert.ok(result.score <= 40.0, 'Tampered credential score must be heavily penalized');
  console.log(`✓ Tampered Credential score (${result.score}/100) strictly equals breakdown sum`);
}

// Test 4: Revoked Credential Strictly Zeroes Score
{
  const revokedCred = {
    credentialId: 'VM-DEMO-003',
    studentName: 'Jordan Lee',
    institutionCode: 'ASU-DEMO-003',
    isTampered: false,
    isRevoked: true,
    isUnaccredited: false
  };

  const result = calculateVeriScore(revokedCred);
  assert.strictEqual(result.status, 'REVOKED');
  assert.strictEqual(result.score, 0.0, 'Revoked credential must strictly have 0.0 active trust score');
  console.log('✓ Revoked credential strictly zeroes score to 0.0');
}

console.log('--- All VeriScore Mathematical Tests Passed! ---\n');
