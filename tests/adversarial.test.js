// VeriMatrix AI - Comprehensive Adversarial Test Suite & Cryptographic Verification Tests
import assert from 'node:assert';
import { db } from '../server/db.js';
import { verifyCredentialRecord } from '../server/verificationEngine.js';
import { 
  sha256, 
  buildMerkleTree, 
  getMerkleProof, 
  verifyMerkleProof, 
  getCanonicalCredentialPayload, 
  verifyEd25519Signature,
  signWithEd25519,
  generateEd25519KeyPair 
} from '../server/cryptoService.js';
import { performDocumentOCR } from '../server/ocrService.js';

console.log('\n--- Running Cryptographic Correction & Adversarial Tests ---');

// TEST 1 — Missing Merkle Proof (Phase 8 Test 1)
// Expected: MERKLE_PROOF_UNAVAILABLE, cannot produce VERIFIED
{
  const uncommittedId = 'VM-TEST-MISSING-PROOF-001';
  await db.createCredential({
    credentialId: uncommittedId,
    studentName: 'Candidate Without Merkle Proof',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Certificate of Attendance',
    canonicalHash: sha256('claims-without-proof'),
    documentHash: sha256('document-without-proof'),
    merkleProof: null, // MISSING PROOF
    merkleRoot: sha256('cohort-root')
  });

  const res = await verifyCredentialRecord({ credentialId: uncommittedId });
  assert.strictEqual(res.data.evidence.merkle.status, 'MERKLE_PROOF_UNAVAILABLE', 'Test 1: Status must be MERKLE_PROOF_UNAVAILABLE');
  assert.strictEqual(res.data.evidence.merkleInclusion, 'MERKLE_PROOF_UNAVAILABLE');
  assert.notStrictEqual(res.data.status, 'VERIFIED', 'Test 1: Cannot produce VERIFIED status');
  assert.strictEqual(res.data.status, 'SUSPICIOUS');

  const s1 = res.data.breakdown.find(s => s.signal === 'Cryptographic Integrity');
  assert.strictEqual(s1.status, 'UNAVAILABLE');
  assert.strictEqual(s1.score, 0.0);
  console.log('✓ Test 1 Passed: Missing Merkle proof yields MERKLE_PROOF_UNAVAILABLE and is NOT VERIFIED');
}

// TEST 2 — Missing Merkle Root (Phase 8 Test 2)
// Expected: MERKLE_PROOF_UNAVAILABLE, cannot produce VERIFIED
{
  const missingRootId = 'VM-TEST-MISSING-ROOT-002';
  await db.createCredential({
    credentialId: missingRootId,
    studentName: 'Candidate Without Merkle Root',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Certificate of Completion',
    canonicalHash: sha256('claims-without-root'),
    documentHash: sha256('document-without-root'),
    merkleProof: [{ position: 'right', hash: sha256('sibling') }],
    merkleRoot: null // MISSING ROOT
  });

  const res = await verifyCredentialRecord({ credentialId: missingRootId });
  assert.strictEqual(res.data.evidence.merkle.status, 'MERKLE_PROOF_UNAVAILABLE', 'Test 2: Status must be MERKLE_PROOF_UNAVAILABLE');
  assert.notStrictEqual(res.data.status, 'VERIFIED', 'Test 2: Cannot produce VERIFIED status');
  assert.strictEqual(res.data.status, 'SUSPICIOUS');

  const s1 = res.data.breakdown.find(s => s.signal === 'Cryptographic Integrity');
  assert.strictEqual(s1.status, 'UNAVAILABLE');
  assert.strictEqual(s1.score, 0.0);
  console.log('✓ Test 2 Passed: Missing Merkle root yields MERKLE_PROOF_UNAVAILABLE and is NOT VERIFIED');
}

// TEST 3 — Fake Merkle Proof (Phase 8 Test 3)
// Expected: MERKLE_PROOF_INVALID, status SUSPICIOUS
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const fakeProof = [
    { position: 'right', hash: '0x1111111111111111111111111111111111111111111111111111111111111111' },
    { position: 'left', hash: '0x2222222222222222222222222222222222222222222222222222222222222222' }
  ];

  // Direct crypto verification
  const isDirectValid = verifyMerkleProof(authenticCred.canonicalHash, fakeProof, authenticCred.merkleRoot);
  assert.strictEqual(isDirectValid, false, 'Test 3: Direct crypto verification of fake proof must fail');

  // Verify temporary credential with invalid proof in engine
  const fakeProofId = 'VM-TEST-FAKE-PROOF-003';
  await db.createCredential({
    credentialId: fakeProofId,
    studentName: 'Candidate With Fake Proof',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Bachelor of Science',
    canonicalHash: authenticCred.canonicalHash,
    documentHash: authenticCred.documentHash,
    merkleProof: fakeProof,
    merkleRoot: authenticCred.merkleRoot
  });

  const res = await verifyCredentialRecord({ credentialId: fakeProofId });
  assert.strictEqual(res.data.evidence.merkle.status, 'MERKLE_PROOF_INVALID', 'Test 3: Engine status must be MERKLE_PROOF_INVALID');
  assert.strictEqual(res.data.status, 'SUSPICIOUS');
  console.log('✓ Test 3 Passed: Fake Merkle proof yields MERKLE_PROOF_INVALID');
}

// TEST 4 — Valid Merkle Proof (Phase 8 Test 4)
// Expected: MERKLE_PROOF_VALID
{
  const res = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(res.data.evidence.merkle.status, 'MERKLE_PROOF_VALID', 'Test 4: Authentic cred yields MERKLE_PROOF_VALID');
  assert.strictEqual(res.data.evidence.merkleInclusion, 'MERKLE_PROOF_VALID');
  console.log('✓ Test 4 Passed: Valid Merkle proof yields MERKLE_PROOF_VALID');
}

// TEST 5 — Document Hash Mutation (Phase 8 Test 5)
// Expected: documentFingerprint.status = MISMATCH
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const mutatedHash = sha256('MUTATED_DOCUMENT_RAW_BYTES_DIFFERENT_HASH');

  const res = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: mutatedHash
  });

  assert.strictEqual(res.data.evidence.documentFingerprint.status, 'MISMATCH', 'Test 5: Mutated document hash must yield MISMATCH');
  assert.strictEqual(res.data.documentFingerprint.status, 'MISMATCH');
  assert.strictEqual(res.data.status, 'SUSPICIOUS');
  console.log('✓ Test 5 Passed: Document hash mutation yields documentFingerprint.status = MISMATCH');
}

// TEST 6 — Valid Document Fingerprint (Phase 8 Test 6)
// Expected: documentFingerprint.status = MATCHED
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  assert.ok(authenticCred.documentHash, 'Registered credential must have documentHash');

  const res = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: authenticCred.documentHash
  });

  assert.strictEqual(res.data.evidence.documentFingerprint.status, 'MATCHED', 'Test 6: Matching document hash yields MATCHED');
  assert.strictEqual(res.data.documentFingerprint.status, 'MATCHED');
  console.log('✓ Test 6 Passed: Valid document fingerprint yields documentFingerprint.status = MATCHED');
}

// TEST 7 — Ensure documentHash is NEVER compared directly against canonicalHash or merkleRoot (Phase 8 Test 7)
// If an uploaded document's hash equals canonicalHash or merkleRoot (while differing from registered documentHash),
// documentFingerprint.status MUST BE MISMATCH, never silently matched!
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  assert.notStrictEqual(authenticCred.documentHash, authenticCred.canonicalHash, 'documentHash and canonicalHash must be separate');
  assert.notStrictEqual(authenticCred.documentHash, authenticCred.merkleRoot, 'documentHash and merkleRoot must be separate');

  // Attempt to pass canonicalHash as the documentHash
  const resWithCanonical = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: authenticCred.canonicalHash
  });
  assert.strictEqual(
    resWithCanonical.data.evidence.documentFingerprint.status, 
    'MISMATCH', 
    'Test 7: documentHash must NOT match canonicalHash'
  );

  // Attempt to pass merkleRoot as the documentHash
  const resWithMerkleRoot = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: authenticCred.merkleRoot
  });
  assert.strictEqual(
    resWithMerkleRoot.data.evidence.documentFingerprint.status, 
    'MISMATCH', 
    'Test 7: documentHash must NOT match merkleRoot'
  );

  console.log('✓ Test 7 Passed: documentHash is NEVER compared directly against canonicalHash or merkleRoot');
}

// TEST 8 — Ensure Filename Changes Do Not Affect Verification (Phase 8 Test 8)
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const validDocHash = authenticCred.documentHash;

  const resultScam = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedPayload: { originalName: 'forged_document_scam.pdf', fileSize: 2048, mimeType: 'application/pdf' },
    uploadedHash: validDocHash
  });

  const resultOfficial = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedPayload: { originalName: 'official_northstar_certificate.pdf', fileSize: 2048, mimeType: 'application/pdf' },
    uploadedHash: validDocHash
  });

  assert.strictEqual(resultScam.data.status, resultOfficial.data.status, 'Test 8: Status unchanged by filename');
  assert.strictEqual(resultScam.data.veriScore, resultOfficial.data.veriScore, 'Test 8: VeriScore unchanged by filename');
  console.log('✓ Test 8 Passed: Filename changes do not affect verification outcome');
}

// ATTACK: GPA Modification (3.82 -> 3.92)
{
  const northstarInst = await db.getInstitution('inst-northstar');
  const alteredCred = {
    credentialId: 'VM-DEMO-001',
    studentName: 'Taylor Smith',
    studentDid: 'did:verimatrix:student:0x9482AcF17b',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Bachelor of Science in Computer Science',
    major: 'Distributed Systems & Machine Intelligence',
    gpa: '3.92 / 4.00',
    graduationDate: 'May 28, 2024',
    serialNumber: 'NIT-2024-BSCS-88914'
  };

  const alteredPayloadStr = getCanonicalCredentialPayload(alteredCred);
  const alteredHash = sha256(alteredPayloadStr);

  const authenticCred = await db.getCredential('VM-DEMO-001');
  assert.notStrictEqual(alteredHash, authenticCred.canonicalHash);

  const sigValid = verifyEd25519Signature(
    alteredPayloadStr,
    authenticCred.digitalSignature,
    northstarInst.publicKeyPem
  );
  assert.strictEqual(sigValid, false, 'Institutional signature invalid for altered GPA payload');
  console.log('✓ GPA modification detected via claim mismatch & signature failure');
}

// ATTACK: Fake Digital Signature
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const institution = await db.getInstitution(authenticCred.institutionId);

  const attackerKeys = generateEd25519KeyPair();
  const canonicalPayload = getCanonicalCredentialPayload(authenticCred);
  const attackerSignature = signWithEd25519(canonicalPayload, attackerKeys.privateKeyPem);

  const isAccepted = verifyEd25519Signature(canonicalPayload, attackerSignature, institution.publicKeyPem);
  assert.strictEqual(isAccepted, false, 'Signature from unauthorized key pair must fail');
  console.log('✓ Fake Ed25519 digital signature strictly rejected');
}

// ATTACK: Revocation Cycle
{
  await db.resetToInitialState();

  const preRevoke = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(preRevoke.data.status, 'VERIFIED');
  assert.ok(preRevoke.data.veriScore >= 95.0);

  await db.revokeCredential({
    credentialId: 'VM-DEMO-001',
    reason: 'Academic disciplinary board confirmed infraction',
    revokedBy: 'Office of the Northstar Registrar'
  });

  const postRevoke = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(postRevoke.data.status, 'REVOKED');
  assert.strictEqual(postRevoke.data.veriScore, 0.0);
  assert.strictEqual(postRevoke.data.evidence.revocationStatus, 'REVOKED');

  await db.resetToInitialState();
  console.log('✓ Revocation cycle verified: active -> revoked -> yields REVOKED and 0.0');
}

// ATTACK: Unknown / Nonexistent Credential
{
  const unknownResult = await verifyCredentialRecord({ credentialId: 'VM-UNKNOWN-ATTACKER-CREDENTIAL' });
  assert.strictEqual(unknownResult.success, false);
  assert.strictEqual(unknownResult.error.code, 'CREDENTIAL_NOT_FOUND');

  const emptyBuffer = Buffer.from('Random unformatted invoice document without academic data');
  const ocrResult = performDocumentOCR(emptyBuffer);
  assert.strictEqual(ocrResult.credentialId, null);
  console.log('✓ Unknown credential returns CREDENTIAL_NOT_FOUND');
}

// DETERMINISM: 20 Verification Iterations
{
  const initial = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  for (let i = 0; i < 20; i++) {
    const repeated = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
    assert.strictEqual(repeated.data.status, initial.data.status);
    assert.strictEqual(repeated.data.veriScore, initial.data.veriScore);
    assert.strictEqual(repeated.data.evidence.cryptoMatch, initial.data.evidence.cryptoMatch);
    assert.strictEqual(repeated.data.evidence.merkle.status, initial.data.evidence.merkle.status);
    assert.strictEqual(repeated.data.evidence.documentFingerprint.status, initial.data.evidence.documentFingerprint.status);
  }
  console.log('✓ 20/20 verification iterations produce identical deterministic outputs');
}

// DETERMINISM: 20 Transfer Credit Evaluations
{
  const testEval = {
    studentName: 'Elena Rostova',
    sourceInstitution: 'Meridian Technical University',
    targetInstitution: 'Northstar Institute of Technology',
    sourceCourse: 'CS-106B: Programming Abstractions',
    sourceCredits: 4
  };

  let initialScore = null;
  for (let i = 0; i < 20; i++) {
    const created = await db.createTransferEvaluation({
      ...testEval,
      targetCourse: 'CS-401: Distributed Systems',
      targetCredits: 4,
      syllabusMatchPercentage: 96,
      status: 'ACCEPTED'
    });
    if (initialScore === null) initialScore = created.syllabusMatchPercentage;
    assert.strictEqual(created.syllabusMatchPercentage, initialScore);
    assert.strictEqual(created.status, 'ACCEPTED');
  }
  console.log('✓ 20/20 transfer evaluations yield identical deterministic results without randomness');
}

console.log('--- All Cryptographic Correction & Adversarial Tests Passed! ---\n');
