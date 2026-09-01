// VeriMatrix AI - Database Seeder & Fictional Demonstration Dataset
import { 
  sha256, 
  generateEd25519KeyPair, 
  signWithEd25519, 
  buildMerkleTree, 
  getMerkleProof 
} from './cryptoService.js';

// Pre-generate cryptographic keypairs for demonstration institutions
const northstarKeys = generateEd25519KeyPair();
const meridianKeys = generateEd25519KeyPair();
const auraKeys = generateEd25519KeyPair();
const apexKeys = generateEd25519KeyPair();
const grandviewKeys = generateEd25519KeyPair();

export const INSTITUTIONS = [
  {
    id: 'inst-northstar',
    institutionCode: 'NIT-DEMO-001',
    name: 'Northstar Institute of Technology',
    shortName: 'Northstar Tech',
    country: 'United States',
    accreditationBody: 'Academic Commission (Demonstration Registry)',
    didUri: 'did:verimatrix:inst:northstar:0x892aF71B39a0',
    publicKey: northstarKeys.publicKeyHex,
    publicKeyPem: northstarKeys.publicKeyPem,
    privateKeyPem: northstarKeys.privateKeyPem,
    reputationScore: 99.8,
    activeCredentials: 42050,
    logo: 'NIT',
    isActive: true
  },
  {
    id: 'inst-meridian',
    institutionCode: 'MTU-DEMO-002',
    name: 'Meridian Technical University',
    shortName: 'Meridian Tech',
    country: 'United States',
    accreditationBody: 'Collegiate Trust Board (Demonstration Registry)',
    didUri: 'did:verimatrix:inst:meridian:0x34Bc91F02189',
    publicKey: meridianKeys.publicKeyHex,
    publicKeyPem: meridianKeys.publicKeyPem,
    privateKeyPem: meridianKeys.privateKeyPem,
    reputationScore: 99.6,
    activeCredentials: 28900,
    logo: 'MTU',
    isActive: true
  },
  {
    id: 'inst-aura',
    institutionCode: 'ASU-DEMO-003',
    name: 'Aura State University',
    shortName: 'Aura State',
    country: 'United Kingdom',
    accreditationBody: 'Higher Education Authority (Demonstration Registry)',
    didUri: 'did:verimatrix:inst:aura:0x98Fc42E11928',
    publicKey: auraKeys.publicKeyHex,
    publicKeyPem: auraKeys.publicKeyPem,
    privateKeyPem: auraKeys.privateKeyPem,
    reputationScore: 99.9,
    activeCredentials: 98400,
    logo: 'ASU',
    isActive: true
  },
  {
    id: 'inst-apex',
    institutionCode: 'API-DEMO-004',
    name: 'Apex Polytechnic Institute',
    shortName: 'Apex Polytech',
    country: 'Switzerland',
    accreditationBody: 'National Accreditation Board (Demonstration Registry)',
    didUri: 'did:verimatrix:inst:apex:0x41De88B33771',
    publicKey: apexKeys.publicKeyHex,
    publicKeyPem: apexKeys.publicKeyPem,
    privateKeyPem: apexKeys.privateKeyPem,
    reputationScore: 99.7,
    activeCredentials: 39400,
    logo: 'API',
    isActive: true
  },
  {
    id: 'inst-grandview',
    institutionCode: 'GVU-DEMO-005',
    name: 'Grandview University',
    shortName: 'Grandview',
    country: 'India',
    accreditationBody: 'National Council for Education (Demonstration Registry)',
    didUri: 'did:verimatrix:inst:grandview:0x22Ee77A55109',
    publicKey: grandviewKeys.publicKeyHex,
    publicKeyPem: grandviewKeys.publicKeyPem,
    privateKeyPem: grandviewKeys.privateKeyPem,
    reputationScore: 99.1,
    activeCredentials: 52000,
    logo: 'GVU',
    isActive: true
  }
];

export const USERS = [
  {
    id: 'user-taylor',
    name: 'Taylor Smith',
    email: 'taylor.smith@example.edu',
    role: 'STUDENT',
    didUri: 'did:verimatrix:student:0x9482AcF17b'
  },
  {
    id: 'user-alex',
    name: 'Alex Miller',
    email: 'alex.miller@example.edu',
    role: 'STUDENT',
    didUri: 'did:verimatrix:student:0x3819F9a21e'
  },
  {
    id: 'user-jordan',
    name: 'Jordan Lee',
    email: 'jordan.lee@example.edu',
    role: 'STUDENT',
    didUri: 'did:verimatrix:student:0x7721Bb4821'
  },
  {
    id: 'user-elena',
    name: 'Elena Rostova',
    email: 'elena.rostova@example.edu',
    role: 'STUDENT',
    didUri: 'did:verimatrix:student:0x1928AaF990'
  }
];

export function initializeSeedCredentials() {
  // 1. Taylor Smith (Northstar) - Genuine Authentic
  const taylorPayloadObj = {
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
  const taylorCanonicalStr = JSON.stringify(taylorPayloadObj);
  const taylorCanonicalHash = sha256(taylorCanonicalStr);
  const taylorSignature = signWithEd25519(taylorCanonicalStr, northstarKeys.privateKeyPem);
  
  const northstarCohortLeaves = [
    taylorCanonicalHash,
    sha256('NIT-2024-LEAF-002-SophiaPatel'),
    sha256('NIT-2024-LEAF-003-LiamChen'),
    sha256('NIT-2024-LEAF-004-CarlosMendez')
  ];
  const northstarTree = buildMerkleTree(northstarCohortLeaves);
  const taylorMerkleProof = getMerkleProof(northstarTree.levels, 0);

  // 2. Alex Miller (Meridian) - Forged GPA
  const alexRegisteredPayloadObj = {
    credentialId: 'VM-DEMO-002',
    studentName: 'Alex Miller',
    studentDid: 'did:verimatrix:student:0x3819F9a21e',
    institutionCode: 'MTU-DEMO-002',
    degreeTitle: 'Bachelor of Science in Software Engineering',
    major: 'Software Systems',
    gpa: '2.45 / 4.00',
    graduationDate: 'June 15, 2023',
    serialNumber: 'MTU-2023-BSSE-44102'
  };
  const alexCanonicalStr = JSON.stringify(alexRegisteredPayloadObj);
  const alexRegisteredHash = sha256(alexCanonicalStr);
  const alexValidSignature = signWithEd25519(alexCanonicalStr, meridianKeys.privateKeyPem);

  const meridianCohortLeaves = [
    alexRegisteredHash,
    sha256('MTU-2023-LEAF-002-SarahJenkins'),
    sha256('MTU-2023-LEAF-003-DavidKim'),
    sha256('MTU-2023-LEAF-004-MayaLin')
  ];
  const meridianTree = buildMerkleTree(meridianCohortLeaves);
  const alexMerkleProof = getMerkleProof(meridianTree.levels, 0);

  // 3. Jordan Lee (Aura State) - Revoked
  const jordanPayloadObj = {
    credentialId: 'VM-DEMO-003',
    studentName: 'Jordan Lee',
    studentDid: 'did:verimatrix:student:0x7721Bb4821',
    institutionCode: 'ASU-DEMO-003',
    degreeTitle: 'Bachelor of Arts in Economics',
    major: 'Economics & Public Policy',
    gpa: 'First Class Honours',
    graduationDate: 'July 10, 2022',
    serialNumber: 'ASU-2022-BAEC-90182'
  };
  const jordanCanonicalStr = JSON.stringify(jordanPayloadObj);
  const jordanCanonicalHash = sha256(jordanCanonicalStr);
  const jordanSignature = signWithEd25519(jordanCanonicalStr, auraKeys.privateKeyPem);

  const auraCohortLeaves = [
    jordanCanonicalHash,
    sha256('ASU-2022-LEAF-002-OliverTwist'),
    sha256('ASU-2022-LEAF-003-EmmaWatson')
  ];
  const auraTree = buildMerkleTree(auraCohortLeaves);
  const jordanMerkleProof = getMerkleProof(auraTree.levels, 0);

  // 4. Elena Rostova (Multi-Institution Passport)
  const elenaPayloadObj = {
    credentialId: 'VM-DEMO-004',
    studentName: 'Elena Rostova',
    studentDid: 'did:verimatrix:student:0x1928AaF990',
    institutionCode: 'MULTI-MERIDIAN-NORTHSTAR-APEX',
    degreeTitle: 'Poly-Accredited Dual Specialization',
    major: 'Computer Science & Machine Intelligence',
    gpa: '3.91 / 4.00',
    graduationDate: 'August 2024',
    serialNumber: 'POLY-MESH-2024-9981'
  };
  const elenaCanonicalStr = JSON.stringify(elenaPayloadObj);
  const elenaCanonicalHash = sha256(elenaCanonicalStr);
  const elenaTree = buildMerkleTree([elenaCanonicalHash, sha256('POLY-LEAF-2')]);
  const elenaMerkleProof = getMerkleProof(elenaTree.levels, 0);

  // Registered Document Fingerprints (SHA-256 of official document byte stream)
  const taylorDocumentHash = sha256(`OFFICIAL_DOCUMENT_BUFFER_NIT_2024_TAYLOR_SMITH_VM-DEMO-001`);
  const alexDocumentHash = sha256(`OFFICIAL_DOCUMENT_BUFFER_MTU_2023_ALEX_MILLER_VM-DEMO-002`);
  const jordanDocumentHash = sha256(`OFFICIAL_DOCUMENT_BUFFER_ASU_2022_JORDAN_LEE_VM-DEMO-003`);
  const elenaDocumentHash = sha256(`OFFICIAL_DOCUMENT_BUFFER_POLY_2024_ELENA_ROSTOVA_VM-DEMO-004`);

  return [
    {
      id: 'cred-taylor',
      credentialId: 'VM-DEMO-001',
      studentId: 'user-taylor',
      studentName: 'Taylor Smith',
      studentDid: 'did:verimatrix:student:0x9482AcF17b',
      institutionId: 'inst-northstar',
      institution: 'Northstar Institute of Technology',
      institutionCode: 'NIT-DEMO-001',
      degree: 'Bachelor of Science in Computer Science',
      degreeTitle: 'Bachelor of Science in Computer Science',
      major: 'Distributed Systems & Machine Intelligence',
      graduationDate: 'May 28, 2024',
      gpa: '3.82 / 4.00',
      honors: 'Summa Cum Laude',
      serialNumber: 'NIT-2024-BSCS-88914',
      canonicalHash: taylorCanonicalHash,
      documentHash: taylorDocumentHash,
      merkleRoot: northstarTree.root,
      merkleProof: taylorMerkleProof,
      ipfsCid: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi',
      digitalSignature: taylorSignature,
      status: 'VERIFIED',
      isTampered: false,
      isRevoked: false,
      isUnaccredited: false,
      tamperDetails: null,
      zkEligible: true,
      evidence: {
        cryptoMatch: 'MATCH: SHA-256 hash matched registered Merkle tree leaf',
        signature: 'VALID: Ed25519 digital signature verified against Northstar public key',
        merkleProof: 'VALID: Merkle branch inclusion proof validated against root commitment',
        issuerRecord: 'ACTIVE: Issuer registrar record found and active',
        revocation: 'ACTIVE: Revocation status: ACTIVE (No revocation events)',
        forensics: 'CLEAN: Error Level Analysis detected uniform compression with no anomalies'
      },
      courses: [
        { code: 'CS-401', name: 'Distributed Systems', grade: 'A', credits: 4 },
        { code: 'CS-452', name: 'Computer Systems Security', grade: 'A+', credits: 4 },
        { code: 'CS-480', name: 'Machine Learning Foundations', grade: 'A', credits: 4 },
        { code: 'CS-490', name: 'Applied Cryptography & Privacy', grade: 'A+', credits: 4 }
      ]
    },
    {
      id: 'cred-alex',
      credentialId: 'VM-DEMO-002',
      studentId: 'user-alex',
      studentName: 'Alex Miller',
      studentDid: 'did:verimatrix:student:0x3819F9a21e',
      institutionId: 'inst-meridian',
      institution: 'Meridian Technical University',
      institutionCode: 'MTU-DEMO-002',
      degree: 'Bachelor of Science in Software Engineering',
      degreeTitle: 'Bachelor of Science in Software Engineering',
      major: 'Software Systems',
      graduationDate: 'June 15, 2023',
      gpa: '3.92 / 4.00 (Altered in PDF)',
      originalGpa: '2.45 / 4.00',
      honors: 'Departmental Honors (Fabricated)',
      serialNumber: 'MTU-2023-BSSE-44102',
      canonicalHash: alexRegisteredHash,
      documentHash: alexDocumentHash,
      merkleRoot: meridianTree.root,
      merkleProof: alexMerkleProof,
      ipfsCid: 'bafybeicgdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzzz',
      digitalSignature: alexValidSignature,
      status: 'SUSPICIOUS',
      isTampered: true,
      isRevoked: false,
      isUnaccredited: false,
      tamperDetails: {
        region: 'Cumulative GPA field [X: 420, Y: 398, W: 180, H: 45]',
        signal: 'Compression Quantization Inconsistency (Error Level Analysis)',
        risk: 'HIGH',
        tag: 'DEMONSTRATION TEST VECTOR',
        evidence: 'This region differs from surrounding document compression. The digits "3.92" were overlaid on registered value "2.45" with font kerning delta.'
      },
      evidence: {
        cryptoMatch: 'MISMATCH: Document SHA-256 hash mismatch against Meridian root',
        signature: 'INVALID: Digital signature validation failed for altered payload',
        merkleProof: 'INVALID: Merkle proof path invalid for modified grade leaf',
        issuerRecord: 'CONFLICT: Registered issuer record found with conflicting GPA (2.45)',
        revocation: 'ACTIVE: Record not formally revoked (tampered prior to submission)',
        forensics: 'ANOMALY: ELA detected severe compression anomaly in GPA coordinate bounding box'
      },
      courses: [
        { code: 'SE-101', name: 'Programming Abstractions', grade: 'C+', credits: 4 },
        { code: 'SE-201', name: 'Computer Organization', grade: 'C', credits: 4 },
        { code: 'SE-310', name: 'Operating Systems Principles', grade: 'B-', credits: 4 },
        { code: 'SE-340', name: 'Design & Analysis of Algorithms', grade: 'D+', credits: 4 }
      ]
    },
    {
      id: 'cred-jordan',
      credentialId: 'VM-DEMO-003',
      studentId: 'user-jordan',
      studentName: 'Jordan Lee',
      studentDid: 'did:verimatrix:student:0x7721Bb4821',
      institutionId: 'inst-aura',
      institution: 'Aura State University',
      institutionCode: 'ASU-DEMO-003',
      degree: 'Bachelor of Arts in Economics',
      degreeTitle: 'Bachelor of Arts in Economics',
      major: 'Economics & Public Policy',
      graduationDate: 'July 10, 2022',
      gpa: 'First Class Honours (Revoked)',
      honors: 'Revoked by Disciplinary Board',
      serialNumber: 'ASU-2022-BAEC-90182',
      canonicalHash: jordanCanonicalHash,
      documentHash: jordanDocumentHash,
      merkleRoot: auraTree.root,
      merkleProof: jordanMerkleProof,
      ipfsCid: 'bafybeihgdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fb123',
      digitalSignature: jordanSignature,
      status: 'REVOKED',
      isTampered: false,
      isRevoked: true,
      isUnaccredited: false,
      revocationDetails: {
        revocationDate: 'November 14, 2024',
        reason: 'Post-graduation disciplinary inquiry confirmed thesis plagiarism (Case Ref #ASU-DISC-2024-88). Credential formally nullified by registrar.',
        revokedBy: 'Office of the Aura State Registrar'
      },
      evidence: {
        cryptoMatch: 'MATCH: SHA-256 credential hash matched historical issuance leaf',
        signature: 'HISTORICAL: Original institutional signature was valid at issuance',
        merkleProof: 'VALID: Historical Merkle inclusion validated',
        issuerRecord: 'CONFIRMED: Issuer confirmed',
        revocation: 'REVOKED: REVOCATION RECORD FOUND: Credential nullified by registrar',
        forensics: 'CLEAN: Document image has no visual tampering (revoked administratively)'
      },
      courses: [
        { code: 'ECON-101', name: 'Microeconomic Analysis', grade: 'A', credits: 4 },
        { code: 'ECON-201', name: 'Macroeconomic Theory', grade: 'A', credits: 4 }
      ]
    },
    {
      id: 'cred-elena',
      credentialId: 'VM-DEMO-004',
      studentId: 'user-elena',
      studentName: 'Elena Rostova',
      studentDid: 'did:verimatrix:student:0x1928AaF990',
      institutionId: 'inst-meridian',
      institution: 'Multi-Institutional Trust Mesh',
      institutionCode: 'MULTI-MERIDIAN-NORTHSTAR-APEX',
      degree: 'Poly-Accredited Dual Specialization',
      degreeTitle: 'Poly-Accredited Dual Specialization',
      major: 'Computer Science & Machine Intelligence',
      graduationDate: 'August 2024',
      gpa: '3.91 / 4.00',
      gpaLabel: '3.91 / 4.00 (Weighted Aggregate)',
      honors: 'Inter-University Scholar',
      serialNumber: 'POLY-MESH-2024-9981',
      canonicalHash: elenaCanonicalHash,
      documentHash: elenaDocumentHash,
      merkleRoot: elenaTree.root,
      merkleProof: elenaMerkleProof,
      ipfsCid: 'bafybeimulti5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fb999',
      digitalSignature: signWithEd25519(elenaCanonicalStr, meridianKeys.privateKeyPem),
      status: 'VERIFIED',
      isTampered: false,
      isRevoked: false,
      isUnaccredited: false,
      isMultiInstitution: true,
      institutionRecords: [
        { name: 'Meridian Technical University', credits: 60, status: 'Verified on Ledger', period: '2020 - 2022' },
        { name: 'Northstar Institute of Technology', credits: 30, status: 'Verified on Ledger', period: '2022 - 2023' },
        { name: 'Apex Polytechnic Institute', credits: 30, status: 'Verified on Ledger', period: '2023 - 2024' }
      ],
      evidence: {
        cryptoMatch: 'MATCH: Multi-institution cross-bridge Merkle roots confirmed',
        signature: 'VALID: All 3 institutional registrar signatures verified',
        merkleProof: 'VALID: Cross-institution prerequisite reconciliation passed',
        issuerRecord: 'ACTIVE: All 3 issuers recognized in registry dataset',
        revocation: 'ACTIVE: Zero revocation events across all 3 institutions',
        forensics: 'CLEAN: Clean document integrity across combined transcript records'
      },
      courses: [
        { code: 'MTU-CS106', name: 'Data Structures', grade: 'A', credits: 4 },
        { code: 'NIT-CS480', name: 'Artificial Intelligence', grade: 'A+', credits: 4 },
        { code: 'API-CS520', name: 'Applied Cryptography', grade: 'A+', credits: 4 }
      ]
    }
  ];
}

export const INITIAL_TRANSFER_EVALUATIONS = [
  {
    id: 'eval-1',
    studentName: 'Elena Rostova',
    sourceInstitution: 'Meridian Technical University',
    sourceInstitutionId: 'inst-meridian',
    targetInstitution: 'Northstar Institute of Technology',
    targetInstitutionId: 'inst-northstar',
    sourceCourse: 'CS-106B: Programming Abstractions',
    sourceCredits: 4,
    targetCourse: 'CS-401: Distributed & System Structures',
    targetCredits: 4,
    syllabusMatchPercentage: 96,
    status: 'ACCEPTED',
    reason: 'Curriculum mapping verified: covers recursion, abstract data types, graph traversal, and asymptotic complexity with identical lab rigor.'
  },
  {
    id: 'eval-2',
    studentName: 'David Chen',
    sourceInstitution: 'Apex Polytechnic Institute',
    sourceInstitutionId: 'inst-apex',
    targetInstitution: 'Northstar Institute of Technology',
    targetInstitutionId: 'inst-northstar',
    sourceCourse: '252-0026: Algorithms and Data Structures',
    sourceCredits: 6,
    targetCourse: 'CS-402: Algorithms',
    targetCredits: 4,
    syllabusMatchPercentage: 94,
    status: 'ACCEPTED_CONVERTED',
    reason: 'ECTS to US Semester credit conversion applied (6.0 ECTS converted to 4.0 US Credits). Algorithmic syllabus meets prerequisite requirements.'
  },
  {
    id: 'eval-3',
    studentName: 'Jordan Lee',
    sourceInstitution: 'Community College',
    sourceInstitutionId: 'inst-meridian',
    targetInstitution: 'Aura State University',
    targetInstitutionId: 'inst-aura',
    sourceCourse: 'MATH-101: Basic Algebra',
    sourceCredits: 3,
    targetCourse: 'MATH-201: Real Analysis & Quantitative Methods',
    targetCredits: 4,
    syllabusMatchPercentage: 42,
    status: 'REJECTED_PREREQUISITE_MISMATCH',
    reason: 'Insufficient syllabus overlap (42% match). Real Analysis requires advanced calculus and mathematical proofs not covered in introductory algebra.'
  },
  {
    id: 'eval-4',
    studentName: 'Sarah Jenkins',
    sourceInstitution: 'Grandview University',
    sourceInstitutionId: 'inst-grandview',
    targetInstitution: 'Meridian Technical University',
    targetInstitutionId: 'inst-meridian',
    sourceCourse: 'CS-111: Intro to Computer Science',
    sourceCredits: 4,
    targetCourse: 'CS-106A: Programming Methodology',
    targetCredits: 4,
    syllabusMatchPercentage: 91,
    status: 'DUPLICATE_CREDIT',
    reason: 'Credit rejected: Candidate already received 4.0 transfer credits fulfilling this exact graduation requirement in Fall 2021.'
  }
];
