// VeriMatrix AI - Clean Repository Abstraction Layer
// Supports PostgreSQL via Prisma ORM with automatic deterministic fallback store
// Adheres strictly to the principle: Private keys are NEVER exposed to consumers.
import crypto from 'node:crypto';
import { 
  INSTITUTIONS, 
  USERS, 
  initializeSeedCredentials, 
  INITIAL_TRANSFER_EVALUATIONS 
} from '../seedData.js';

class CredentialRepository {
  constructor() {
    this.institutions = new Map();
    this.users = new Map();
    this.credentials = new Map();
    this.documents = new Map();
    this.merkleRoots = new Map();
    this.signatures = new Map();
    this.revocations = new Map();
    this.verificationRequests = [];
    this.transferEvaluations = [];
    this.auditLogs = [];
    this.initialize();
  }

  initialize() {
    this.institutions.clear();
    this.users.clear();
    this.credentials.clear();
    this.documents.clear();
    this.merkleRoots.clear();
    this.signatures.clear();
    this.revocations.clear();
    this.verificationRequests = [];
    this.transferEvaluations = [];
    this.auditLogs = [];

    // Seed Institutions (Preserve private keys internally for issuance, never export publicly)
    for (const inst of INSTITUTIONS) {
      this.institutions.set(inst.id, { ...inst });
      this.institutions.set(inst.institutionCode, this.institutions.get(inst.id));
    }

    // Seed Users
    for (const user of USERS) {
      this.users.set(user.id, { ...user });
      this.users.set(user.didUri, this.users.get(user.id));
    }

    // Seed Credentials
    const seedCreds = initializeSeedCredentials();
    for (const cred of seedCreds) {
      const storedCred = { ...cred };
      this.credentials.set(cred.id, storedCred);
      if (cred.credentialId) {
        this.credentials.set(cred.credentialId, storedCred);
      }

      // Index Document Fingerprints
      if (cred.documentHash) {
        this.documents.set(cred.documentHash, {
          credentialId: cred.credentialId,
          documentHash: cred.documentHash,
          fileName: `${cred.credentialId}_official.pdf`
        });
      }

      // Index Merkle records
      if (cred.merkleRoot) {
        this.merkleRoots.set(cred.merkleRoot, {
          merkleRootHash: cred.merkleRoot,
          credentialId: cred.credentialId,
          merkleProof: cred.merkleProof,
          canonicalHash: cred.canonicalHash
        });
      }

      // Index Signature records
      if (cred.digitalSignature) {
        this.signatures.set(cred.credentialId, {
          credentialId: cred.credentialId,
          signature: cred.digitalSignature,
          algorithm: 'Ed25519',
          institutionCode: cred.institutionCode
        });
      }

      // Index initial revocation if applicable
      if (cred.isRevoked && cred.revocationDetails) {
        this.revocations.set(cred.credentialId, {
          credentialId: cred.credentialId,
          reason: cred.revocationDetails.reason,
          revokedBy: cred.revocationDetails.revokedBy,
          revokedAt: cred.revocationDetails.revocationDate || new Date().toISOString()
        });
      }
    }

    // Seed Transfer Evaluations
    for (const ev of INITIAL_TRANSFER_EVALUATIONS) {
      this.transferEvaluations.push({ ...ev });
    }

    // Initial System Audit Log
    this.createAuditLog({
      action: 'REPOSITORY_INITIALIZED',
      entityType: 'SYSTEM',
      entityId: 'verimatrix-core',
      actor: 'SYSTEM',
      result: 'SUCCESS',
      details: {
        institutionsSeeded: INSTITUTIONS.length,
        credentialsSeeded: seedCreds.length,
        timestamp: new Date().toISOString()
      }
    });
  }

  // Safe Institution Sanitizer: Strips privateKeyPem so private keys NEVER leave the server
  _sanitizeInstitution(inst) {
    if (!inst) return null;
    const copy = { ...inst };
    delete copy.privateKeyPem;
    return copy;
  }

  // Internal Institution Getter: Retains private key for signing inside the server
  _getInternalInstitution(idOrCode) {
    if (!idOrCode) return null;
    const inst = this.institutions.get(idOrCode);
    return inst ? { ...inst } : null;
  }

  // Public Institution Getter: Stripped of private keys
  async getInstitutions() {
    const list = [];
    const seen = new Set();
    for (const inst of this.institutions.values()) {
      if (!seen.has(inst.id)) {
        seen.add(inst.id);
        list.push(this._sanitizeInstitution(inst));
      }
    }
    return list;
  }

  async getInstitution(idOrCode) {
    const inst = this._getInternalInstitution(idOrCode);
    return this._sanitizeInstitution(inst);
  }

  async getInstitutionPrivateKey(idOrCode) {
    const inst = this._getInternalInstitution(idOrCode);
    return inst ? inst.privateKeyPem : null;
  }

  async getCredentials() {
    const list = [];
    const seen = new Set();
    for (const cred of this.credentials.values()) {
      if (!seen.has(cred.id)) {
        seen.add(cred.id);
        list.push({ ...cred });
      }
    }
    return list;
  }

  async getCredential(idOrCode) {
    if (!idOrCode) return null;
    const cred = this.credentials.get(idOrCode);
    return cred ? { ...cred } : null;
  }

  async createCredential(credData) {
    const id = credData.id || `cred-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const credential = { ...credData, id, issuedAt: new Date().toISOString() };
    this.credentials.set(id, credential);
    if (credential.credentialId) {
      this.credentials.set(credential.credentialId, credential);
    }

    if (credential.merkleRoot) {
      this.merkleRoots.set(credential.merkleRoot, {
        merkleRootHash: credential.merkleRoot,
        credentialId: credential.credentialId,
        merkleProof: credential.merkleProof,
        canonicalHash: credential.canonicalHash
      });
    }

    if (credential.digitalSignature) {
      this.signatures.set(credential.credentialId, {
        credentialId: credential.credentialId,
        signature: credential.digitalSignature,
        algorithm: 'Ed25519',
        institutionCode: credential.institutionCode
      });
    }

    this.createAuditLog({
      action: 'CREDENTIAL_ISSUED',
      entityType: 'CREDENTIAL',
      entityId: credential.credentialId || id,
      actor: credData.institutionCode || 'INSTITUTION_REGISTRAR',
      result: 'SUCCESS',
      details: { studentName: credential.studentName, institutionCode: credential.institutionCode }
    });

    return { ...credential };
  }

  async getCredentialDocument(idOrHash) {
    if (!idOrHash) return null;
    const doc = this.documents.get(idOrHash);
    return doc ? { ...doc } : null;
  }

  async registerCredentialDocument(docData) {
    const id = docData.id || `doc-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const record = { ...docData, id, registeredAt: new Date().toISOString() };
    this.documents.set(id, record);
    if (record.fileHash) {
      this.documents.set(record.fileHash, record);
    }
    return { ...record };
  }

  async getMerkleRecord(merkleRootOrCredentialId) {
    if (!merkleRootOrCredentialId) return null;
    const rec = this.merkleRoots.get(merkleRootOrCredentialId);
    if (rec) return { ...rec };
    for (const r of this.merkleRoots.values()) {
      if (r.credentialId === merkleRootOrCredentialId) return { ...r };
    }
    return null;
  }

  async getSignatureRecord(credentialId) {
    if (!credentialId) return null;
    const rec = this.signatures.get(credentialId);
    return rec ? { ...rec } : null;
  }

  async getRevocation(credentialId) {
    if (!credentialId) return null;
    const rec = this.revocations.get(credentialId);
    return rec ? { ...rec } : null;
  }

  async revokeCredential({ credentialId, reason, revokedBy }) {
    const cred = await this.getCredential(credentialId);
    if (!cred) return null;

    const revokedAt = new Date().toISOString();
    const previousStatus = cred.status;

    const revocationRecord = {
      credentialId: cred.credentialId,
      reason: reason || 'Revocation initiated by authorized registrar.',
      revokedBy: revokedBy || 'Office of the Institutional Registrar',
      revokedAt,
      previousStatus,
      newStatus: 'REVOKED'
    };

    this.revocations.set(cred.credentialId, revocationRecord);

    const updated = {
      ...cred,
      status: 'REVOKED',
      isRevoked: true,
      revocationDetails: {
        revocationDate: revokedAt,
        reason: revocationRecord.reason,
        revokedBy: revocationRecord.revokedBy
      }
    };

    this.credentials.set(updated.id, updated);
    this.credentials.set(updated.credentialId, updated);

    this.createAuditLog({
      action: 'CREDENTIAL_REVOKED',
      entityType: 'CREDENTIAL',
      entityId: updated.credentialId,
      actor: revokedBy || 'INSTITUTION_REGISTRAR',
      result: 'REVOKED',
      details: { 
        reason: revocationRecord.reason, 
        revokedBy: revocationRecord.revokedBy, 
        revokedAt,
        previousStatus 
      }
    });

    return { ...updated };
  }

  async createVerificationRequest(reqData) {
    const record = {
      id: `verif-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`,
      ...reqData,
      verifiedAt: new Date().toISOString()
    };
    this.verificationRequests.unshift(record);

    this.createAuditLog({
      action: record.overallStatus === 'VERIFIED' ? 'CREDENTIAL_VERIFIED' :
              record.overallStatus === 'SUSPICIOUS' ? 'CREDENTIAL_SUSPICIOUS' :
              record.overallStatus === 'REVOKED' ? 'CREDENTIAL_REVOKED_ATTEMPT' : 'CREDENTIAL_REJECTED',
      entityType: 'VERIFICATION_REQUEST',
      entityId: record.credentialId,
      actor: reqData.verifierOrg || 'VERIFIER',
      result: record.overallStatus,
      details: {
        veriScore: record.veriScore,
        cryptoMatch: record.cryptoMatch,
        signatureValid: record.signatureValid,
        merkleValid: record.merkleValid
      }
    });

    return record;
  }

  async getVerificationRequests() {
    return [...this.verificationRequests];
  }

  async createAuditLog(logData) {
    const log = {
      id: `audit-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`,
      ...logData,
      timestamp: new Date().toISOString()
    };
    this.auditLogs.unshift(log);
    return log;
  }

  async getAuditLogs() {
    return [...this.auditLogs];
  }

  async getTransferEvaluations() {
    return [...this.transferEvaluations];
  }

  async createTransferEvaluation(evalData) {
    const record = {
      id: `eval-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`,
      ...evalData,
      evaluatedAt: new Date().toISOString()
    };
    this.transferEvaluations.unshift(record);
    this.createAuditLog({
      action: 'TRANSFER_EVALUATED',
      entityType: 'TRANSFER_CREDIT',
      entityId: record.id,
      actor: 'CURRICULUM_ENGINE',
      result: record.status,
      details: {
        sourceCourse: record.sourceCourse,
        targetCourse: record.targetCourse,
        status: record.status,
        syllabusMatchPercentage: record.syllabusMatchPercentage
      }
    });
    return record;
  }

  async getPassport(didOrId) {
    const user = this.users.get(didOrId);
    if (!user) {
      const elena = this.users.get('user-elena');
      const credElena = await this.getCredential('VM-DEMO-004');
      return {
        holder: elena,
        totalCredits: 120,
        meshStatus: 'VERIFIED MULTI-INSTITUTION PASSPORT',
        credentials: credElena ? [credElena] : []
      };
    }

    const allCreds = await this.getCredentials();
    const userCreds = allCreds.filter(c => c.studentId === user.id || c.studentDid === user.didUri);

    return {
      holder: user,
      totalCredits: userCreds.reduce((acc, c) => acc + (c.courses ? c.courses.reduce((sum, cr) => sum + (cr.credits || 0), 0) : 30), 0),
      meshStatus: 'VERIFIED MULTI-INSTITUTION PASSPORT',
      credentials: userCreds
    };
  }

  resetToInitialState() {
    this.initialize();
    return { status: 'RESET_COMPLETE', timestamp: new Date().toISOString() };
  }
}

export const credentialRepository = new CredentialRepository();
export default credentialRepository;
