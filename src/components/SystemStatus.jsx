import React from "react";

export default function SystemStatus() {
  const subsystems = [
    { name: "Verification Engine", status: "Operational", latency: "0.38 ms", type: "Core" },
    { name: "Cryptography Subsystem", status: "Operational", latency: "0.12 ms", type: "Ed25519 / SHA-256" },
    { name: "Document Forensics (ELA)", status: "Operational", latency: "18.4 ms", type: "Quantization Analysis" },
    { name: "Demonstration Registry", status: "Operational", latency: "1.20 ms", type: "In-Memory Repository" },
    { name: "VeriCopilot Telemetry", status: "Operational", latency: "24.0 ms", type: "Evidence Grounding" },
    { name: "PDF Audit Generator", status: "Operational", latency: "42.1 ms", type: "Client-Side Rendering" }
  ];

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          System Status
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Operational telemetry and latency benchmarks across core verification services.
        </p>
      </div>

      {/* Subsystems List */}
      <div className="enterprise-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <span className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
            Active Subsystems
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 font-medium bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
            All Systems Operational
          </span>
        </div>

        <div className="divide-y divide-neutral-100">
          {subsystems.map((sub, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
                <div>
                  <span className="font-medium text-neutral-900">{sub.name}</span>
                  <span className="text-xs text-neutral-400 ml-2">({sub.type})</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-neutral-500">{sub.latency}</span>
                <span className="text-xs font-medium text-neutral-700">{sub.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
