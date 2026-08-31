// VeriMatrix AI - Cryptography Test Suite
import assert from 'node:assert';
import { 
  sha256, 
  getCanonicalCredentialPayload, 
  generateEd25519KeyPair, 
  signWithEd25519, 
  verifyEd25519Signature, 
  buildMerkleTree, 
  getMerkleProof, 
  verifyMerkleProof 
} from '../server/cryptoService.js';

console.log('\n--- Running Cryptography Tests ---');

// Test 1: SHA-256 Hash
{
  const hash1 = sha256('VeriMatrix AI Credential');
  assert.ok(hash1.startsWith('0x'), 'Hash should have 0x prefix');
  assert.strictEqual(hash1.length, 66, 'Hash length should be 66 characters');
  
  // Determinism
  const hash2 = sha256('VeriMatrix AI Credential');
  assert.strictEqual(hash1, hash2, 'Identical input must produce identical hash');

  // Avalanche effect
  const hash3 = sha256('veriMatrix AI Credential');
  assert.notStrictEqual(hash1, hash3, 'Different input must produce different hash');
  console.log('✓ SHA-256 hash generation and determinism passed');
}

// Test 2: Canonical Payload Serialization
{
  const cred = {
    credentialId: 'VM-DEMO-001',
    studentName: 'Taylor Smith',
    studentDid: 'did:verimatrix:student:0x9482AcF17b',
    institutionCode: 'NIT-DEMO-001',
    degreeTitle: 'Bachelor of Science in Computer Science',
    major: 'Distributed Systems & Machine Intelligence',
    gpa: '3.82 / 4.00',
    graduationDate: 'May 28, 2024',
    serialNumber: 'NIT-2024-BSCS-88914'
  };

  const payloadStr = getCanonicalCredentialPayload(cred);
  const parsed = JSON.parse(payloadStr);
  assert.strictEqual(parsed.credentialId, 'VM-DEMO-001');
  assert.strictEqual(parsed.studentName, 'Taylor Smith');
  console.log('✓ Canonical JSON serialization passed');
}

// Test 3: Ed25519 Key Generation, Signing, and Verification
{
  const keyPair = generateEd25519KeyPair();
  assert.ok(keyPair.publicKeyPem.includes('BEGIN PUBLIC KEY'), 'Public key PEM valid');
  assert.ok(keyPair.privateKeyPem.includes('BEGIN PRIVATE KEY'), 'Private key PEM valid');
  assert.ok(keyPair.publicKeyHex.startsWith('ed25519:'), 'Public key hex has ed25519 prefix');

  const message = JSON.stringify({ credentialId: 'VM-TEST-99', gpa: '3.90' });
  const signature = signWithEd25519(message, keyPair.privateKeyPem);
  assert.ok(signature && signature.length > 32, 'Signature generated successfully');

  // Verify authentic signature
  const isValid = verifyEd25519Signature(message, signature, keyPair.publicKeyPem);
  assert.strictEqual(isValid, true, 'Valid signature must verify to true');

  // Verify tampered message fails
  const tamperedMessage = JSON.stringify({ credentialId: 'VM-TEST-99', gpa: '4.00' });
  const isTamperedValid = verifyEd25519Signature(tamperedMessage, signature, keyPair.publicKeyPem);
  assert.strictEqual(isTamperedValid, false, 'Tampered message must fail signature verification');
  console.log('✓ Ed25519 key generation, signing, and verification passed');
}

// Test 4: Merkle Tree Construction and Inclusion Proof
{
  const leaves = [
    sha256('LEAF_01_TaylorSmith'),
    sha256('LEAF_02_AlexMiller'),
    sha256('LEAF_03_JordanLee'),
    sha256('LEAF_04_ElenaRostova')
  ];

  const tree = buildMerkleTree(leaves);
  assert.ok(tree.root.startsWith('0x'), 'Merkle root valid hex');
  assert.strictEqual(tree.leaves.length, 4, '4 leaves in tree');
  assert.strictEqual(tree.levels.length, 3, '3 levels in 4-leaf binary tree');

  // Verify Merkle Proof for Leaf 0
  const proof0 = getMerkleProof(tree.levels, 0);
  assert.strictEqual(proof0.length, 2, 'Proof for 4-leaf tree has 2 steps');
  const isProof0Valid = verifyMerkleProof(leaves[0], proof0, tree.root);
  assert.strictEqual(isProof0Valid, true, 'Valid leaf and proof must verify to tree root');

  // Verify fake leaf fails
  const fakeLeaf = sha256('LEAF_FAKE_Attacker');
  const isFakeValid = verifyMerkleProof(fakeLeaf, proof0, tree.root);
  assert.strictEqual(isFakeValid, false, 'Fake leaf must fail Merkle verification');

  console.log('✓ Merkle Tree construction and proof verification passed');
}

console.log('--- All Cryptography Tests Passed! ---\n');
