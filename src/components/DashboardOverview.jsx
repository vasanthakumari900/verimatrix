import React from "react";
import { ShieldCheck, AlertTriangle, XCircle, ArrowUpRight, CheckCircle, Search, Award, Users, FileText } from "lucide-react";
import { TEST_SCENARIOS } from "../data/mockData";

export default function DashboardOverview({ onNavigateTab, onSelectScenario }) {
  const recentActivities = [
    {
      id: "VM-DEMO-001",
      candidate: "Taylor Smith",
      degree: "B.S. Computer Science",
      institution: "Northstar Institute of Technology",
      status: "VERIFIED",
      statusLabel: "Verified",
      score: 97.4,
      date: "Today, 09:42",
      scenario: TEST_SCENARIOS.find(s => s.id === "scenario-genuine")
    },
    {
      id: "VM-DEMO-002",
      candidate: "Alex Miller",
      degree: "B.S. Software Engineering",
      institution: "Meridian Technical University",
      status: "SUSPICIOUS",
      statusLabel: "Suspicious",
      score: 12.2,
      date: "Today, 09:40",
      scenario: TEST_SCENARIOS.find(s => s.id === "scenario-forged")
    },
    {
      id: "VM-DEMO-003",
      candidate: "Jordan Lee",
      degree: "B.A. Economics",
      institution: "Aura State University",
      status: "REVOKED",
      statusLabel: "Revoked",
      score: 0.0,
      date: "Yesterday",
      scenario: TEST_SCENARIOS.find(s => s.id === "scenario-revoked")
    },
    {
      id: "VM-DEMO-004",
      candidate: "Elena Rostova",
      degree: "Dual Specialization Mesh",
      institution: "Multi-Institution Consortium",
      status: "VERIFIED",
      statusLabel: "Verified",
      score: 97.4,
      date: "Yesterday",
      scenario: TEST_SCENARIOS.find(s => s.id === "scenario-multicampus")
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          Good morning.
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Credential verification overview and institutional trust telemetry.
        </p>
      </div>

      {/* 4 Key Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="enterprise-card p-5">
          <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Credentials Verified
          </div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">
            24
          </div>
          <div className="mt-1 text-xs text-neutral-400">
            +4 in the last 24 hours
          </div>
        </div>

        <div className="enterprise-card p-5">
          <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Suspicious
          </div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-rose-600">
            3
          </div>
          <div className="mt-1 text-xs text-neutral-400">
            Cryptographic/forensic alerts
          </div>
        </div>

        <div className="enterprise-card p-5">
          <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Revoked
          </div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-neutral-800">
            2
          </div>
          <div className="mt-1 text-xs text-neutral-400">
            Registrar nullifications
          </div>
        </div>

        <div className="enterprise-card p-5">
          <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Average VeriScore
          </div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">
            91.6
          </div>
          <div className="mt-1 text-xs text-neutral-400">
            Across active credentials
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
          Quick Actions
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigateTab("verifier")}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            <Search className="h-4 w-4" />
            <span>Verify Credential</span>
          </button>

          <button
            onClick={() => onNavigateTab("passport")}
            className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
          >
            <Award className="h-4 w-4" />
            <span>Open Passport</span>
          </button>

          <button
            onClick={() => onNavigateTab("recruiter")}
            className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
          >
            <Users className="h-4 w-4" />
            <span>Recruiter Radar</span>
          </button>
        </div>
      </div>

      {/* Recent Verification Activity Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
            Recent Verification Activity
          </div>
          <button
            onClick={() => onNavigateTab("recruiter")}
            className="text-xs font-medium text-neutral-600 hover:text-black flex items-center gap-1"
          >
            <span>View all</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        <div className="enterprise-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500 uppercase">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Credential ID</th>
                <th className="hidden sm:table-cell px-4 py-3">Institution</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">VeriScore</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {recentActivities.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-50/75 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-neutral-900">{item.candidate}</div>
                    <div className="text-xs text-neutral-500">{item.degree}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                    {item.id}
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3 text-neutral-600 text-xs">
                    {item.institution}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                      item.status === "VERIFIED" 
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200" 
                        : item.status === "SUSPICIOUS"
                          ? "bg-rose-50 text-rose-800 border border-rose-200"
                          : "bg-neutral-100 text-neutral-700 border border-neutral-200"
                    }`}>
                      {item.status === "VERIFIED" && <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>}
                      {item.status === "SUSPICIOUS" && <span className="h-1.5 w-1.5 rounded-full bg-rose-600"></span>}
                      {item.status === "REVOKED" && <span className="h-1.5 w-1.5 rounded-full bg-neutral-600"></span>}
                      {item.statusLabel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-neutral-900">
                    {item.score.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => {
                        if (item.scenario) {
                          onSelectScenario(item.scenario);
                        }
                        onNavigateTab("verifier");
                      }}
                      className="text-xs font-medium text-neutral-900 underline hover:text-neutral-600"
                    >
                      Inspect
                    </button>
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
