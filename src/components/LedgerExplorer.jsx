import React from "react";
import { Cpu, Server, CheckCircle2, Shield, Activity, Hash, Layers, Globe, ExternalLink, Info } from "lucide-react";
import { REGISTERED_INSTITUTIONS, PROTOTYPE_LEDGER_EVENTS } from "../data/mockData";

export default function LedgerExplorer() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-xs font-mono font-bold text-indigo-300 border border-indigo-500/30">
              TRUST LEDGER PROTOTYPE
            </span>
            <span className="text-xs text-slate-400 font-mono">DEMONSTRATION ENVIRONMENT</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Credential Trust Ledger Explorer
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time ledger tracking institutional SHA-256 Merkle root commitments, revocation events, and zero-knowledge proof evaluations.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          <Activity className="h-4 w-4 animate-pulse" />
          <span>Ledger State: Synced (Prototype)</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 font-mono">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-slate-500 text-[11px] block">Simulated Block Height</span>
          <span className="text-xl font-bold text-white">#18,492,015</span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-slate-500 text-[11px] block">Connected Campuses</span>
          <span className="text-xl font-bold text-cyan-400">6 Institutions</span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-slate-500 text-[11px] block">Verification Latency</span>
          <span className="text-xl font-bold text-emerald-400">120 ms</span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
          <span className="text-slate-500 text-[11px] block">Anchored Merkle Proofs</span>
          <span className="text-xl font-bold text-purple-400">1,248,930</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Registered Institutions (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between">
              <span>Demonstration Registrars</span>
              <span className="text-[10px] font-mono text-cyan-400">AUTHENTICATED KEYS</span>
            </h3>

            <div className="space-y-2.5">
              {REGISTERED_INSTITUTIONS.map((inst) => (
                <div 
                  key={inst.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3 hover:border-slate-700 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{inst.logo}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{inst.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono truncate max-w-[200px]">{inst.did}</p>
                    </div>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="text-emerald-400 font-bold block">{inst.reputationScore}%</span>
                    <span className="text-[10px] text-slate-500">Trust Score</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Merkle Commitment Stream (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between">
              <span>Committed Ledger Events</span>
              <span className="text-[10px] font-mono text-cyan-400">MERKLE COMMITMENTS</span>
            </h3>

            <div className="space-y-3 font-mono text-xs">
              {PROTOTYPE_LEDGER_EVENTS.map((tx, idx) => (
                <div 
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 hover:border-slate-700 transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-cyan-300 font-bold">
                        Block #{tx.blockNumber}
                      </span>
                      <span className="text-xs font-bold text-slate-200">{tx.institution}</span>
                    </div>

                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20 font-bold">
                      {tx.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-400">
                    <div>
                      <span className="text-slate-500 text-[10px] block">Action:</span>
                      <span className="text-indigo-300">{tx.action}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">Batch Volume:</span>
                      <span className="text-slate-200">{tx.count} Records</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-500 text-[10px] block">Committed Merkle Root:</span>
                      <span className="text-slate-300 truncate block">{tx.merkleRoot}</span>
                    </div>
                  </div>

                  <div className="mt-2 border-t border-slate-800/60 pt-2 flex items-center justify-between text-[10px] text-slate-500">
                    <span>Tx Reference: {tx.txHash}</span>
                    <span>{tx.timestamp}</span>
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
