// Cryptographic utilities using Web Crypto API

// Calculate SHA-256 hash using native browser Web Crypto API
export async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(typeof message === 'string' ? message : JSON.stringify(message));
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Build a Merkle Tree from an array of leaves (objects or strings)
export async function buildMerkleTree(items) {
  if (!items || items.length === 0) {
    return { root: '0x0000000000000000000000000000000000000000000000000000000000000000', leaves: [], levels: [] };
  }

  // Hash each leaf
  let currentLevel = await Promise.all(items.map(item => sha256(item)));
  const levels = [currentLevel];

  while (currentLevel.length > 1) {
    const nextLevel = [];
    for (let i = 0; i < currentLevel.length; i += 2) {
      if (i + 1 < currentLevel.length) {
        const combinedHash = await sha256(currentLevel[i] + currentLevel[i + 1]);
        nextLevel.push(combinedHash);
      } else {
        // Odd number of leaves: duplicate the last one
        const combinedHash = await sha256(currentLevel[i] + currentLevel[i]);
        nextLevel.push(combinedHash);
      }
    }
    levels.push(nextLevel);
    currentLevel = nextLevel;
  }

  return {
    root: levels[levels.length - 1][0],
    leaves: levels[0],
    levels
  };
}

// Generate Merkle Proof for a given leaf index
export function getMerkleProof(levels, leafIndex) {
  const proof = [];
  let currentIndex = leafIndex;

  for (let i = 0; i < levels.length - 1; i++) {
    const level = levels[i];
    const isRightNode = currentIndex % 2 === 1;
    const siblingIndex = isRightNode ? currentIndex - 1 : (currentIndex + 1 < level.length ? currentIndex + 1 : currentIndex);

    if (siblingIndex < level.length) {
      proof.push({
        position: isRightNode ? 'left' : 'right',
        hash: level[siblingIndex]
      });
    }
    currentIndex = Math.floor(currentIndex / 2);
  }

  return proof;
}

// Verify a Merkle Proof against the Root
export async function verifyMerkleProof(leafHash, proof, expectedRoot) {
  let computedHash = leafHash;

  for (const step of proof) {
    if (step.position === 'left') {
      computedHash = await sha256(step.hash + computedHash);
    } else {
      computedHash = await sha256(computedHash + step.hash);
    }
  }

  return computedHash.toLowerCase() === expectedRoot.toLowerCase();
}

// Generate Zero-Knowledge Selective Disclosure Proof (zk-SNARK Simulation)
export async function generateZKProof({ studentDid, credentialHash, claimType, thresholdValue, actualValue }) {
  const salt = Math.random().toString(36).substring(2, 15);
  const nullifier = await sha256(`${studentDid}-${salt}`);
  const commitment = await sha256(`${credentialHash}-${nullifier}`);
  
  // Evaluate claim validity
  let isSatisfied = false;
  if (claimType === 'GPA_GREATER_THAN') {
    isSatisfied = parseFloat(actualValue) >= parseFloat(thresholdValue);
  } else if (claimType === 'ACCREDITED_DEGREE') {
    isSatisfied = true;
  } else if (claimType === 'GRADUATION_STATUS') {
    isSatisfied = true;
  }

  return {
    circuitName: "VeriMatrix_Groth16_CredentialEvaluator_v2",
    proof: {
      a: [`0x${Math.random().toString(16).slice(2, 10)}...`, `0x${Math.random().toString(16).slice(2, 10)}...`],
      b: [[`0x${Math.random().toString(16).slice(2, 10)}...`, `0x${Math.random().toString(16).slice(2, 10)}...`], [`0x${Math.random().toString(16).slice(2, 10)}...`, `0x${Math.random().toString(16).slice(2, 10)}...`]],
      c: [`0x${Math.random().toString(16).slice(2, 10)}...`, `0x${Math.random().toString(16).slice(2, 10)}...`]
    },
    publicSignals: {
      nullifierHash: nullifier,
      merkleRootCommitment: commitment,
      claimStatement: `${claimType}: ${thresholdValue}`,
      status: isSatisfied ? "VERIFIED_VALID" : "PROOF_REJECTED"
    },
    isValid: isSatisfied,
    generatedAt: new Date().toISOString()
  };
}
