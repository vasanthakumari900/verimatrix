import React, { useState } from "react";
import { Search, Download, RefreshCw, ChevronRight } from "lucide-react";
import { BATCH_CANDIDATES, TEST_SCENARIOS } from "../data/mockData";
import { calculateVeriScore } from "../utils/scoring";

export default function RecruiterRadar({ onSelectCandidateScenario }) {
  const [candidates, setCandidates] = useState(BATCH_CANDIDATES);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const handleRunBatchScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const audited = candidates.map(c => {
        const scenario = c.scenarioRef ? TEST_SCENARIOS.find(s => s.id === c.scenarioRef) : null;
        if (scenario) {
          const scoreResult = calculateVeriScore(scenario);
          return {
            ...c,
            score: scoreResult.score,
            status: scoreResult.status,
            riskLevel: scoreResult.status === "VERIFIED" ? "LOW" : scoreResult.status === "SUSPICIOUS" ? "HIGH" : "CRITICAL"
          };
        }
        return c;
      });
      setCandidates(audited);
      setIsScanning(false);
    }, 300);
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (c.id && c.id.toLowerCase().includes(searchQuery.toLowerCase()));
    if (statusFilter === "VERIFIED") return matchesSearch && c.status === "VERIFIED";
    if (statusFilter === "SUSPICIOUS") return matchesSearch && c.status === "SUSPICIOUS";
    if (statusFilter === "REVOKED") return matchesSearch && c.status === "REVOKED";
    if (statusFilter === "INVALID") return matchesSearch && c.status === "INVALID";
    return matchesSearch;
  });

  const verifiedCount = candidates.filter(c => c.status === "VERIFIED").length;
  const suspiciousCount = candidates.filter(c => c.status === "SUSPICIOUS").length;
  const revokedCount = candidates.filter(c => c.status === "REVOKED").length;
  const invalidCount = candidates.filter(c => c.status === "INVALID").length;

  const exportCSV = () => {
    const headers = "ID,Name,Position,Institution,Degree,GPA,Status,Score\n";
    const rows = candidates.map(c => 
      `"${c.id}","${c.name}","${c.position}","${c.institution}","${c.degree}","${c.gpa}","${c.status}","${c.score}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `VeriMatrix_Candidate_Audit_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Recruiter Radar
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Batch credential verification and candidate background trust screening.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleRunBatchScan}
            disabled={isScanning}
            className="flex items-center gap-1.5 rounded-lg bg-black px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? "Scanning Pipeline..." : "Re-Scan All"}</span>
          </button>

          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-900 hover:bg-neutral-50 transition"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 2. Top Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="enterprise-card p-4">
          <div className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
            Total Candidates
          </div>
          <div className="mt-1 text-2xl font-bold text-neutral-950 font-mono">
            {candidates.length}
          </div>
        </div>

        <div className="enterprise-card p-4">
          <div className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
            Verified
          </div>
          <div className="mt-1 text-2xl font-bold text-emerald-700 font-mono">
            {verifiedCount}
          </div>
        </div>

        <div className="enterprise-card p-4">
          <div className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
            Suspicious
          </div>
          <div className="mt-1 text-2xl font-bold text-rose-700 font-mono">
            {suspiciousCount}
          </div>
        </div>

        <div className="enterprise-card p-4">
          <div className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
            Revoked
          </div>
          <div className="mt-1 text-2xl font-bold text-neutral-800 font-mono">
            {revokedCount}
          </div>
        </div>

        <div className="enterprise-card p-4 col-span-2 sm:col-span-1">
          <div className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
            Invalid
          </div>
          <div className="mt-1 text-2xl font-bold text-amber-700 font-mono">
            {invalidCount}
          </div>
        </div>
      </div>

      {/* 3. Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search candidate, credential ID, or institution..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 bg-white pl-9 pr-3 py-1.5 text-xs text-neutral-900 focus:border-black focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {["ALL", "VERIFIED", "SUSPICIOUS", "REVOKED", "INVALID"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                statusFilter === status 
                  ? "bg-black text-white" 
                  : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Professional Candidate Table */}
      <div className="enterprise-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500 uppercase">
            <tr>
              <th className="px-4 py-3">Candidate</th>
              <th className="px-4 py-3">Credential ID</th>
              <th className="hidden md:table-cell px-4 py-3">Institution & Degree</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">VeriScore</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredCandidates.map((c) => {
              const isPass = c.status === "VERIFIED";
              const isSuspicious = c.status === "SUSPICIOUS";
              const isRevokedStatus = c.status === "REVOKED";

              return (
                <tr key={c.id} className="hover:bg-neutral-50/75 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-neutral-900">{c.name}</div>
                    <div className="text-xs text-neutral-500">{c.position}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                    {c.id}
                  </td>
                  <td className="hidden md:table-cell px-4 py-3 text-xs text-neutral-600">
                    <div className="font-medium text-neutral-800">{c.institution}</div>
                    <div className="text-neutral-500">{c.degree} (GPA: {c.gpa})</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                      isPass ? "bg-emerald-50 text-emerald-800 border border-emerald-200" :
                      isSuspicious ? "bg-rose-50 text-rose-800 border border-rose-200" :
                      isRevokedStatus ? "bg-neutral-100 text-neutral-700 border border-neutral-200" :
                      "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}>
                      {isPass && <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>}
                      {isSuspicious && <span className="h-1.5 w-1.5 rounded-full bg-rose-600"></span>}
                      {isRevokedStatus && <span className="h-1.5 w-1.5 rounded-full bg-neutral-600"></span>}
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-neutral-900">
                    {c.score ? c.score.toFixed(1) : "--"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {c.scenarioRef ? (
                      <button
                        onClick={() => {
                          const sc = TEST_SCENARIOS.find(s => s.id === c.scenarioRef);
                          if (sc && onSelectCandidateScenario) {
                            onSelectCandidateScenario(sc);
                          }
                        }}
                        className="text-xs font-medium text-neutral-900 underline hover:text-neutral-600"
                      >
                        Inspect
                      </button>
                    ) : (
                      <span className="text-xs text-neutral-400">Archived</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
