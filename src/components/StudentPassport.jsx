import React, { useState, useEffect } from "react";
import { Award, ShieldCheck, Share2, Copy, Check, ExternalLink, Lock } from "lucide-react";
import { apiService } from "../services/apiService";

export default function StudentPassport() {
  const [copied, setCopied] = useState(false);
  const [student, setStudent] = useState({
    name: "Elena Rostova",
    did: "did:verimatrix:student:0x1928AaF990",
    headline: "Computer Science & Distributed Systems Scholar",
    totalCredits: 120,
    status: "VERIFIED",
    credentials: [
      {
        id: "cred-1",
        credentialId: "VM-DEMO-004-A",
        institution: "Meridian Technical University",
        degree: "B.S. in Computer Science (Core Foundations)",
        period: "2020 - 2022",
        credits: 60,
        gpa: "3.92 / 4.00",
        status: "VERIFIED",
        merkleRef: "0x34bc91f02189881..."
      },
      {
        id: "cred-2",
        credentialId: "VM-DEMO-004-B",
        institution: "Northstar Institute of Technology",
        degree: "Specialization in Distributed Systems & AI",
        period: "2022 - 2023",
        credits: 30,
        gpa: "4.00 / 4.00",
        status: "VERIFIED",
        merkleRef: "0x65cd19a44772092..."
      },
      {
        id: "cred-3",
        credentialId: "VM-DEMO-004-C",
        institution: "Apex Polytechnic Institute",
        degree: "Fellowship in Applied Cryptography",
        period: "2023 - 2024",
        credits: 30,
        gpa: "3.95 / 4.00",
        status: "VERIFIED",
        merkleRef: "0x892af71b39a0381..."
      }
    ]
  });

  useEffect(() => {
    async function loadPassport() {
      try {
        const res = await apiService.getPassport("user-elena");
        if (res?.data?.holder) {
          setStudent(prev => ({
            ...prev,
            name: res.data.holder.name || prev.name,
            did: res.data.holder.did || prev.did
          }));
        }
      } catch (e) {
        // Preserves seeded prototype state
      }
    }
    loadPassport();
  }, []);

  const copyShareLink = () => {
    navigator.clipboard.writeText(`https://verimatrix.edu/passport/${student.did}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Credential Passport
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Verified academic record and cross-institutional qualification credentials.
          </p>
        </div>

        <button
          onClick={copyShareLink}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-900 hover:bg-neutral-50 transition"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Link Copied" : "Share Verified Passport"}</span>
        </button>
      </div>

      {/* 2. Identity Overview Card */}
      <div className="enterprise-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-neutral-200 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                ✓ {student.status}
              </span>
              <span className="rounded bg-neutral-100 px-2 py-0.5 text-[10px] font-mono text-neutral-600 border border-neutral-200">
                DID-BASED IDENTITY PROTOTYPE
              </span>
            </div>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              {student.name}
            </h2>
            <div className="text-xs text-neutral-500 font-mono">
              DID: {student.did}
            </div>
          </div>

          <div className="sm:text-right">
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Total Reconciled Credits
            </div>
            <div className="text-3xl font-black text-neutral-950 mt-1">
              {student.totalCredits} <span className="text-sm font-normal text-neutral-500">Credits</span>
            </div>
            <div className="text-xs text-neutral-500 mt-0.5">
              Across 3 Accredited Institutions
            </div>
          </div>
        </div>

        {/* 3. Academic Journey (Vertical Timeline) */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
            Academic Journey
          </div>

          <div className="space-y-4 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
            {student.credentials.map((cred, idx) => (
              <div key={cred.id} className="relative space-y-1">
                <span className="absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-white text-[9px] font-bold">
                  {idx + 1}
                </span>
                <div className="font-semibold text-neutral-900 text-sm">
                  {cred.institution}
                </div>
                <div className="text-xs text-neutral-600">
                  {cred.degree} • <strong className="font-mono text-neutral-900">{cred.credits} Credits</strong> ({cred.period})
                </div>
                <div className="text-[11px] font-mono text-neutral-400">
                  Merkle Leaf Commitment: {cred.merkleRef}
                </div>
              </div>
            ))}

            <div className="relative pt-2">
              <span className="absolute -left-6 top-3 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white text-[9px]">
                ✓
              </span>
              <div className="font-bold text-neutral-950 text-sm">
                Unified Credential Passport
              </div>
              <div className="text-xs text-neutral-500">
                120 Semester Hours Reconciled & cryptographically committed across all participating universities.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Credentials Table */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
          Verified Credentials
        </div>

        <div className="enterprise-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500 uppercase">
              <tr>
                <th className="px-4 py-3">Institution</th>
                <th className="px-4 py-3">Degree / Award</th>
                <th className="px-4 py-3 text-center">Credits</th>
                <th className="px-4 py-3">Period</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {student.credentials.map((cred) => (
                <tr key={cred.id} className="hover:bg-neutral-50/75 transition-colors">
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    {cred.institution}
                  </td>
                  <td className="px-4 py-3 text-neutral-700 text-xs">
                    {cred.degree}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-xs font-semibold text-neutral-900">
                    {cred.credits}
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-500">
                    {cred.period}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                      ✓ PASS
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
