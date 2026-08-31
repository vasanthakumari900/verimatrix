// VeriMatrix AI - Demonstration Dataset & Test Vectors
// Note: All academic records, student identities, and institution names are fictional demonstration vectors.

export const REGISTERED_INSTITUTIONS = [
  {
    id: "inst-northstar",
    code: "NIT-DEMO-001",
    name: "Northstar Institute of Technology",
    shortName: "Northstar Tech",
    country: "United States",
    accreditation: "Academic Commission (Demonstration Registry)",
    did: "did:verimatrix:inst:northstar:0x892aF71B39a0",
    publicKey: "ed25519:9f8e7d6c5b4a3928172635441a2b3c4d5e6f7a8b",
    reputationScore: 99.8,
    activeCredentials: 42050,
    logo: "🏛️",
    verified: true,
    color: "from-blue-600 to-indigo-900"
  },
  {
    id: "inst-meridian",
    code: "MTU-DEMO-002",
    name: "Meridian Technical University",
    shortName: "Meridian Tech",
    country: "United States",
    accreditation: "Collegiate Trust Board (Demonstration Registry)",
    did: "did:verimatrix:inst:meridian:0x34Bc91F02189",
    publicKey: "ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b",
    reputationScore: 99.6,
    activeCredentials: 28900,
    logo: "🌲",
    verified: true,
    color: "from-red-700 to-red-950"
  },
  {
    id: "inst-aura",
    code: "ASU-DEMO-003",
    name: "Aura State University",
    shortName: "Aura State",
    country: "United Kingdom",
    accreditation: "Higher Education Authority (Demonstration Registry)",
    did: "did:verimatrix:inst:aura:0x98Fc42E11928",
    publicKey: "ed25519:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
    reputationScore: 99.9,
    activeCredentials: 98400,
    logo: "👑",
    verified: true,
    color: "from-blue-700 to-indigo-950"
  },
  {
    id: "inst-apex",
    code: "API-DEMO-004",
    name: "Apex Polytechnic Institute",
    shortName: "Apex Polytech",
    country: "Switzerland",
    accreditation: "National Accreditation Board (Demonstration Registry)",
    did: "did:verimatrix:inst:apex:0x41De88B33771",
    publicKey: "ed25519:5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
    reputationScore: 99.7,
    activeCredentials: 39400,
    logo: "🏔️",
    verified: true,
    color: "from-slate-700 to-slate-900"
  },
  {
    id: "inst-grandview",
    code: "GVU-DEMO-005",
    name: "Grandview University",
    shortName: "Grandview",
    country: "India",
    accreditation: "National Council for Education (Demonstration Registry)",
    did: "did:verimatrix:inst:grandview:0x22Ee77A55109",
    publicKey: "ed25519:7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f",
    reputationScore: 99.1,
    activeCredentials: 52000,
    logo: "🔬",
    verified: true,
    color: "from-emerald-700 to-teal-900"
  }
];

// Preconfigured Scenarios for Guided Demo (Deterministic Fictional Test Vectors)
export const TEST_SCENARIOS = [
  {
    id: "scenario-genuine",
    name: "1. Genuine Credential (Taylor Smith)",
    badge: "Verified Authentic",
    badgeType: "success",
    description: "Matches registered Merkle root, clean ELA compression profile, valid signature.",
    credentialId: "VM-DEMO-001",
    studentName: "Taylor Smith",
    studentDid: "did:verimatrix:student:0x9482AcF17b",
    institution: "Northstar Institute of Technology",
    institutionCode: "NIT-DEMO-001",
    degree: "Bachelor of Science in Computer Science",
    major: "Distributed Systems & Machine Intelligence",
    graduationDate: "May 28, 2024",
    gpa: "3.82 / 4.00",
    honors: "Summa Cum Laude",
    serialNumber: "NIT-2024-BSCS-88914",
    merkleRoot: "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
    ipfsCid: "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi",
    isTampered: false,
    isRevoked: false,
    isUnaccredited: false,
    tamperDetails: null,
    zkEligible: true,
    evidence: {
      cryptoMatch: "✓ SHA-256 hash matched registered Merkle tree leaf",
      signature: "✓ Ed25519 digital signature verified against Northstar public key",
      merkleProof: "✓ Merkle branch inclusion proof validated against root commitment",
      issuerRecord: "✓ Issuer registrar record found and active",
      revocation: "✓ Revocation status: ACTIVE (No revocation events)",
      forensics: "✓ Error Level Analysis detected uniform compression with no anomalies"
    },
    courses: [
      { code: "CS-401", name: "Distributed Systems", grade: "A", credits: 4 },
      { code: "CS-452", name: "Computer Systems Security", grade: "A+", credits: 4 },
      { code: "CS-480", name: "Machine Learning Foundations", grade: "A", credits: 4 },
      { code: "CS-490", name: "Applied Cryptography & Privacy", grade: "A+", credits: 4 }
    ]
  },
  {
    id: "scenario-forged",
    name: "2. Forged GPA (Alex Miller)",
    badge: "Suspicious / Altered",
    badgeType: "danger",
    description: "Visual editing detected in GPA region (3.92 vs registered 2.45). Hash mismatch.",
    credentialId: "VM-DEMO-002",
    studentName: "Alex Miller",
    studentDid: "did:verimatrix:student:0x3819F9a21e",
    institution: "Meridian Technical University",
    institutionCode: "MTU-DEMO-002",
    degree: "Bachelor of Science in Software Engineering",
    major: "Software Systems",
    graduationDate: "June 15, 2023",
    gpa: "3.92 / 4.00 (Altered in PDF)",
    originalGpa: "2.45 / 4.00",
    honors: "Departmental Honors (Fabricated)",
    serialNumber: "MTU-2023-BSSE-44102",
    merkleRoot: "0x3a99e34e34b12ef0d38b4f494911d234a1bc658992e105e49323fca85521b77a",
    ipfsCid: "bafybeicgdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzzz",
    isTampered: true,
    isRevoked: false,
    isUnaccredited: false,
    tamperDetails: {
      region: "Cumulative GPA field [X: 420, Y: 398, W: 180, H: 45]",
      signal: "Compression Quantization Inconsistency (Error Level Analysis)",
      risk: "HIGH",
      evidence: "This region differs from the surrounding document image characteristics. The digits '3.92' were overlaid on registered value '2.45' with mismatched font kerning."
    },
    evidence: {
      cryptoMatch: "✗ Document SHA-256 hash mismatch against Meridian root",
      signature: "✗ Digital signature validation failed for altered payload",
      merkleProof: "✗ Merkle proof path invalid for modified grade leaf",
      issuerRecord: "⚠ Registered issuer record found with conflicting GPA (2.45)",
      revocation: "✓ Record not formally revoked (tampered prior to submission)",
      forensics: "⚠ ELA detected severe compression anomaly in GPA coordinate bounding box"
    },
    courses: [
      { code: "SE-101", name: "Programming Abstractions", grade: "C+", credits: 4 },
      { code: "SE-201", name: "Computer Organization", grade: "C", credits: 4 },
      { code: "SE-310", name: "Operating Systems Principles", grade: "B-", credits: 4 },
      { code: "SE-340", name: "Design & Analysis of Algorithms", grade: "D+", credits: 4 }
    ]
  },
  {
    id: "scenario-revoked",
    name: "3. Revoked Credential (Jordan Lee)",
    badge: "Revoked by Registrar",
    badgeType: "warning",
    description: "Previously valid credential revoked by university registrar following disciplinary action.",
    credentialId: "VM-DEMO-003",
    studentName: "Jordan Lee",
    studentDid: "did:verimatrix:student:0x7721Bb4821",
    institution: "Aura State University",
    institutionCode: "ASU-DEMO-003",
    degree: "Bachelor of Arts in Economics",
    major: "Economics & Public Policy",
    graduationDate: "July 10, 2022",
    gpa: "First Class Honours (Revoked)",
    honors: "Revoked by Disciplinary Board",
    serialNumber: "ASU-2022-BAEC-90182",
    merkleRoot: "0x88bb4421aa00ff998811dd22cc33bb44aa556677889900aabbccddeeff001122",
    ipfsCid: "bafybeihgdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fb123",
    isTampered: false,
    isRevoked: true,
    isUnaccredited: false,
    revocationDetails: {
      revocationDate: "November 14, 2024",
      reason: "Post-graduation inquiry confirmed thesis plagiarism (Ref #ASU-DISC-2024-88). Credential formally nullified in registrar trust ledger.",
      revokedBy: "Office of the Aura State Registrar"
    },
    evidence: {
      cryptoMatch: "✓ SHA-256 credential hash matched historical issuance leaf",
      signature: "✓ Original institutional signature was valid at issuance",
      merkleProof: "✓ Historical Merkle inclusion validated",
      issuerRecord: "✓ Issuer confirmed",
      revocation: "✗ REVOCATION RECORD FOUND: Credential nullified by registrar",
      forensics: "✓ Document image has no visual tampering (revoked administratively)"
    },
    courses: [
      { code: "ECON-101", name: "Microeconomic Analysis", grade: "A", credits: 4 },
      { code: "ECON-201", name: "Macroeconomic Theory", grade: "A", credits: 4 }
    ]
  },
  {
    id: "scenario-poly-transfer",
    name: "4. Multi-Institution Passport (Elena)",
    badge: "Multi-Institution Mesh",
    badgeType: "mesh",
    description: "Verified academic history combining credits from Meridian Tech, Northstar Institute, and Apex Polytech.",
    credentialId: "VM-DEMO-004",
    studentName: "Elena Rostova",
    studentDid: "did:verimatrix:student:0x1928AaF990",
    institution: "Multi-Institutional Trust Mesh",
    institutionCode: "MULTI-MERIDIAN-NORTHSTAR-APEX",
    degree: "Poly-Accredited Dual Specialization",
    major: "Computer Science & Machine Intelligence",
    graduationDate: "August 2024",
    gpa: "3.91 / 4.00 (Weighted Aggregate)",
    honors: "Inter-University Scholar",
    serialNumber: "POLY-MESH-2024-9981",
    merkleRoot: "0x55aa33ff11bb22cc44dd66ee880011223344556677889900aabbccddeeff00aa",
    ipfsCid: "bafybeimulti5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fb999",
    isTampered: false,
    isRevoked: false,
    isUnaccredited: false,
    isMultiInstitution: true,
    institutionRecords: [
      { name: "Meridian Technical University", credits: 60, status: "Verified on Ledger", period: "2020 - 2022" },
      { name: "Northstar Institute of Technology", credits: 30, status: "Verified on Ledger", period: "2022 - 2023" },
      { name: "Apex Polytechnic Institute", credits: 30, status: "Verified on Ledger", period: "2023 - 2024" }
    ],
    evidence: {
      cryptoMatch: "✓ Multi-institution cross-bridge Merkle roots confirmed",
      signature: "✓ All 3 institutional registrar signatures verified",
      merkleProof: "✓ Cross-institution prerequisite reconciliation passed",
      issuerRecord: "✓ All 3 issuers recognized in registry dataset",
      revocation: "✓ Zero revocation events across all 3 institutions",
      forensics: "✓ Clean document integrity across combined transcript records"
    },
    courses: [
      { code: "MTU-CS106", name: "Data Structures", grade: "A", credits: 4 },
      { code: "NIT-CS480", name: "Artificial Intelligence", grade: "A+", credits: 4 },
      { code: "API-CS520", name: "Applied Cryptography", grade: "A+", credits: 4 }
    ]
  }
];

// Transfer Credit Evaluation Test Vectors
export const TRANSFER_CREDIT_EVALUATIONS = [
  {
    id: "eval-1",
    studentName: "Elena Rostova",
    sourceInstitution: "Meridian Technical University",
    targetInstitution: "Northstar Institute of Technology",
    sourceCourse: "CS-106B: Programming Abstractions",
    sourceCredits: 4,
    targetCourse: "CS-401: Distributed & System Structures",
    targetCredits: 4,
    syllabusMatchPercentage: 96,
    status: "ACCEPTED",
    badgeColor: "emerald",
    reason: "Curriculum mapping verified: covers recursion, abstract data types, graph traversal, and asymptotic complexity with identical lab rigor."
  },
  {
    id: "eval-2",
    studentName: "David Chen",
    sourceInstitution: "Apex Polytechnic Institute",
    targetInstitution: "Northstar Institute of Technology",
    sourceCourse: "252-0026: Algorithms and Data Structures",
    sourceCredits: 6, // ECTS
    targetCourse: "CS-402: Algorithms",
    targetCredits: 4, // US Semester
    syllabusMatchPercentage: 94,
    status: "ACCEPTED_CONVERTED",
    badgeColor: "cyan",
    reason: "ECTS to US Semester credit conversion applied (6.0 ECTS converted to 4.0 US Credits). Algorithmic syllabus meets prerequisite requirements."
  },
  {
    id: "eval-3",
    studentName: "Jordan Lee",
    sourceInstitution: "Community College",
    targetInstitution: "Aura State University",
    sourceCourse: "MATH-101: Basic Algebra",
    sourceCredits: 3,
    targetCourse: "MATH-201: Real Analysis & Quantitative Methods",
    targetCredits: 4,
    syllabusMatchPercentage: 42,
    status: "REJECTED_PREREQUISITE_MISMATCH",
    badgeColor: "rose",
    reason: "Insufficient syllabus overlap (42% match). Real Analysis requires advanced calculus and mathematical proofs not covered in introductory algebra."
  },
  {
    id: "eval-4",
    studentName: "Sarah Jenkins",
    sourceInstitution: "Grandview University",
    targetInstitution: "Meridian Technical University",
    sourceCourse: "CS-111: Intro to Computer Science",
    sourceCredits: 4,
    targetCourse: "CS-106A: Programming Methodology",
    targetCredits: 4,
    syllabusMatchPercentage: 91,
    status: "DUPLICATE_CREDIT",
    badgeColor: "amber",
    reason: "Credit rejected: Candidate already received 4.0 transfer credits fulfilling this exact graduation requirement in Fall 2021."
  }
];

// Recruiter Batch Pool (Fictional Candidates for Bulk Radar)
export const BATCH_CANDIDATES = [
  {
    id: "cand-1",
    name: "Taylor Smith",
    position: "Senior AI Systems Engineer",
    institution: "Northstar Institute of Tech",
    degree: "B.S. Computer Science",
    gpa: "3.82",
    status: "VERIFIED",
    score: 98.4,
    riskLevel: "LOW",
    anomalySummary: "All cryptographic and forensic checks passed. Merkle proof matches registrar root.",
    scenarioRef: "scenario-genuine"
  },
  {
    id: "cand-2",
    name: "Alex Miller",
    position: "Full Stack Engineer",
    institution: "Meridian Technical University",
    degree: "B.S. Software Engineering",
    gpa: "3.92 (Claimed)",
    status: "SUSPICIOUS",
    score: 18.2,
    riskLevel: "CRITICAL",
    anomalySummary: "Error Level Analysis detected GPA alteration from 2.45 to 3.92. Merkle hash mismatch.",
    scenarioRef: "scenario-forged"
  },
  {
    id: "cand-3",
    name: "Jordan Lee",
    position: "Quantitative Analyst",
    institution: "Aura State University",
    degree: "B.A. Economics",
    gpa: "First Class",
    status: "REVOKED",
    score: 0.0,
    riskLevel: "CRITICAL",
    anomalySummary: "Credential administratively revoked: Post-graduation inquiry confirmed plagiarism.",
    scenarioRef: "scenario-revoked"
  },
  {
    id: "cand-4",
    name: "Elena Rostova",
    position: "Staff Cryptographer",
    institution: "Meridian + Northstar + Apex",
    degree: "Poly-Accredited Dual M.S.",
    gpa: "3.91",
    status: "VERIFIED",
    score: 99.2,
    riskLevel: "LOW",
    anomalySummary: "Cross-institutional transfer reconciliation successful across all 3 campuses.",
    scenarioRef: "scenario-poly-transfer"
  },
  {
    id: "cand-5",
    name: "David Chen",
    position: "Distributed Systems Lead",
    institution: "Apex Polytechnic Institute",
    degree: "M.S. Data Science",
    gpa: "5.8 / 6.0",
    status: "VERIFIED",
    score: 97.6,
    riskLevel: "LOW",
    anomalySummary: "European ECTS digital signature and institutional seal verified against Swiss registry."
  },
  {
    id: "cand-6",
    name: "Samantha Wright",
    position: "Cybersecurity Analyst",
    institution: "Saint Jude Global University (Unregistered)",
    degree: "B.S. Cybersecurity",
    gpa: "4.00",
    status: "INVALID",
    score: 11.0,
    riskLevel: "HIGH",
    anomalySummary: "Issuing entity is not found in registered accreditation registries. Unrecognized signature."
  },
  {
    id: "cand-7",
    name: "Vikram Malhotra",
    position: "Machine Learning Engineer",
    institution: "Grandview University",
    degree: "B.Tech Computer Science",
    gpa: "9.4 / 10.0",
    status: "VERIFIED",
    score: 98.1,
    riskLevel: "LOW",
    anomalySummary: "Official Grandview registrar leaf commitment confirmed. Clean image forensics."
  },
  {
    id: "cand-8",
    name: "Chloe Dupont",
    position: "Product Designer",
    institution: "Northstar Institute of Tech",
    degree: "B.A. Cognitive Science",
    gpa: "3.78",
    status: "VERIFIED",
    score: 96.5,
    riskLevel: "LOW",
    anomalySummary: "Cryptographic hash verified against Northstar 2023 graduation Merkle tree."
  }
];

// Prototype Trust Ledger Events
export const PROTOTYPE_LEDGER_EVENTS = [
  {
    txHash: "0x892aF71B39a0...381",
    blockNumber: 18492015,
    institution: "Northstar Institute of Tech",
    action: "BATCH_ISSUE_CREDENTIALS",
    count: 450,
    merkleRoot: "0x7f83b1657ff1fc53...",
    timestamp: "2 mins ago",
    status: "CONFIRMED"
  },
  {
    txHash: "0x34Bc91F02189...881",
    blockNumber: 18492014,
    institution: "Meridian Technical University",
    action: "REGISTER_TRANSFER_CREDITS",
    count: 32,
    merkleRoot: "0x55aa33ff11bb22...",
    timestamp: "7 mins ago",
    status: "CONFIRMED"
  },
  {
    txHash: "0x98Fc42E11928...442",
    blockNumber: 18492012,
    institution: "Aura State University",
    action: "REVOCATION_RECORD_COMMITMENT",
    count: 1,
    merkleRoot: "0x88bb4421aa00ff...",
    timestamp: "19 mins ago",
    status: "CONFIRMED"
  },
  {
    txHash: "0x41De88B33771...109",
    blockNumber: 18492009,
    institution: "Apex Polytechnic Institute",
    action: "ZK_PROOF_VERIFICATION_EVENT",
    count: 120,
    merkleRoot: "0x11223344556677...",
    timestamp: "34 mins ago",
    status: "CONFIRMED"
  }
];

// In-App Judge FAQ (Top 7 Critical Questions & Grounded Answers)
export const JUDGE_FAQ_ITEMS = [
  {
    q: "Does Error Level Analysis (ELA) alone prove a certificate is fake?",
    a: "No. ELA is a perceptual forensic signal that identifies visual and compression-level anomalies in an image. VeriMatrix treats ELA as an investigative indicator and combines it with cryptographic SHA-256 Merkle proofs, digital signatures, and registrar revocation records before arriving at a final determination."
  },
  {
    q: "Is the ledger a live production blockchain?",
    a: "The current implementation is a demonstration trust ledger environment that maintains cryptographic Merkle root commitments. For production deployment, these commitments can be anchored to any distributed ledger or consortium network without architecture changes."
  },
  {
    q: "Is the Zero-Knowledge system production-ready?",
    a: "Selective disclosure is currently implemented as a demonstration prototype showing how condition claims (e.g. GPA ≥ 3.5) can be proven without disclosing private transcripts. Production deployment would use formally audited zero-knowledge circuits."
  },
  {
    q: "What happens if a credential is revoked after graduation?",
    a: "The credential's status immediately updates to REVOKED across the network through the institutional revocation registry, while preserving the historical timestamp and audit record."
  },
  {
    q: "What makes this different from simple QR code verification?",
    a: "A static QR code only links to a webpage, which fraudsters easily spoof using lookalike clone domains. VeriMatrix verifies the underlying cryptographic Merkle proof, institutional public keys, and document image forensics simultaneously."
  },
  {
    q: "Can this work across different universities?",
    a: "Yes. The Transfer Credit Bridge and Credential Passport are specifically designed around multi-institution interoperability, allowing coursework from multiple colleges to be evaluated, reconciled, and unified into one sovereign identity."
  },
  {
    q: "Is AI deciding whether the certificate is genuine?",
    a: "No. Deterministic cryptographic verification and registrar records establish the truth. The AI's role is strictly to analyze visual document forensics and explain the structured evidence in plain English."
  }
];
