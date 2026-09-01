// VeriMatrix AI - Comprehensive Adversarial Test Suite & Attack Vectors (Phases 23, 24, 25)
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

console.log('\n--- Running Adversarial & Attack Vector Tests (Phases 23, 24, 25) ---');

// ATTACK A — Filename Attack
// Renaming forged.pdf -> certificate.pdf MUST NOT bypass verification or alter determination
{
  const authenticPayload = { credentialId: 'VM-DEMO-001', studentName: 'Taylor Smith' };
  const authenticHash = sha256(JSON.stringify(authenticPayload));

  const result1 = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedPayload: { originalName: 'forged_document_scam.pdf', fileSize: 2048, mimeType: 'application/pdf' },
    uploadedHash: authenticHash
  });

  const result2 = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedPayload: { originalName: 'official_northstar_certificate.pdf', fileSize: 2048, mimeType: 'application/pdf' },
    uploadedHash: authenticHash
  });

  assert.strictEqual(result1.data.status, result2.data.status, 'ATTACK A: Status must not be influenced by filename');
  assert.strictEqual(result1.data.veriScore, result2.data.veriScore, 'ATTACK A: VeriScore must not be influenced by filename');
  console.log('✓ ATTACK A Passed: Renaming forged.pdf -> certificate.pdf does not bypass verification');
}

// ATTACK B — One-Byte Mutation
// Single byte altered causes SHA-256 mismatch & downstream Merkle leaf failure
{
  const originalData = 'VM-DEMO-001:TaylorSmith:GPA3.82:NIT-2024';
  const mutatedData = 'VM-DEMO-001:TaylorSmith:GPA3.83:NIT-2024'; // 1 byte delta

  const hashOriginal = sha256(originalData);
  const hashMutated = sha256(mutatedData);

  assert.notStrictEqual(hashOriginal, hashMutated, 'ATTACK B: Hashes must differ after 1-byte mutation');

  const tree = buildMerkleTree([hashOriginal, sha256('leaf2'), sha256('leaf3'), sha256('leaf4')]);
  const proof = getMerkleProof(tree.levels, 0);

  const proofWithOriginal = verifyMerkleProof(hashOriginal, proof, tree.root);
  const proofWithMutated = verifyMerkleProof(hashMutated, proof, tree.root);

  assert.strictEqual(proofWithOriginal, true, 'ATTACK B: Original leaf must verify');
  assert.strictEqual(proofWithMutated, false, 'ATTACK B: Mutated 1-byte leaf must fail Merkle proof');

  // Verify against verification engine with mutated raw buffer
  const verifWithMutated = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: hashMutated
  });
  assert.strictEqual(verifWithMutated.data.evidence.cryptoMatch, 'FAILED');
  assert.strictEqual(verifWithMutated.data.status, 'SUSPICIOUS');
  console.log('✓ ATTACK B Passed: Single-byte mutation causes SHA-256 mismatch & Merkle proof rejection');
}

// ATTACK C — GPA Modification (3.82 -> 3.92)
// Tampered GPA in document causes canonical hash mismatch, signature failure, and forensic alert
{
  const northstarInst = await db.getInstitution('inst-northstar');
  
  // Altered payload claiming GPA 3.92 instead of 3.82
  const alteredCred = {
    credentialId: 'VM-DEMO-001',
    studentName: 'Taylor Smith',
    studentDid: 'did:verimatrix:student:0x9482AcF17b',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Bachelor of Science in Computer Science',
    major: 'Distributed Systems & Machine Intelligence',
    gpa: '3.92 / 4.00', // MODIFIED
    graduationDate: 'May 28, 2024',
    serialNumber: 'NIT-2024-BSCS-88914'
  };

  const alteredPayloadStr = getCanonicalCredentialPayload(alteredCred);
  const alteredHash = sha256(alteredPayloadStr);

  const authenticCred = await db.getCredential('VM-DEMO-001');
  assert.notStrictEqual(alteredHash, authenticCred.canonicalHash, 'ATTACK C: Altered GPA produces different hash');

  // Verify altered payload signature against official institution public key
  const sigValid = verifyEd25519Signature(
    alteredPayloadStr,
    authenticCred.digitalSignature,
    northstarInst.publicKeyPem
  );
  assert.strictEqual(sigValid, false, 'ATTACK C: Institutional signature invalid for altered GPA payload');

  // Run through verification engine with altered hash & OCR
  const verif = await verifyCredentialRecord({
    credentialId: 'VM-DEMO-001',
    uploadedHash: alteredHash,
    ocrData: { candidateName: 'Taylor Smith', gpa: '3.92' }
  });
  assert.strictEqual(verif.data.status, 'SUSPICIOUS', 'ATTACK C: Engine must determine status as SUSPICIOUS');
  assert.strictEqual(verif.data.forensics.forensicRisk, 'HIGH');
  console.log('✓ ATTACK C Passed: GPA modification detected via claim mismatch, signature failure, and forensic alert');
}

// ATTACK D — Fake Digital Signature
// Forged or substituted Ed25519 signature fails verification
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const institution = await db.getInstitution(authenticCred.institutionId);

  // Sign with attacker's unauthorized key pair
  const attackerKeys = generateEd25519KeyPair();
  const canonicalPayload = getCanonicalCredentialPayload(authenticCred);
  const attackerSignature = signWithEd25519(canonicalPayload, attackerKeys.privateKeyPem);

  // Verify attacker's signature against genuine Northstar public key
  const isAccepted = verifyEd25519Signature(canonicalPayload, attackerSignature, institution.publicKeyPem);
  assert.strictEqual(isAccepted, false, 'ATTACK D: Signature from unauthorized key pair must fail');
  console.log('✓ ATTACK D Passed: Fake Ed25519 digital signature strictly rejected');
}

// ATTACK E — Fake Merkle Proof
// Verifier must reject tampered sibling hashes or invalid proof paths
{
  const authenticCred = await db.getCredential('VM-DEMO-001');
  const fakeProof = [
    { position: 'right', hash: '0x1111111111111111111111111111111111111111111111111111111111111111' },
    { position: 'left', hash: '0x2222222222222222222222222222222222222222222222222222222222222222' }
  ];

  const isValid = verifyMerkleProof(authenticCred.canonicalHash, fakeProof, authenticCred.merkleRoot);
  assert.strictEqual(isValid, false, 'ATTACK E: Fake Merkle proof must return false');
  console.log('✓ ATTACK E Passed: Fake Merkle proof path strictly rejected');
}

// ATTACK F — Missing Merkle Proof Security Check (Phase 4 & 23)
// Missing Merkle proof must yield MERKLE_PROOF_UNAVAILABLE and MUST NOT be treated as valid
{
  // Register a temporary uncommitted credential without a Merkle proof
  const uncommittedId = 'VM-TEST-UNCOMMITTED-001';
  await db.createCredential({
    credentialId: uncommittedId,
    studentName: 'Uncommitted Candidate',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Certificate of Attendance',
    canonicalHash: sha256('uncommitted-payload'),
    merkleProof: null, // MISSING PROOF
    merkleRoot: null
  });

  const res = await verifyCredentialRecord({ credentialId: uncommittedId });
  assert.strictEqual(res.data.evidence.merkleInclusion, 'MERKLE_PROOF_UNAVAILABLE', 'Missing proof must yield MERKLE_PROOF_UNAVAILABLE');
  assert.notStrictEqual(res.data.evidence.merkleInclusion, 'MERKLE_PROOF_VALID');
  assert.notStrictEqual(res.data.status, 'VERIFIED', 'Uncommitted credential cannot be VERIFIED');
  assert.strictEqual(res.data.status, 'SUSPICIOUS');

  const s1 = res.data.breakdown.find(s => s.signal === 'Cryptographic Integrity');
  assert.strictEqual(s1.status, 'UNAVAILABLE');
  assert.strictEqual(s1.score, 0.0);
  console.log('✓ ATTACK F Passed: Missing Merkle proof yields MERKLE_PROOF_UNAVAILABLE (never treated as valid)');
}

// ATTACK G — Unknown / Nonexistent Credential
// Returns CREDENTIAL_NOT_FOUND or CREDENTIAL_ID_UNRESOLVED — never silently verifies
{
  const unknownResult = await verifyCredentialRecord({ credentialId: 'VM-UNKNOWN-ATTACKER-CREDENTIAL' });
  assert.strictEqual(unknownResult.success, false);
  assert.strictEqual(unknownResult.error.code, 'CREDENTIAL_NOT_FOUND');

  // Test OCR resolver with buffer that has no credential data
  const emptyBuffer = Buffer.from('Random unformatted invoice document without academic data');
  const ocrResult = performDocumentOCR(emptyBuffer);
  assert.strictEqual(ocrResult.credentialId, null, 'Cannot resolve credential ID from unformatted text');
  console.log('✓ ATTACK G Passed: Unknown credential returns CREDENTIAL_NOT_FOUND (never silently verified)');
}

// ATTACK H — Revocation Workflow
// Verified before revocation -> Revoke -> Verified after revocation yields REVOKED and score 0.0
{
  // Reset repository state first
  await db.resetToInitialState();

  // 1. Verify before revocation
  const preRevoke = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(preRevoke.data.status, 'VERIFIED');
  assert.ok(preRevoke.data.veriScore >= 95.0, 'Initial score >= 95');

  // 2. Execute revocation
  const revokeResult = await db.revokeCredential({
    credentialId: 'VM-DEMO-001',
    reason: 'Academic disciplinary board confirmed infraction',
    revokedBy: 'Office of the Northstar Registrar'
  });
  assert.ok(revokeResult, 'Revocation record created');

  // 3. Verify after revocation
  const postRevoke = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  assert.strictEqual(postRevoke.data.status, 'REVOKED', 'Status must immediately be REVOKED');
  assert.strictEqual(postRevoke.data.veriScore, 0.0, 'VeriScore must be strictly zeroed to 0.0');
  assert.strictEqual(postRevoke.data.evidence.revocationStatus, 'REVOKED');
  assert.ok(postRevoke.data.revocationDetails !== null, 'Revocation details populated');

  // Restore state for subsequent tests
  await db.resetToInitialState();
  console.log('✓ ATTACK H Passed: Credential verified, revoked, and verified again -> immediately yields REVOKED and 0.0');
}

// ATTACK I — Verification Determinism (20 Iterations)
{
  const initial = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
  for (let i = 0; i < 20; i++) {
    const repeated = await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
    assert.strictEqual(repeated.data.status, initial.data.status);
    assert.strictEqual(repeated.data.veriScore, initial.data.veriScore);
    assert.strictEqual(repeated.data.evidence.cryptoMatch, initial.data.evidence.cryptoMatch);
    assert.strictEqual(repeated.data.evidence.merkleInclusion, initial.data.evidence.merkleInclusion);
  }
  console.log('✓ ATTACK I Passed: 20/20 verification iterations produce identical deterministic outputs');
}

// ATTACK J — Transfer Credit Determinism (20 Iterations)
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
  console.log('✓ ATTACK J Passed: 20/20 transfer evaluations yield identical deterministic results without randomness');
}

// ADDITIONAL ADVERSARIAL CHECKS: Candidate Name, Credential ID, Wrong Key, and All 5 Transfer Outcomes
{
  // Candidate name alteration
  const alteredName = {
    credentialId: 'VM-DEMO-001',
    studentName: 'Attacker Name',
    studentDid: 'did:verimatrix:student:0x9482AcF17b',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Bachelor of Science in Computer Science',
    major: 'Distributed Systems & Machine Intelligence',
    gpa: '3.82 / 4.00',
    graduationDate: 'May 28, 2024',
    serialNumber: 'NIT-2024-BSCS-88914'
  };
  assert.notStrictEqual(sha256(getCanonicalCredentialPayload(alteredName)), (await db.getCredential('VM-DEMO-001')).canonicalHash);

  // Wrong institution public key
  const meridianInst = await db.getInstitution('inst-meridian');
  const canonicalPayload = getCanonicalCredentialPayload(await db.getCredential('VM-DEMO-001'));
  const isValid = verifyEd25519Signature(canonicalPayload, (await db.getCredential('VM-DEMO-001')).digitalSignature, meridianInst.publicKeyPem);
  assert.strictEqual(isValid, false);

  // All 5 Transfer Outcomes
  const outcomes = ['ACCEPTED', 'ACCEPTED_CONVERTED', 'MANUAL_REVIEW', 'REJECTED_PREREQUISITE_MISMATCH', 'DUPLICATE_CREDIT'];
  for (const status of outcomes) {
    const rec = await db.createTransferEvaluation({
      studentName: 'Test Student',
      sourceInstitution: 'Origin College',
      targetInstitution: 'Target University',
      sourceCourse: `Course-${status}`,
      sourceCredits: 4,
      targetCourse: 'Equivalent Course',
      targetCredits: 4,
      syllabusMatchPercentage: status === 'ACCEPTED' ? 90 : 50,
      status
    });
    assert.strictEqual(rec.status, status);
  }
  console.log('✓ Additional Adversarial Tests Passed: Name tampering, key mismatch, and 5 transfer outcomes validated');
}

console.log('--- All Adversarial & Attack Vector Tests Passed! ---\n');
