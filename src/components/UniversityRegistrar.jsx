import React, { useState } from "react";
import { Database, ShieldAlert, Check, RefreshCw, Key, AlertOctagon } from "lucide-react";
import { REGISTERED_INSTITUTIONS } from "../data/mockData";
import { buildMerkleTree } from "../utils/cryptoUtils";
import { apiService } from "../services/apiService";

export default function UniversityRegistrar() {
  const [selectedInst, setSelectedInst] = useState(REGISTERED_INSTITUTIONS[0]);
  const [students, setStudents] = useState([
    { id: 1, name: "Taylor Smith", degree: "B.S. Computer Science", gpa: "3.82", date: "2024-05-28", credentialId: "VM-DEMO-001" },
    { id: 2, name: "Liam Chen", degree: "B.S. Electrical Engineering", gpa: "3.88", date: "2024-05-28" },
    { id: 3, name: "Sophia Patel", degree: "M.S. Distributed Systems", gpa: "3.95", date: "2024-05-28" },
    { id: 4, name: "Carlos Mendez", degree: "B.S. Data Science", gpa: "3.72", date: "2024-05-28" }
  ]);
  const [newStudent, setNewStudent] = useState({ name: "", degree: "", gpa: "", date: "2024-06-01" });
  const [isBuildingTree, setIsBuildingTree] = useState(false);
  const [merkleResult, setMerkleResult] = useState(null);

  // Direct revocation state
  const [revokeInputId, setRevokeInputId] = useState("VM-DEMO-001");
  const [revokeReason, setRevokeReason] = useState("Academic integrity infraction confirmed by registrar inquiry.");
  const [revokeFeedback, setRevokeFeedback] = useState(null);
  const [isRevoking, setIsRevoking] = useState(false);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.degree || !newStudent.gpa) return;
    setStudents([...students, { ...newStudent, id: Date.now() }]);
    setNewStudent({ name: "", degree: "", gpa: "", date: "2024-06-01" });
    setMerkleResult(null);
  };

  const handleBuildMerkleTree = async () => {
    setIsBuildingTree(true);
    const leaves = students.map(s => `${s.name}-${s.degree}-${s.gpa}-${s.date}-${selectedInst.code}`);
    const tree = await buildMerkleTree(leaves);
    setTimeout(() => {
      setMerkleResult(tree);
      setIsBuildingTree(false);
    }, 300);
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
          message: `✓ Credential ${revokeInputId.trim()} officially REVOKED. Repository nullifier recorded. Active trust score strictly zeroes to 0.0.`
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

  return (
    <div className="space-y-8">
      {/* 1. Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          Institution Registry
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Accredited universities, registered Ed25519 public keys, and administrative credential nullification.
        </p>
      </div>

      {/* 2. Registered Universities Table */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
          Demonstration Institution Registry
        </div>

        <div className="enterprise-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500 uppercase">
              <tr>
                <th className="px-4 py-3">Institution Name</th>
                <th className="px-4 py-3">Code</th>
                <th className="hidden md:table-cell px-4 py-3">Accreditation Body</th>
                <th className="px-4 py-3">Public Key Fingerprint</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {REGISTERED_INSTITUTIONS.map((inst) => (
                <tr 
                  key={inst.code}
                  onClick={() => setSelectedInst(inst)}
                  className={`cursor-pointer transition-colors ${
                    selectedInst.code === inst.code ? "bg-neutral-50 font-medium" : "hover:bg-neutral-50/75"
                  }`}
                >
                  <td className="px-4 py-3 text-neutral-900">
                    {inst.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                    {inst.code}
                  </td>
                  <td className="hidden md:table-cell px-4 py-3 text-xs text-neutral-600">
                    {inst.accreditation}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-500 truncate max-w-[160px]">
                    {inst.publicKey.slice(0, 24)}...
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                      ✓ Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Registrar Revocation Switchboard */}
      <div className="enterprise-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <div>
            <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
              Administrative Credential Revocation Switchboard
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">
              Execute real-time administrative revocation. Nullifies verification and zeroes VeriScore immediately.
            </p>
          </div>
          <span className="rounded bg-neutral-100 px-2 py-0.5 text-[10px] font-mono text-neutral-700 border border-neutral-200">
            REGISTRAR AUTHORITY
          </span>
        </div>

        <form onSubmit={handleDirectRevoke} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-3">
            <label className="text-[11px] text-neutral-600 block mb-1">Credential ID to Revoke</label>
            <input
              type="text"
              value={revokeInputId}
              onChange={e => setRevokeInputId(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-mono text-neutral-900 focus:border-black focus:outline-none"
              placeholder="VM-DEMO-001"
            />
          </div>

          <div className="sm:col-span-7">
            <label className="text-[11px] text-neutral-600 block mb-1">Formal Reason / Disciplinary Reference</label>
            <input
              type="text"
              value={revokeReason}
              onChange={e => setRevokeReason(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-900 focus:border-black focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isRevoking}
              className="w-full rounded-md bg-neutral-900 px-3 py-2 text-xs font-medium text-white hover:bg-black transition"
            >
              {isRevoking ? "Revoking..." : "Revoke Credential"}
            </button>
          </div>
        </form>

        {revokeFeedback && (
          <div className={`rounded-lg p-3 text-xs border ${
            revokeFeedback.type === "success" 
              ? "bg-neutral-100 border-neutral-300 text-neutral-900 font-medium" 
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}>
            {revokeFeedback.message}
          </div>
        )}
      </div>

      {/* 4. Cohort Merkle Batch Generator */}
      <div className="enterprise-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <div>
            <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
              Cohort Batch Merkle Commitment Generator
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">
              Construct a binary Merkle tree aggregating student cohort leaves into a root commitment for {selectedInst.name}.
            </p>
          </div>
          <button
            onClick={handleBuildMerkleTree}
            disabled={isBuildingTree}
            className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 transition"
          >
            <RefreshCw className={`h-3 w-3 ${isBuildingTree ? "animate-spin" : ""}`} />
            <span>{isBuildingTree ? "Building Tree..." : "Generate Merkle Tree"}</span>
          </button>
        </div>

        {/* Students in Cohort */}
        <div className="space-y-2">
          <div className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
            Cohort Candidates ({students.length})
          </div>

          <div className="divide-y divide-neutral-100 border border-neutral-200 rounded-lg overflow-hidden">
            {students.map((st) => (
              <div key={st.id} className="p-3 bg-white flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-neutral-900">{st.name}</span>
                  <span className="text-neutral-500 ml-2">({st.degree} • GPA: {st.gpa})</span>
                </div>
                <span className="font-mono text-[10px] text-neutral-400">
                  {st.credentialId || "Cohort Leaf"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {merkleResult && (
          <div className="rounded-lg bg-neutral-50 p-4 border border-neutral-200 space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between font-bold text-neutral-900 font-sans">
              <span>Merkle Root Commitment Generated</span>
              <span className="text-[10px] bg-neutral-200 text-neutral-800 px-2 py-0.5 rounded font-mono">
                {merkleResult.leaves.length} Cohort Leaves
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[10px]">Root Hash:</span>
              <span className="text-neutral-950 font-bold select-all break-all">{merkleResult.root}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
