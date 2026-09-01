import React, { useState, useEffect } from "react";
import { PROTOTYPE_LEDGER_EVENTS } from "../data/mockData";
import { apiService } from "../services/apiService";

export default function LedgerExplorer() {
  const [filterType, setFilterType] = useState("ALL");
  const [events, setEvents] = useState([
    {
      time: "Today, 09:42:21",
      event: "Credential Verified",
      credentialId: "VM-DEMO-001",
      institution: "Northstar Institute of Technology",
      status: "PASS",
      hash: "0x8a4f91c2..."
    },
    {
      time: "Today, 09:43:12",
      event: "Verification Failed",
      credentialId: "VM-DEMO-002",
      institution: "Meridian Technical University",
      status: "FAIL",
      hash: "0x4b72d812..."
    },
    {
      time: "Today, 09:45:02",
      event: "Credential Revoked",
      credentialId: "VM-DEMO-003",
      institution: "Aura State University",
      status: "REVOKED",
      hash: "0x9812eac1..."
    },
    {
      time: "Yesterday, 16:30:00",
      event: "Cohort Merkle Anchored",
      credentialId: "VM-COHORT-2024",
      institution: "Apex Polytechnic Institute",
      status: "PASS",
      hash: "0x12a8ef71..."
    },
    {
      time: "Yesterday, 14:15:22",
      event: "Transfer Evaluation Logged",
      credentialId: "VM-TRANSFER-081",
      institution: "Northstar Institute of Technology",
      status: "PASS",
      hash: "0x65cd19a4..."
    }
  ]);

  useEffect(() => {
    async function loadAuditLogs() {
      try {
        const res = await apiService.getAuditLogs();
        if (res?.data && res.data.length > 0) {
          const mapped = res.data.map(log => ({
            time: new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            event: log.action.replace(/_/g, " "),
            credentialId: log.entityId || "SYSTEM",
            institution: log.actor || "Demonstration Registrar",
            status: log.action.includes("FAILED") ? "FAIL" : log.action.includes("REVOKED") ? "REVOKED" : "PASS",
            hash: (log.details && log.details.hash) ? log.details.hash.slice(0, 16) + "..." : "0x00..."
          }));
          setEvents(mapped);
        }
      } catch (e) {
        // Fallback to seeded prototype events
      }
    }
    loadAuditLogs();
  }, []);

  const filteredEvents = events.filter(e => {
    if (filterType === "ALL") return true;
    if (filterType === "VERIFIED") return e.status === "PASS";
    if (filterType === "FAILED") return e.status === "FAIL";
    if (filterType === "REVOKED") return e.status === "REVOKED";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Audit Logs
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Append-only verification integrity logs and institutional commitment events.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {["ALL", "VERIFIED", "FAILED", "REVOKED"].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                filterType === type 
                  ? "bg-black text-white" 
                  : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Audit Table */}
      <div className="enterprise-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500 uppercase">
            <tr>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3 font-mono">Credential ID</th>
              <th className="hidden md:table-cell px-4 py-3">Institution / Actor</th>
              <th className="px-4 py-3 text-right">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredEvents.map((item, idx) => (
              <tr key={idx} className="hover:bg-neutral-50/75 transition-colors">
                <td className="px-4 py-3 text-xs text-neutral-500 font-mono">
                  {item.time}
                </td>
                <td className="px-4 py-3 font-medium text-neutral-900 text-xs">
                  {item.event}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                  {item.credentialId}
                </td>
                <td className="hidden md:table-cell px-4 py-3 text-xs text-neutral-600">
                  {item.institution}
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                    item.status === "PASS" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" :
                    item.status === "FAIL" ? "bg-rose-50 text-rose-800 border border-rose-200" :
                    "bg-neutral-100 text-neutral-700 border border-neutral-200"
                  }`}>
                    {item.status === "PASS" ? "✓ Pass" : item.status === "FAIL" ? "✗ Failed" : "⚫ Revoked"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
