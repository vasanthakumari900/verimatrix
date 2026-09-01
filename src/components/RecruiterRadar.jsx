import React, { useState } from "react";
import { Users, ShieldAlert, CheckCircle2, AlertTriangle, XCircle, Download, Search, Sparkles, Filter, RefreshCw, ArrowRight } from "lucide-react";
import { BATCH_CANDIDATES, TEST_SCENARIOS } from "../data/mockData";
import { calculateVeriScore } from "../utils/scoring";
import confetti from "canvas-confetti";

export default function RecruiterRadar({ onSelectCandidateScenario }) {
  const [candidates, setCandidates] = useState(BATCH_CANDIDATES);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isBulkScanning, setIsBulkScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleRunBatchScan = () => {
    setIsBulkScanning(true);
    setTimeout(() => {
      const audited = candidates.map(c => {
        const scenario = c.scenarioRef ? TEST_SCENARIOS.find(s => s.id === c.scenarioRef) : null;
        if (scenario) {
          const scoreResult = calculateVeriScore(scenario);
          return {
            ...c,
            score: scoreResult.score,
            status: scoreResult.status,
            riskLevel: scoreResult.status === "VERIFIED" ? "LOW" : scoreResult.status === "SUSPICIOUS" ? "CRITICAL" : "HIGH"
          };
        }
        return c;
      });
      setCandidates(audited);
      setIsBulkScanning(false);
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 }
      });
    }, 400);
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.position.toLowerCase().includes(searchQuery.toLowerCase());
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
    const headers = "ID,Name,Position,Institution,Degree,GPA,Status,RiskLevel,Score,AnomalySummary\n";
    const rows = candidates.map(c => 
      `"${c.id}","${c.name}","${c.position}","${c.institution}","${c.degree}","${c.gpa}","${c.status}","${c.riskLevel}","${c.score}","${c.anomalySummary}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `VeriMatrix_Batch_Audit_${Date.now()}.csv`;
    a.click();
  };

  const handleInspectCandidate = (candidate) => {
    if (candidate.scenarioRef && onSelectCandidateScenario) {
      const scenario = TEST_SCENARIOS.find(s => s.id === candidate.scenarioRef);
      if (scenario) {
        onSelectCandidateScenario(scenario);
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-xs font-mono font-bold text-purple-300 border border-purple-500/30">
              BULK CREDENTIAL VERIFICATION
            </span>
            <span className="text-xs text-purple-400 font-mono font-bold bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800">
              DEMONSTRATION BATCH
            </span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Recruiter Bulk Verification Radar
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Screen high-volume applicant cohorts to automatically evaluate cryptographic integrity, detect altered GPAs, and flag revoked qualifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunBatchScan}
            disabled={isBulkScanning}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-900/30 transition hover:from-purple-400 hover:to-indigo-500 font-sans"
          >
            <RefreshCw className={`h-4 w-4 ${isBulkScanning ? "animate-spin" : ""}`} />
            <span>{isBulkScanning ? "Auditing Cohort..." : "Run Batch Verification Scan"}</span>
          </button>

          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-700 font-sans"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-emerald-400 text-xs block font-bold font-mono">Verified Authentic</span>
          <span className="text-2xl font-black text-emerald-400 font-sans">{verifiedCount} Candidates</span>
        </div>
        <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-rose-400 text-xs block font-bold font-mono">Suspicious / Tampered</span>
          <span className="text-2xl font-black text-rose-400 font-sans">{suspiciousCount} Flagged</span>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-slate-400 text-xs block font-bold font-mono">Revoked Degrees</span>
          <span className="text-2xl font-black text-slate-300 font-sans">{revokedCount} Nullified</span>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-amber-400 text-xs block font-bold font-mono">Unaccredited Issuers</span>
          <span className="text-2xl font-black text-amber-300 font-sans">{invalidCount} Unrecognized</span>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
        {/* Search & Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search candidate, role, university..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 p-1">
            {["ALL", "VERIFIED", "SUSPICIOUS", "REVOKED", "INVALID"].map((statusKey) => (
              <button
                key={statusKey}
                onClick={() => setStatusFilter(statusKey)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition font-mono ${
                  statusFilter === statusKey ? "bg-slate-800 text-white shadow" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {statusKey}
              </button>
            ))}
          </div>
        </div>

        {/* Candidates Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="pb-3 font-medium">Candidate & Role</th>
                <th className="pb-3 font-medium">Institution & Degree</th>
                <th className="pb-3 font-medium text-center">GPA</th>
                <th className="pb-3 font-medium text-center">Verification Status</th>
                <th className="pb-3 font-medium text-center">VeriScore</th>
                <th className="pb-3 font-medium">Forensic Evidence Summary</th>
                <th className="pb-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredCandidates.map((candidate) => {
                const isTampered = candidate.status === "SUSPICIOUS";
                const isRevoked = candidate.status === "REVOKED";
                const isInvalid = candidate.status === "INVALID";
                const isVerified = candidate.status === "VERIFIED";

                return (
                  <tr key={candidate.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 font-sans">
                      <p className="font-bold text-white text-sm">{candidate.name}</p>
                      <p className="text-[11px] text-slate-400 font-mono">{candidate.position}</p>
                    </td>

                    <td className="py-3">
                      <p className="font-semibold text-cyan-300">{candidate.institution}</p>
                      <p className="text-[11px] text-slate-400">{candidate.degree}</p>
                    </td>

                    <td className="py-3 text-center font-bold text-slate-200">
                      {candidate.gpa}
                    </td>

                    <td className="py-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        isVerified ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" :
                        isTampered ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" :
                        isRevoked ? "bg-slate-800 text-slate-300 border border-slate-700" :
                        "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}>
                        {isVerified && <CheckCircle2 className="h-3 w-3" />}
                        {isTampered && <AlertTriangle className="h-3 w-3" />}
                        {isRevoked && <XCircle className="h-3 w-3" />}
                        {candidate.status}
                      </span>
                    </td>

                    <td className="py-3 text-center font-bold text-slate-200">
                      {candidate.score} / 100
                    </td>

                    <td className="py-3 font-sans text-xs text-slate-300 max-w-xs">
                      {candidate.anomalySummary}
                    </td>

                    <td className="py-3 text-right">
                      {candidate.scenarioRef && (
                        <button
                          onClick={() => handleInspectCandidate(candidate)}
                          className="inline-flex items-center gap-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 px-2 py-1 text-[11px] font-sans font-semibold transition"
                        >
                          <span>Inspect Evidence</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
