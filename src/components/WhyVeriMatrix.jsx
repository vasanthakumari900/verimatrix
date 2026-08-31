import React from "react";
import { ArrowRight, Clock, ShieldAlert, CheckCircle2, ShieldCheck, Zap, Database } from "lucide-react";

export default function WhyVeriMatrix() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl">
      <div className="mb-6 text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
          PARADIGM COMPARISON
        </span>
        <h3 className="text-xl font-bold text-white mt-2">Why VeriMatrix AI?</h3>
        <p className="text-xs text-slate-400 mt-1">
          Replacing fragmented, weeks-long manual email exchanges with deterministic, multi-signal cryptographic proof.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Traditional Process */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <Clock className="h-4 w-4" />
            <span>Traditional Academic Verification</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px]">1</span>
              <span>Candidate submits PDF / Paper Diploma</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px]">2</span>
              <span>Employer emails registrar office & waits 2–4 weeks</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px]">3</span>
              <span>Manual registrar records inspection</span>
            </div>
            <div className="flex items-center gap-3 text-rose-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-950 text-[10px] text-rose-400 border border-rose-800">4</span>
              <span>Blind to Photoshop edits on unverified transcripts</span>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-3 text-[11px] text-slate-500">
            ⚠ High turnaround latency, prone to spoofed verification emails and phishing domains.
          </div>
        </div>

        {/* Right: VeriMatrix Process */}
        <div className="rounded-xl border border-cyan-500/40 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-5 space-y-4 shadow-lg">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
            <Zap className="h-4 w-4 text-cyan-400" />
            <span>VeriMatrix Multi-Signal Protocol</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center gap-3 text-slate-200">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-[10px] text-slate-950 font-bold">1</span>
              <span>Upload Document (PDF / Scan)</span>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-[10px] text-slate-950 font-bold">2</span>
              <span>Simultaneous ELA Forensics + SHA-256 Merkle Proof</span>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-[10px] text-slate-950 font-bold">3</span>
              <span>Instant Cross-Institution & Revocation Registry Check</span>
            </div>
            <div className="flex items-center gap-3 text-emerald-300 font-bold">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-slate-950">4</span>
              <span>Sub-150ms Deterministic VeriScore & Audit PDF</span>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-3 text-[11px] text-emerald-400 font-sans">
            ✓ Instant verification, privacy-preserving selective disclosure, and multi-institution credit bridge.
          </div>
        </div>

      </div>
    </div>
  );
}
