import React, { useState } from "react";
import { Database, ShieldCheck, FileCheck, Layers, Award, Building2, User, CheckCircle2, ArrowDown, Info, ExternalLink } from "lucide-react";

export default function CredentialTrustGraph({ currentCredential }) {
  const [selectedNode, setSelectedNode] = useState("credential");

  const nodes = [
    {
      id: "institution",
      label: "Issuing Institution",
      sublabel: currentCredential.institution,
      icon: Building2,
      color: "from-blue-600 to-indigo-700",
      borderColor: "border-blue-500/40",
      info: {
        title: "Institution Identity & Public Key",
        details: [
          { label: "Institution Name", value: currentCredential.institution },
          { label: "Institution Code", value: currentCredential.institutionCode },
          { label: "DID Identifier", value: `did:verimatrix:inst:${currentCredential.institutionCode.toLowerCase()}` },
          { label: "Public Key (Ed25519)", value: "ed25519:9f8e7d6c5b4a3928172635441a2b3c4d5e6f7a8b" },
          { label: "Accreditation Status", value: "Verified (Demonstration Registry)" }
        ]
      }
    },
    {
      id: "credential",
      label: "Academic Credential Record",
      sublabel: `${currentCredential.degree} (${currentCredential.studentName})`,
      icon: FileCheck,
      color: "from-emerald-600 to-teal-700",
      borderColor: "border-emerald-500/40",
      info: {
        title: "Canonical Credential Payload",
        details: [
          { label: "Credential ID", value: currentCredential.credentialId || "VM-2026-001" },
          { label: "Student Name", value: currentCredential.studentName },
          { label: "Degree Awarded", value: currentCredential.degree },
          { label: "Cumulative GPA", value: currentCredential.gpa },
          { label: "Graduation Date", value: currentCredential.graduationDate },
          { label: "Digital Signature", value: currentCredential.isTampered ? "INVALID / MISMATCH" : "VALID (Ed25519 Registrar Signature)" }
        ]
      }
    },
    {
      id: "merkle",
      label: "SHA-256 Merkle Tree",
      sublabel: "Cohort Root Commitment",
      icon: Layers,
      color: "from-cyan-600 to-blue-700",
      borderColor: "border-cyan-500/40",
      info: {
        title: "Cryptographic Merkle Inclusion Proof",
        details: [
          { label: "Merkle Root Hash", value: currentCredential.merkleRoot },
          { label: "IPFS Content CID", value: currentCredential.ipfsCid },
          { label: "Tree Inclusion Status", value: currentCredential.isTampered ? "LEAF REJECTED (Hash mismatch)" : "PROVEN (Leaf matches path)" },
          { label: "Anchored Block", value: "#18492015" }
        ]
      }
    },
    {
      id: "passport",
      label: "VeriMatrix Credential Passport",
      sublabel: `Student DID (${currentCredential.studentDid})`,
      icon: Award,
      color: "from-purple-600 to-indigo-700",
      borderColor: "border-purple-500/40",
      info: {
        title: "Self-Sovereign Identity Passport",
        details: [
          { label: "Student DID", value: currentCredential.studentDid },
          { label: "Connected Institutions", value: currentCredential.isMultiInstitution ? "3 Institutions (Meridian, Northstar, Apex)" : "1 Institution" },
          { label: "Selective Disclosure", value: "Zero-Knowledge Demonstration Prototype Enabled" },
          { label: "Revocation Status", value: currentCredential.isRevoked ? "REVOKED ON LEDGER" : "ACTIVE (Unrevoked)" }
        ]
      }
    },
    {
      id: "employer",
      label: "Employer / Verifier",
      sublabel: "Zero-Knowledge Verification Evidence",
      icon: ShieldCheck,
      color: "from-emerald-500 to-cyan-600",
      borderColor: "border-emerald-400/40",
      info: {
        title: "Verification Evidence & Audit Result",
        details: [
          { label: "Verification Result", value: currentCredential.isTampered ? "🔴 SUSPICIOUS (Altered document)" : currentCredential.isRevoked ? "⚫ REVOKED (Disciplinary nullification)" : "🟢 VERIFIED (Cryptographically intact)" },
          { label: "VeriScore", value: currentCredential.isTampered ? "18.2 / 100" : currentCredential.isRevoked ? "0.0 / 100" : "98.4 / 100" },
          { label: "Audit Certificate", value: "Available for PDF Export" },
          { label: "Verification Latency", value: "0.14 seconds" }
        ]
      }
    }
  ];

  const activeNodeData = nodes.find(n => n.id === selectedNode) || nodes[1];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Credential Trust Graph</h3>
            <p className="text-xs text-slate-400">Click any node to inspect cryptographic and institutional evidence</p>
          </div>
        </div>

        <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
          Interactive Node Inspector
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Visual Interactive Node Tree (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-3 py-2">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;

            return (
              <React.Fragment key={node.id}>
                <button
                  onClick={() => setSelectedNode(node.id)}
                  className={`w-full max-w-md flex items-center justify-between rounded-xl p-3 text-left transition-all border ${
                    isSelected
                      ? `bg-slate-800/90 ${node.borderColor} shadow-lg ring-1 ring-cyan-400/50`
                      : "bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${node.color} text-white shadow-md`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                        {node.label}
                        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>}
                      </h4>
                      <p className="text-[11px] text-slate-400 truncate max-w-[220px]">
                        {node.sublabel}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    Step {index + 1}
                  </span>
                </button>

                {index < nodes.length - 1 && (
                  <div className="flex items-center justify-center text-slate-600">
                    <ArrowDown className="h-4 w-4 animate-bounce" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Right Side: Detailed Node Inspector (5 Cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h4 className="font-bold text-cyan-300 font-sans text-xs flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5" />
              {activeNodeData.info.title}
            </h4>
            <span className="text-[10px] text-slate-500 uppercase">{activeNodeData.id}</span>
          </div>

          <div className="space-y-2.5">
            {activeNodeData.info.details.map((item, idx) => (
              <div key={idx} className="rounded-lg bg-slate-900/80 p-2 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 block mb-0.5">{item.label}:</span>
                <span className="text-slate-200 text-[11px] break-all font-semibold">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-slate-500 font-sans border-t border-slate-800/80 pt-2">
            💡 VeriMatrix maintains deterministic verification paths: each node in the chain is independently auditable without exposing student PII.
          </p>
        </div>

      </div>
    </div>
  );
}
