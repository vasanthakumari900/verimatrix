// VeriMatrix AI - Server Cryptographic Service
import crypto from 'node:crypto';

export function sha256(data) {
  const payload = typeof data === 'string' ? data : Buffer.isBuffer(data) ? data : JSON.stringify(data);
  const hash = crypto.createHash('sha256').update(payload).digest('hex');
  return '0x' + hash;
}

export function getCanonicalCredentialPayload(credential) {
  return JSON.stringify({
    credentialId: credential.credentialId,
    studentName: credential.studentName,
    studentDid: credential.studentDid,
    institutionCode: credential.institutionCode,
    degreeTitle: credential.degreeTitle || credential.degree,
    major: credential.major,
    gpa: credential.gpa,
    graduationDate: credential.graduationDate,
    serialNumber: credential.serialNumber
  });
}

export function generateEd25519KeyPair() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519', {
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });

  const pubKeyDer = crypto.createPublicKey(publicKey).export({ type: 'spki', format: 'der' });
  const rawPubKeyHex = pubKeyDer.subarray(pubKeyDer.length - 32).toString('hex');

  return {
    publicKeyPem: publicKey,
    privateKeyPem: privateKey,
    publicKeyHex: 'ed25519:' + rawPubKeyHex
  };
}

export function signWithEd25519(payloadString, privateKeyPem) {
  const buffer = Buffer.from(payloadString, 'utf8');
  const signatureBuffer = crypto.sign(null, buffer, privateKeyPem);
  return signatureBuffer.toString('hex');
}

export function verifyEd25519Signature(payloadString, signatureHex, publicKeyPem) {
  try {
    const buffer = Buffer.from(payloadString, 'utf8');
    const signatureBuffer = Buffer.from(signatureHex, 'hex');
    return crypto.verify(null, buffer, publicKeyPem, signatureBuffer);
  } catch (err) {
    return false;
  }
}

export function buildMerkleTree(items) {
  if (!items || items.length === 0) {
    return {
      root: '0x0000000000000000000000000000000000000000000000000000000000000000',
      leaves: [],
      levels: []
    };
  }

  let currentLevel = items.map(item => (typeof item === 'string' && item.startsWith('0x') && item.length === 66) ? item : sha256(item));
  const levels = [currentLevel];

  while (currentLevel.length > 1) {
    const nextLevel = [];
    for (let i = 0; i < currentLevel.length; i += 2) {
      if (i + 1 < currentLevel.length) {
        const combined = sha256(currentLevel[i] + currentLevel[i + 1]);
        nextLevel.push(combined);
      } else {
        const combined = sha256(currentLevel[i] + currentLevel[i]);
        nextLevel.push(combined);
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

export function getMerkleProof(levels, leafIndex) {
  if (!levels || levels.length === 0 || leafIndex < 0 || leafIndex >= levels[0].length) {
    return [];
  }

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

export function verifyMerkleProof(leafHash, proof, expectedRoot) {
  if (!leafHash || !proof || !expectedRoot) return false;
  let computedHash = leafHash;

  for (const step of proof) {
    if (step.position === 'left') {
      computedHash = sha256(step.hash + computedHash);
    } else {
      computedHash = sha256(computedHash + step.hash);
    }
  }

  return computedHash.toLowerCase() === expectedRoot.toLowerCase();
}
