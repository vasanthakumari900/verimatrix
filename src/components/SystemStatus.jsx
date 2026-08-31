import React from "react";
import { Activity, CheckCircle2, ShieldCheck, Cpu, Database, FileText, Sparkles } from "lucide-react";

export default function SystemStatus() {
  const services = [
    { name: "Verification Engine", status: "ONLINE", latency: "14ms", icon: ShieldCheck, color: "text-emerald-400" },
    { name: "Forensic ELA Engine", status: "ONLINE", latency: "82ms", icon: Sparkles, color: "text-cyan-400" },
    { name: "Cryptographic Engine", status: "ONLINE", latency: "6ms", icon: Cpu, color: "text-emerald-400" },
    { name: "Credential Registry", status: "ONLINE (Prototype)", latency: "24ms", icon: Database, color: "text-purple-400" },
    { name: "AI Evidence Copilot", status: "ONLINE", latency: "120ms", icon: Activity, color: "text-cyan-400" },
    { name: "PDF Audit Service", status: "ONLINE", latency: "45ms", icon: FileText, color: "text-emerald-400" }
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
            VeriMatrix Verification Infrastructure
          </h3>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Prototype Environment
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {services.map((svc, i) => {
          const Icon = svc.icon;
          return (
            <div key={i} className="rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`h-4 w-4 ${svc.color}`} />
                <span className="text-[9px] font-mono text-slate-500">{svc.latency}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-white font-sans truncate">{svc.name}</p>
                <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  {svc.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
