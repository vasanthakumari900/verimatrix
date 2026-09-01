import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function HowItWorks() {
  const [showArchitecture, setShowArchitecture] = useState(false);

  const steps = [
    {
      num: "01",
      title: "Upload",
      subtitle: "Binary Document Ingestion",
      desc: "Raw document bytes are hashed via SHA-256 to create an immutable document fingerprint, isolating file integrity from academic claims."
    },
    {
      num: "02",
      title: "Extract",
      subtitle: "Canonical Claims Extraction",
      desc: "Structured claims (Student, Institution, Degree, GPA, Conferral Date) are extracted and formatted into canonical JSON for deterministic verification."
    },
    {
      num: "03",
      title: "Verify",
      subtitle: "Cryptographic Commitment Check",
      desc: "Canonical claims leaf is evaluated against the issuer's committed Merkle root and authenticated with the registrar's Ed25519 public key."
    },
    {
      num: "04",
      title: "Analyze",
      subtitle: "Document Forensic Lens",
      desc: "Error Level Analysis (ELA) evaluates compression quantization rates across pixel blocks to highlight overlaid numbers or tampered seals."
    },
    {
      num: "05",
      title: "Score",
      subtitle: "Multi-Signal VeriScore",
      desc: "Six weighted deterministic signals synthesize into a composite 0–100 score, where critical cryptographic failures immediately override status."
    },
    {
      num: "06",
      title: "Explain",
      subtitle: "Evidence-Grounded Summary",
      desc: "Transparent evidence synthesis explains the exact mathematical and institutional rationale behind the verification determination."
    }
  ];

  const pillars = [
    { title: "Cryptography", desc: "Native Web Crypto SHA-256 & Ed25519 digital signatures." },
    { title: "Forensics", desc: "Quantization error-level analysis and glyph kerning inspection." },
    { title: "OCR Consistency", desc: "Deterministic claim extraction and template alignment." },
    { title: "Issuer Integrity", desc: "Authenticated registrar directory and public key registry." },
    { title: "Revocation", desc: "Real-time query against university disciplinary nullifiers." },
    { title: "AI Explanation", desc: "Grounded natural language reasoning referencing exact signals." }
  ];

  return (
    <div className="space-y-10 max-w-4xl">
      {/* 1. Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          How It Works
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          The deterministic six-stage credential verification pipeline.
        </p>
      </div>

      {/* 2. 6-Step Linear Process */}
      <div className="enterprise-card p-6 sm:p-8 space-y-6">
        <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
          Six-Stage Verification Pipeline
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((s) => (
            <div key={s.num} className="rounded-lg border border-neutral-200 bg-neutral-50/50 p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-neutral-400">{s.num}</span>
                <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">{s.subtitle}</span>
              </div>
              <div className="text-base font-bold text-neutral-950">
                {s.title}
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed pt-1">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Core Technical Pillars */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
          Verification Subsystems
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pillars.map((p, idx) => (
            <div key={idx} className="enterprise-card p-4 space-y-1">
              <div className="text-sm font-bold text-neutral-950">{p.title}</div>
              <div className="text-xs text-neutral-600 leading-relaxed">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Collapsible Technical Architecture */}
      <div className="enterprise-card p-5 space-y-3">
        <button
          onClick={() => setShowArchitecture(!showArchitecture)}
          className="w-full flex items-center justify-between text-xs font-semibold text-neutral-900 uppercase tracking-wider"
        >
          <span>Technical Architecture & Runtime Environment</span>
          {showArchitecture ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showArchitecture && (
          <div className="pt-3 border-t border-neutral-100 space-y-3 text-xs text-neutral-600 leading-relaxed font-sans">
            <p>
              <strong>Data Isolation:</strong> VeriMatrix separates the raw document fingerprint (<code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">documentHash</code>) from the canonical claims commitment (<code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">canonicalHash</code>). Merkle inclusion proofs operate strictly on canonical JSON leaves.
            </p>
            <p>
              <strong>Tri-State Merkle Verification:</strong> The engine implements strict tri-state Merkle validation (<code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">MERKLE_PROOF_VALID</code>, <code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">MERKLE_PROOF_INVALID</code>, <code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">MERKLE_PROOF_UNAVAILABLE</code>). Missing proofs award zero points and prevent <code className="bg-neutral-100 px-1 py-0.5 rounded font-mono text-neutral-900">VERIFIED</code> status.
            </p>
            <p>
              <strong>In-Memory Demonstration Repository:</strong> The current prototype runs an in-memory repository implementing the 16-entity Prisma schema. In production, this layer connects directly to PostgreSQL.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
