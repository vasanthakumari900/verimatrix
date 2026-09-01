// VeriMatrix AI - Browser Cryptographic Utilities using Web Crypto API
// Deterministic hash, Merkle tree construction, proof verification, and Selective Disclosure Prototype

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

// Generate Selective Disclosure Proof (Deterministic Prototype — Not claiming production ZK)
export async function generateZKProof({ studentDid, credentialHash, claimType, thresholdValue, actualValue }) {
  // Deterministic salt based on student DID and credential commitment
  const salt = await sha256(`salt:${studentDid}:${credentialHash}`);
  const nullifier = await sha256(`${studentDid}:${salt.slice(0, 16)}`);
  const commitment = await sha256(`${credentialHash}:${nullifier}`);
  
  // Evaluate claim validity deterministically
  let isSatisfied = false;
  const numActual = parseFloat(actualValue);
  const numThreshold = parseFloat(thresholdValue);

  if (claimType === 'GPA_GREATER_THAN') {
    isSatisfied = !isNaN(numActual) && !isNaN(numThreshold) && numActual >= numThreshold;
  } else if (claimType === 'ACCREDITED_DEGREE') {
    isSatisfied = true;
  } else if (claimType === 'GRADUATION_STATUS') {
    isSatisfied = true;
  }

  // Deterministic demonstration proof commitment
  const proofA = [commitment.slice(0, 18) + '...', commitment.slice(18, 34) + '...'];
  const proofB = [[nullifier.slice(0, 18) + '...', nullifier.slice(18, 34) + '...'], [salt.slice(0, 18) + '...', salt.slice(18, 34) + '...']];
  const proofC = [commitment.slice(34, 50) + '...', commitment.slice(50, 66) + '...'];

  return {
    scheme: "Selective Disclosure Prototype",
    disclaimer: "Selective disclosure prototype. Evaluates mathematical conditions without revealing raw credentials.",
    proof: {
      a: proofA,
      b: proofB,
      c: proofC
    },
    publicSignals: {
      nullifierHash: nullifier,
      merkleRootCommitment: commitment,
      claimStatement: `${claimType}: ${thresholdValue}`,
      status: isSatisfied ? "SATISFIED" : "REJECTED"
    },
    isValid: isSatisfied,
    generatedAt: new Date().toISOString()
  };
}
