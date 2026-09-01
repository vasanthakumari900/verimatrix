import React, { useState, useEffect } from "react";
import { Award, ShieldCheck, Share2, QrCode, Lock, CheckCircle2, Copy, Sparkles, ExternalLink, GraduationCap, Building2 } from "lucide-react";
import { apiService } from "../services/apiService";

export default function StudentPassport() {
  const [copied, setCopied] = useState(false);
  const [shareConfig, setShareConfig] = useState({
    showGpa: false,
    showDetailedCourses: false,
    useZkProof: true,
    expirationHours: 48
  });

  const [student, setStudent] = useState({
    name: "Elena Rostova",
    did: "did:verimatrix:student:0x1928AaF990",
    headline: "Computer Science & Cryptography Researcher",
    avatar: "👩‍💻",
    totalCredits: 120,
    meshStatus: "VERIFIED MULTI-INSTITUTION PASSPORT",
    credentials: [
      {
        id: "cred-1",
        credentialId: "VM-DEMO-004-A",
        name: "Meridian Technical University",
        degree: "Bachelor of Science in Computer Science",
        period: "2020 - 2022",
        credits: 60,
        gpa: "3.92 / 4.00",
        verified: true,
        seal: "🌲",
        merkleRef: "0x34Bc91F02189...881",
        verifiedAt: "2024-05-28"
      },
      {
        id: "cred-2",
        credentialId: "VM-DEMO-004-B",
        name: "Northstar Institute of Technology",
        degree: "Specialization in Distributed Systems & AI",
        period: "2022 - 2023",
        credits: 30,
        gpa: "4.00 / 4.00",
        verified: true,
        seal: "🏛️",
        merkleRef: "0x65Cd19A44772...092",
        verifiedAt: "2024-06-15"
      },
      {
        id: "cred-3",
        credentialId: "VM-DEMO-004-C",
        name: "Apex Polytechnic Institute",
        degree: "Graduate Fellowship in Applied Cryptography",
        period: "2023 - 2024",
        credits: 30,
        gpa: "3.95 / 4.00",
        verified: true,
        seal: "🏔️",
        merkleRef: "0x892aF71B39a0...381",
        verifiedAt: "2024-08-10"
      }
    ]
  });

  useEffect(() => {
    async function loadPassport() {
      try {
        const res = await apiService.getPassport("user-elena");
        if (res?.data?.holder) {
          // If backend returns populated passport
        }
      } catch (e) {
        // Fallback to initial prototype
      }
    }
    loadPassport();
  }, []);

  const copyShareLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
              CROSS-INSTITUTIONAL PASSPORT
            </span>
            <span className="text-xs text-slate-400 font-mono">DID-BASED IDENTITY PROTOTYPE</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            VeriMatrix Credential Passport
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Aggregates verified academic qualifications originating from multiple institutions into a single privacy-preserving identity.
          </p>
        </div>

        <button
          onClick={copyShareLink}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-blue-500"
        >
          <Share2 className="h-4 w-4" />
          <span>{copied ? "Shareable Link Copied!" : "SHARE VERIFICATION (Limited View)"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Student DID Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/80 p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20 text-2xl border border-cyan-500/30">
                  {student.avatar}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{student.name}</h3>
                  <p className="text-xs text-cyan-300">{student.headline}</p>
                </div>
              </div>

              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <ShieldCheck className="h-5 w-5" />
              </span>
            </div>

            {/* Identity Details */}
            <div className="mt-4 space-y-3 font-mono text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Student Decentralized Identifier (DID):</span>
                <span className="text-slate-200 text-[11px] select-all">{student.did}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                  <span className="text-slate-500 block text-[10px]">Total Reconciled Credits:</span>
                  <span className="text-base font-bold text-cyan-400">{student.totalCredits} Credits</span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                  <span className="text-slate-500 block text-[10px]">Connected Campuses:</span>
                  <span className="text-base font-bold text-emerald-400">3 Institutions</span>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-2.5">
                <span className="text-emerald-400 block text-[10px] font-bold">CROSS-INSTITUTIONAL TRUST:</span>
                <span className="text-slate-200 text-[11px]">All 3 registrar Merkle signatures confirmed</span>
              </div>
            </div>

            {/* QR Code Verification Link Preview */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-950">
                  <QrCode className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">Instant QR Verification</p>
                  <p className="text-[10px] text-slate-500">Scan for limited verification view</p>
                </div>
              </div>
              <span className="rounded bg-cyan-500/20 px-2 py-1 text-[10px] font-mono text-cyan-300">
                ACTIVE
              </span>
            </div>
          </div>

          {/* Selective Disclosure Prototype Controls */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2 font-mono">
              <Lock className="h-4 w-4 text-emerald-400" />
              <span>Selective Disclosure (Demonstration Prototype)</span>
            </h4>

            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
                <span className="text-slate-300">Prove GPA ≥ 3.5 without revealing exact GPA (3.95)</span>
                <input
                  type="checkbox"
                  checked={shareConfig.useZkProof}
                  onChange={(e) => setShareConfig({ ...shareConfig, useZkProof: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-400"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
                <span className="text-slate-300">Hide Personal Identifiers (DOB, Address, SSN)</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-emerald-500 focus:ring-emerald-400"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
                <span className="text-slate-300">Self-Expiring Verification Access (48 Hours)</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-emerald-500 focus:ring-emerald-400"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Connected Academic Records (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between font-mono">
              <span>Connected Academic Records ({student.credentials.length})</span>
              <span className="text-[10px] font-mono text-cyan-400">MERKLE ROOTS CONFIRMED</span>
            </h3>

            <div className="space-y-3">
              {student.credentials.map((cred) => (
                <div 
                  key={cred.id}
                  className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 p-4 transition hover:border-slate-700"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-xl border border-slate-700">
                        {cred.seal}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{cred.name}</h4>
                        <p className="text-xs text-cyan-300 mt-0.5">{cred.degree}</p>
                        <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-mono">
                          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                            {cred.period}
                          </span>
                          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                            {cred.credits} Credits Reconciled
                          </span>
                          <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-400 font-bold">
                            GPA: {cred.gpa}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <div className="mt-3 border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-500 flex items-center justify-between">
                    <span className="truncate">Merkle Hash: {cred.merkleRef}</span>
                    <span className="text-cyan-400 flex items-center gap-1">
                      Verified: {cred.verifiedAt}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
