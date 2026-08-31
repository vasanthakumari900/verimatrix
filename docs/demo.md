# VeriMatrix AI — 2-Minute Hackathon Demonstration Script

## Overview
This walkthrough demonstrates the core functionality of VeriMatrix AI in under 2 minutes, highlighting the contrast between authentic credentials, visual forgery detection, administrative revocation, and multi-institution trust.

---

### Step 1: The Authentic Credential (`VM-DEMO-001` - Taylor Smith)
1. Navigate to the **Forensic Verifier** view.
2. Select **"1. Genuine Credential (Taylor Smith)"**.
3. **What to Observe**:
   - Status: `🟢 VERIFIED` with VeriScore: `97.4/100`.
   - The SHA-256 document hash matches the Merkle tree leaf node.
   - The Ed25519 digital signature is validated against Northstar Institute of Technology's public key.
   - The Error Level Analysis (ELA) heatmap is dark blue/slate, indicating uniform compression without tampering.
   - Click **"Export Audit PDF"** to generate an official verification report.

---

### Step 2: The Forged GPA Detection (`VM-DEMO-002` - Alex Miller)
1. Select **"2. Forged GPA (Alex Miller)"**.
2. **What to Observe**:
   - Status: `🔴 SUSPICIOUS` with VeriScore: `12.2/100`.
   - The SHA-256 hash comparison card displays `HASH MISMATCH`.
   - Switch to **"Forensic ELA View"** or **"Split Comparison"**.
   - Observe the neon red/orange bounding box at `[X: 420, Y: 398, W: 180, H: 45]`, identifying the altered GPA (3.92 overlaid on registered 2.45).
   - In the **OCR Grid**, observe the `KERNING DELTA` warning on the grade digits.

---

### Step 3: Administrative Revocation (`VM-DEMO-003` - Jordan Lee)
1. Select **"3. Revoked Degree (Jordan Lee)"**.
2. **What to Observe**:
   - Status: `⚫ REVOKED` with VeriScore: `0.0/100`.
   - The document itself is visually authentic, but the real-time registrar lookup identifies a disciplinary nullification on November 14, 2024.
   - The deterministic engine enforces a zero-trust override, completely nullifying the active score.

---

### Step 4: Multi-Institution Passport (`VM-DEMO-004` - Elena Rostova)
1. Navigate to the **Student Passport** tab.
2. Observe how qualifications from 3 different universities (Meridian, Northstar, Apex Polytech) are reconciled into a single W3C DID identity with 120 total credits.
3. Test the **Selective Disclosure Prototype** by adjusting the GPA threshold to verify eligibility without revealing transcript details.

---

### Step 5: Recruiter Bulk Radar & AI Copilot
1. Navigate to **Recruiter Radar** to view batch verification across applicant cohorts.
2. Open **VeriCopilot** to ask conversational questions about evidence findings. Notice the explicit `SYSTEM-GENERATED EXPLANATION` fallback grounding.
