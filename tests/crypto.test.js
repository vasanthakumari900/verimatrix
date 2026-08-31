// Unit Tests for Web Crypto & Merkle Proof Logic
import { sha256, buildMerkleTree, verifyMerkleProof, getMerkleProof } from "../src/utils/cryptoUtils.js";

export async function runCryptoTests() {
  console.log("▶ Running Cryptography & Merkle Tree Tests...");

  // Test 1: SHA-256 Determinism
  const hash1 = await sha256("test-payload-123");
  const hash2 = await sha256("test-payload-123");
  if (hash1 !== hash2) throw new Error("SHA-256 non-deterministic failure");
  console.log("  ✓ SHA-256 determinism verified:", hash1.slice(0, 18) + "...");

  // Test 2: Merkle Tree Construction
  const leaves = ["record-A", "record-B", "record-C", "record-D"];
  const tree = await buildMerkleTree(leaves);
  if (!tree.root || tree.root.length !== 66) throw new Error("Invalid Merkle root length");
  console.log("  ✓ Merkle root generated successfully:", tree.root.slice(0, 18) + "...");

  // Test 3: Merkle Proof Generation & Verification
  const leafHash = await sha256("record-B");
  const proof = getMerkleProof(tree.levels, 1);
  const isValid = await verifyMerkleProof(leafHash, proof, tree.root);
  if (!isValid) throw new Error("Merkle proof verification failed for authentic leaf");
  console.log("  ✓ Merkle proof validated against root commitment.");

  // Test 4: Tampered Leaf Rejection
  const fakeLeafHash = await sha256("tampered-record-B");
  const isFakeValid = await verifyMerkleProof(fakeLeafHash, proof, tree.root);
  if (isFakeValid) throw new Error("Merkle proof erroneously accepted tampered leaf");
  console.log("  ✓ Merkle proof successfully rejected forged leaf.");

  console.log("✅ All Cryptographic Tests Passed!\n");
  return true;
}
