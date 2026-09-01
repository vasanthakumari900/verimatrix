import React, { useState } from "react";
import { Database, Plus, CheckCircle2, AlertOctagon, Upload, Sparkles, Hash, Layers, ShieldAlert, Cpu } from "lucide-react";
import { REGISTERED_INSTITUTIONS } from "../data/mockData";
import { buildMerkleTree, sha256 } from "../utils/cryptoUtils";
import { apiService } from "../services/apiService";
import confetti from "canvas-confetti";

export default function UniversityRegistrar() {
  const [selectedInst, setSelectedInst] = useState(REGISTERED_INSTITUTIONS[0]);
  const [students, setStudents] = useState([
    { id: 1, name: "Taylor Smith", degree: "B.S. Computer Science", gpa: "3.82", date: "2024-05-28", status: "PENDING", credentialId: "VM-DEMO-001" },
    { id: 2, name: "Liam Chen", degree: "B.S. Electrical Engineering", gpa: "3.88", date: "2024-05-28", status: "PENDING" },
    { id: 3, name: "Sophia Patel", degree: "M.S. Distributed Systems", gpa: "3.95", date: "2024-05-28", status: "PENDING" },
    { id: 4, name: "Carlos Mendez", degree: "B.S. Data Science", gpa: "3.72", date: "2024-05-28", status: "PENDING" }
  ]);
  const [newStudent, setNewStudent] = useState({ name: "", degree: "", gpa: "", date: "2024-06-01" });
  const [isBuildingTree, setIsBuildingTree] = useState(false);
  const [merkleResult, setMerkleResult] = useState(null);
  const [isAnchored, setIsAnchored] = useState(false);
  const [revokedIds, setRevokedIds] = useState(new Set());
  const [revokeInputId, setRevokeInputId] = useState("VM-DEMO-001");
  const [revokeReason, setRevokeReason] = useState("Academic integrity infraction confirmed by registrar inquiry.");
  const [revokeFeedback, setRevokeFeedback] = useState(null);
  const [isRevoking, setIsRevoking] = useState(false);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.degree || !newStudent.gpa) return;
    setStudents([...students, { ...newStudent, id: Date.now(), status: "PENDING" }]);
    setNewStudent({ name: "", degree: "", gpa: "", date: "2024-06-01" });
    setMerkleResult(null);
    setIsAnchored(false);
  };

  const handleBuildMerkleTree = async () => {
    setIsBuildingTree(true);
    const leaves = students.map(s => `${s.name}-${s.degree}-${s.gpa}-${s.date}-${selectedInst.code}`);
    const tree = await buildMerkleTree(leaves);
    
    setTimeout(() => {
      setMerkleResult(tree);
      setIsBuildingTree(false);
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 }
      });
    }, 500);
  };

  const handleAnchorToLedger = () => {
    setIsAnchored(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 }
    });
  };

  const handleDirectRevoke = async (e) => {
    e.preventDefault();
    if (!revokeInputId) return;

    setIsRevoking(true);
    try {
      const res = await apiService.revokeCredential(revokeInputId.trim(), revokeReason, `${selectedInst.name} Registrar`);
      if (res?.success) {
        setRevokeFeedback({
          type: "success",
          message: `✓ Credential ${revokeInputId.trim()} officially REVOKED. Repository nullifier recorded. Active trust score zeroes to 0.0.`
        });
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      setRevokeFeedback({
        type: "error",
        message: `Revocation failed: ${err.message}`
      });
    } finally {
      setIsRevoking(false);
    }
  };

  const toggleRevocation = async (student) => {
    const isCurrentlyRevoked = revokedIds.has(student.id);
    setRevokedIds(prev => {
      const next = new Set(prev);
      if (next.has(student.id)) {
        next.delete(student.id);
      } else {
        next.add(student.id);
      }
      return next;
    });

    if (!isCurrentlyRevoked && student.credentialId) {
      try {
        await apiService.revokeCredential(student.credentialId, "Administrative nullification by registrar", `${selectedInst.name} Registrar`);
      } catch (e) {
        console.warn("Revocation repository notice:", e.message);
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-mono font-bold text-emerald-300 border border-emerald-500/30">
              INSTITUTIONAL REGISTRAR GATEWAY
            </span>
            <span className="text-xs text-slate-400 font-mono">BATCH MERKLE COMMITMENT ISSUANCE</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            University Credential Issuer & Merkle Anchor
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Issue batch tamper-proof graduation cohorts and anchor SHA-256 Merkle root commitments directly onto the trust mesh.
          </p>
        </div>

        {/* Institution Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Active Registrar:</span>
          <select
            value={selectedInst.id}
            onChange={(e) => {
              const inst = REGISTERED_INSTITUTIONS.find(i => i.id === e.target.value);
              setSelectedInst(inst);
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-white focus:border-emerald-500 focus:outline-none font-sans"
          >
            {REGISTERED_INSTITUTIONS.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {inst.logo} {inst.shortName} ({inst.country})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Batch Student Enrollment & Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                Graduation Cohort List ({students.length} Candidates)
              </h3>
              <span className="text-[11px] font-mono text-emerald-400">
                {selectedInst.accreditation}
              </span>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">Student Name</th>
                    <th className="pb-2">Conferred Degree</th>
                    <th className="pb-2 text-center">GPA</th>
                    <th className="pb-2 text-center">Revocation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {students.map((student) => {
                    const isRevoked = revokedIds.has(student.id);
                    return (
                      <tr key={student.id} className="hover:bg-slate-800/40">
                        <td className="py-2.5 font-bold text-slate-100">{student.name}</td>
                        <td className="py-2.5 text-cyan-300">{student.degree}</td>
                        <td className="py-2.5 text-center text-emerald-400 font-bold">{student.gpa}</td>
                        <td className="py-2.5 text-center">
                          <button
                            onClick={() => toggleRevocation(student)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                              isRevoked 
                                ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" 
                                : "bg-slate-800 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {isRevoked ? "🚨 REVOKED" : "ACTIVE"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Quick Add Student Form */}
            <form onSubmit={handleAddStudent} className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-2 border-t border-slate-800 pt-4">
              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Degree Title"
                value={newStudent.degree}
                onChange={(e) => setNewStudent({ ...newStudent, degree: e.target.value })}
                className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="GPA (e.g. 3.90)"
                value={newStudent.gpa}
                onChange={(e) => setNewStudent({ ...newStudent, gpa: e.target.value })}
                className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 font-sans"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Record</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Merkle Tree Builder & Ledger Anchor (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between font-mono">
              <span>Merkle Tree Generator</span>
              <span className="text-[10px] font-mono text-cyan-400">SHA-256 BATCH</span>
            </h3>

            <div className="space-y-3">
              <button
                onClick={handleBuildMerkleTree}
                disabled={isBuildingTree}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-emerald-400 font-sans"
              >
                <Layers className={`h-4 w-4 ${isBuildingTree ? "animate-spin" : ""}`} />
                <span>{isBuildingTree ? "Hashing Leaves..." : "Compute SHA-256 Merkle Tree"}</span>
              </button>

              {merkleResult && (
                <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Computed Root Commitment:</span>
                    <span className="text-emerald-400 font-bold break-all text-[11px]">
                      {merkleResult.root}
                    </span>
                  </div>

                  <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Total Tree Leaves:</span>
                    <span className="text-cyan-400 font-bold">{merkleResult.leaves.length} Hashed Records</span>
                  </div>

                  <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Tree Depth:</span>
                    <span className="text-indigo-400 font-bold">{merkleResult.levels.length} Levels</span>
                  </div>

                  {/* 1-Click Anchor Button */}
                  <div className="pt-2">
                    <button
                      onClick={handleAnchorToLedger}
                      disabled={isAnchored}
                      className={`w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition font-sans ${
                        isAnchored
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default"
                          : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{isAnchored ? "✓ Root Anchored to Trust Ledger" : "Anchor Root Commitment to Trust Ledger"}</span>
                    </button>
                  </div>

                  {isAnchored && (
                    <div className="mt-2 rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-2 text-[10px] text-emerald-300 space-y-0.5">
                      <p className="font-bold">Commitment Confirmed: Block #18492015</p>
                      <p className="text-slate-400 truncate">Ref: 0x9f8e7d6c5b4a3928172635441a2b3c4d5e6f7a8b9c0d1e2f</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Decentralized Revocation Switchboard Info & Interactive Console */}
          <div className="rounded-2xl border border-amber-500/30 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono">
              <ShieldAlert className="h-4 w-4" />
              <span>Decentralized Revocation Switchboard (Attack 6 Test)</span>
            </div>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Revoking an issued qualification records an official nullifier in the repository registry. Verifiers instantly reject tampered or revoked qualifications worldwide with a 0.0 active trust score.
            </p>

            <form onSubmit={handleDirectRevoke} className="space-y-2 border-t border-slate-800/80 pt-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Target Credential ID to Revoke:</label>
                <input
                  type="text"
                  value={revokeInputId}
                  onChange={(e) => setRevokeInputId(e.target.value)}
                  placeholder="e.g. VM-DEMO-001"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-amber-300 font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Formal Legal Reason:</label>
                <input
                  type="text"
                  value={revokeReason}
                  onChange={(e) => setRevokeReason(e.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-600 focus:border-amber-500 focus:outline-none font-sans"
                />
              </div>
              <button
                type="submit"
                disabled={isRevoking}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-rose-500 font-sans shadow-md shadow-rose-900/30"
              >
                <AlertOctagon className="h-4 w-4" />
                <span>{isRevoking ? "Broadcasting Revocation..." : "Execute Institutional Revocation"}</span>
              </button>

              {revokeFeedback && (
                <div className={`p-2 rounded text-[11px] font-mono ${
                  revokeFeedback.type === 'success' ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800' : 'bg-rose-950/60 text-rose-300 border border-rose-800'
                }`}>
                  {revokeFeedback.message}
                </div>
              )}
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
