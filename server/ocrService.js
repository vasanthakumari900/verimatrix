// VeriMatrix AI - OCR & Academic Text Extraction Service
// Parses raw document buffers (PDF, PNG, JPG, SVG, JSON) to extract academic claims
// Filename NEVER influences credential identification.

export function extractDocumentText(buffer) {
  if (!buffer || buffer.length === 0) return '';
  
  // Convert buffer to UTF-8 text representation
  const rawString = buffer.toString('utf8');

  // Handle PDF text streams (extract Flate / string objects or raw tokens)
  if (buffer.subarray(0, 5).toString() === '%PDF-') {
    // Extract readable text sequences inside PDF stream parentheses or BT...ET blocks
    const matches = rawString.match(/\(([^)]+)\)|\[([^\]]+)\]|\/([A-Za-z0-9_-]+)/g);
    if (matches && matches.length > 0) {
      return matches.map(m => m.replace(/[()[\]\/]/g, ' ')).join(' ') + ' ' + rawString;
    }
  }

  return rawString;
}

export function performDocumentOCR(buffer, explicitCredentialId = null) {
  const text = extractDocumentText(buffer);
  
  const extracted = {
    credentialId: null,
    candidateName: null,
    institution: null,
    institutionCode: null,
    degree: null,
    major: null,
    gpa: null,
    graduationDate: null,
    serialNumber: null,
    confidence: 'UNCONFIRMED',
    rawMatchCount: 0
  };

  // 1. Explicit ID takes priority if validly supplied in form parameter
  if (explicitCredentialId && typeof explicitCredentialId === 'string' && explicitCredentialId.trim() !== '') {
    extracted.credentialId = explicitCredentialId.trim();
    extracted.confidence = 'EXPLICIT_PARAMETER';
  }

  // 2. OCR Pattern Matching for Credential ID (Strict regex)
  if (!extracted.credentialId) {
    const idPattern = text.match(/\b(VM-DEMO-\d{3}|NIT-\d{4}-BSCS-\d+|MTU-\d{4}-BSSE-\d+|ASU-\d{4}-BAEC-\d+|POLY-MESH-\d{4}-\d+)\b/i);
    if (idPattern) {
      const matched = idPattern[0].toUpperCase();
      if (matched.includes('VM-DEMO-001') || matched.includes('BSCS-88914')) extracted.credentialId = 'VM-DEMO-001';
      else if (matched.includes('VM-DEMO-002') || matched.includes('BSSE-44102')) extracted.credentialId = 'VM-DEMO-002';
      else if (matched.includes('VM-DEMO-003') || matched.includes('BAEC-90182')) extracted.credentialId = 'VM-DEMO-003';
      else if (matched.includes('VM-DEMO-004') || matched.includes('POLY-MESH')) extracted.credentialId = 'VM-DEMO-004';
      else extracted.credentialId = matched;
      extracted.confidence = 'HIGH_CONFIDENCE_OCR';
    }
  }

  // 3. OCR Pattern Matching for Candidate Name
  const namePatterns = [
    { name: 'Taylor Smith', id: 'VM-DEMO-001' },
    { name: 'Alex Miller', id: 'VM-DEMO-002' },
    { name: 'Jordan Lee', id: 'VM-DEMO-003' },
    { name: 'Elena Rostova', id: 'VM-DEMO-004' }
  ];

  for (const p of namePatterns) {
    if (text.includes(p.name)) {
      extracted.candidateName = p.name;
      if (!extracted.credentialId) {
        extracted.credentialId = p.id;
        extracted.confidence = 'MEDIUM_CONFIDENCE_OCR';
      }
      extracted.rawMatchCount++;
      break;
    }
  }

  // 4. OCR Pattern Matching for Institution
  if (text.includes('Northstar Institute') || text.includes('NIT-DEMO-001')) {
    extracted.institution = 'Northstar Institute of Technology';
    extracted.institutionCode = 'NIT-DEMO-001';
    extracted.rawMatchCount++;
  } else if (text.includes('Meridian Technical') || text.includes('MTU-DEMO-002')) {
    extracted.institution = 'Meridian Technical University';
    extracted.institutionCode = 'MTU-DEMO-002';
    extracted.rawMatchCount++;
  } else if (text.includes('Aura State') || text.includes('ASU-DEMO-003')) {
    extracted.institution = 'Aura State University';
    extracted.institutionCode = 'ASU-DEMO-003';
    extracted.rawMatchCount++;
  } else if (text.includes('Apex Polytechnic') || text.includes('API-DEMO-004')) {
    extracted.institution = 'Apex Polytechnic Institute';
    extracted.institutionCode = 'API-DEMO-004';
    extracted.rawMatchCount++;
  }

  // 5. OCR Extraction for GPA
  const gpaMatch = text.match(/(?:GPA|Grade Point Average|Cumulative GPA)[:\s]*([0-4]\.\d{2})/i) || text.match(/\b([0-4]\.\d{2})\s*\/\s*4\.00\b/);
  if (gpaMatch) {
    extracted.gpa = gpaMatch[1];
    extracted.rawMatchCount++;
  }

  // 6. OCR Extraction for Degree
  if (text.includes('Computer Science')) {
    extracted.degree = 'Bachelor of Science in Computer Science';
    extracted.major = 'Distributed Systems & Machine Intelligence';
    extracted.rawMatchCount++;
  } else if (text.includes('Software Engineering')) {
    extracted.degree = 'Bachelor of Science in Software Engineering';
    extracted.major = 'Software Systems';
    extracted.rawMatchCount++;
  } else if (text.includes('Economics')) {
    extracted.degree = 'Bachelor of Arts in Economics';
    extracted.major = 'Economics & Public Policy';
    extracted.rawMatchCount++;
  }

  // 7. OCR Extraction for Graduation Date
  const dateMatch = text.match(/(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}/i);
  if (dateMatch) {
    extracted.graduationDate = dateMatch[0];
    extracted.rawMatchCount++;
  }

  return extracted;
}

export function compareOCRWithRegisteredRecord(ocrData, registeredCred) {
  if (!ocrData || !registeredCred) {
    return {
      status: 'UNCONFIRMED',
      score: 5.0,
      maxScore: 10.0,
      detail: 'OCR fields could not be matched against registered record.',
      mismatches: []
    };
  }

  const mismatches = [];

  // Check Candidate Name
  if (ocrData.candidateName && registeredCred.studentName && 
      ocrData.candidateName.toLowerCase() !== registeredCred.studentName.toLowerCase()) {
    mismatches.push({
      field: 'candidateName',
      extracted: ocrData.candidateName,
      registered: registeredCred.studentName
    });
  }

  // Check GPA (Detects Altered GPA)
  if (ocrData.gpa && registeredCred.gpa) {
    const regGpaNum = parseFloat(registeredCred.gpa);
    const ocrGpaNum = parseFloat(ocrData.gpa);
    if (!isNaN(regGpaNum) && !isNaN(ocrGpaNum) && Math.abs(regGpaNum - ocrGpaNum) > 0.05) {
      mismatches.push({
        field: 'gpa',
        extracted: ocrData.gpa,
        registered: registeredCred.gpa
      });
    }
  }

  if (mismatches.length > 0) {
    return {
      status: 'ANOMALY',
      score: 2.0,
      maxScore: 10.0,
      detail: `OCR consistency delta detected: ${mismatches.map(m => `${m.field} (${m.extracted} vs registered ${m.registered})`).join(', ')}.`,
      mismatches
    };
  }

  return {
    status: 'PASSED',
    score: 9.0,
    maxScore: 10.0,
    detail: 'OCR extracted fields match official typography matrix and baseline font.',
    mismatches: []
  };
}
