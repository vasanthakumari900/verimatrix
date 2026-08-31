import jsPDF from "jspdf";
import "jspdf-autotable";
import { calculateVeriScore } from "./scoring.js";

export function generateVerificationReport(credential, forensicResult = {}) {
  const doc = new jsPDF();
  const veriScore = calculateVeriScore(credential);
  const isTampered = credential.isTampered;
  const isRevoked = credential.isRevoked;

  // Background Header
  doc.setFillColor(15, 23, 42); // Deep Navy Slate #0f172a
  doc.rect(0, 0, 210, 45, "F");

  // Title & Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("VERIMATRIX AI AUDIT REPORT", 14, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text("A Trust Layer for Academic Credentials — Multi-Signal Verification Evidence", 14, 26);
  doc.text(`Audit Timestamp: ${new Date().toUTCString()} | Verification Ref: #${credential.credentialId || "VM-DEMO-001"}`, 14, 34);

  // Status Banner
  let bannerColor = [16, 185, 129]; // Emerald Green
  let statusText = "VERIFIED AUTHENTIC & CRYPTOGRAPHICALLY INTACT";

  if (isTampered) {
    bannerColor = [239, 68, 68]; // Crimson Red
    statusText = "CRITICAL ALERT: DOCUMENT TAMPERING / FORGERY DETECTED";
  } else if (isRevoked) {
    bannerColor = [71, 85, 105]; // Slate Dark
    statusText = "NOTICE: CREDENTIAL REVOKED BY INSTITUTIONAL REGISTRAR";
  }

  doc.setFillColor(...bannerColor);
  doc.rect(14, 50, 182, 14, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(statusText, 20, 59);

  // Section 1: Credential Identification
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.text("1. Credential Identification", 14, 74);

  const credData = [
    ["Credential ID", credential.credentialId || "VM-DEMO-001"],
    ["Candidate / Holder", credential.studentName || "N/A"],
    ["Student DID", credential.studentDid || "N/A"],
    ["Issuing Institution", credential.institution || "N/A"],
    ["Degree / Award", credential.degree || "N/A"],
    ["Major / Specialization", credential.major || "N/A"],
    ["Cumulative GPA", credential.gpa || "N/A"],
    ["Graduation Date", credential.graduationDate || "N/A"]
  ];

  doc.autoTable({
    startY: 78,
    head: [["Attribute", "Audited Record Value"]],
    body: credData,
    theme: "striped",
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: "bold" },
    styles: { fontSize: 8.5, cellPadding: 2.2 }
  });

  // Section 2: Six Verification Signals Breakdown
  const startY2 = doc.lastAutoTable.finalY + 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("2. Six Verification Signals & VeriScore Breakdown", 14, startY2);

  const signalRows = veriScore.breakdown.map(item => [
    item.signal,
    `${item.weight}%`,
    `${item.score} / ${item.weight}`,
    item.status,
    item.detail
  ]);

  doc.autoTable({
    startY: startY2 + 4,
    head: [["Verification Signal", "Weight", "Score", "Status", "Audit Finding"]],
    body: signalRows,
    theme: "striped",
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: "bold" },
    styles: { fontSize: 8, cellPadding: 2.2 }
  });

  // Section 3: Summary & Recommendation
  const startY3 = doc.lastAutoTable.finalY + 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("3. Final Determination & Recommendation", 14, startY3);

  const summaryData = [
    ["Composite VeriScore", `${veriScore.score} / 100`],
    ["Overall Status", veriScore.statusLabel],
    ["Evidence Summary", veriScore.summary],
    ["Actionable Recommendation", veriScore.recommendation]
  ];

  doc.autoTable({
    startY: startY3 + 4,
    head: [["Evaluation Factor", "Auditor Conclusion"]],
    body: summaryData,
    theme: "striped",
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: "bold" },
    styles: { fontSize: 8.5, cellPadding: 2.2 }
  });

  // Footer
  const pageHeight = doc.internal.pageSize.height;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    "VeriMatrix AI — A Trust Layer for Academic Credentials. Verification Reference: #" + (credential.credentialId || "VM-DEMO-001"),
    14,
    pageHeight - 10
  );

  doc.save(`VeriMatrix_Audit_${(credential.studentName || "Candidate").replace(/\s+/g, "_")}_${Date.now()}.pdf`);
}
