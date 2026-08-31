import React from "react";
import { ShieldCheck, Zap, Lock, Globe, ArrowRight } from "lucide-react";
import { TEST_SCENARIOS } from "../data/mockData";

export default function HeroBanner({ selectedScenario, onSelectScenario }) {
  const pipeline = [
    "UPLOAD", "EXTRACT", "FORENSICS", "CRYPTOGRAPHY", "ISSUER CHECK", "REVOCATION", "AI EXPLANATION"
  ];

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 py-8 px-4">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          
          {/* Top Tagline Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-bold text-cyan-300 mb-3 shadow-lg shadow-cyan-500/10">
            <span>A TRUST LAYER FOR ACADEMIC CREDENTIALS</span>
          </div>

          {/* Main Headline */}
          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-tight">
            Verify the Credential.{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Trust the Evidence.
            </span>
          </h1>

          {/* Defensible Subtitle */}
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base leading-relaxed font-sans">
            Academic credential verification becomes difficult when employers and institutions must validate qualifications originating from multiple universities. VeriMatrix combines <strong className="text-cyan-400 font-semibold">Error Level Analysis (ELA)</strong>, <strong className="text-emerald-400 font-semibold">SHA-256 Merkle proofs</strong>, and <strong className="text-purple-400 font-semibold">transfer credit reconciliation</strong>.
          </p>

          {/* Verification Pipeline Ticker */}
          <div className="mt-5 hidden md:flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-4 py-2 text-[10px] font-mono text-slate-400 shadow-inner">
            <span className="text-slate-500 font-bold">VERIFICATION PIPELINE:</span>
            {pipeline.map((stage, i) => (
              <React.Fragment key={stage}>
                <span className="text-cyan-300 font-semibold">{stage}</span>
                {i < pipeline.length - 1 && <ArrowRight className="h-3 w-3 text-slate-600" />}
              </React.Fragment>
            ))}
            <span className="text-slate-600">→</span>
            <span className="text-emerald-400 font-bold">RESULT</span>
          </div>

          {/* 1-Click Demonstration Scenarios */}
          <div className="mt-6 w-full max-w-4xl rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 shadow-2xl backdrop-blur-xl">
            <div className="mb-2.5 flex items-center justify-between px-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                🎯 Demonstration Test Vectors:
              </span>
              <span className="text-[11px] text-slate-500 font-mono">Fictional demonstration datasets</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {TEST_SCENARIOS.map((scenario) => {
                const isSelected = selectedScenario.id === scenario.id;
                let badgeColor = "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
                if (scenario.badgeType === "danger") badgeColor = "bg-rose-500/20 text-rose-300 border-rose-500/30";
                if (scenario.badgeType === "warning") badgeColor = "bg-amber-500/20 text-amber-300 border-amber-500/30";
                if (scenario.badgeType === "mesh") badgeColor = "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";

                return (
                  <button
                    key={scenario.id}
                    onClick={() => onSelectScenario(scenario)}
                    className={`group flex flex-col items-start justify-between rounded-xl p-3 text-left transition-all border ${
                      isSelected
                        ? "border-cyan-400 bg-slate-800 shadow-lg ring-1 ring-cyan-400/50"
                        : "border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between mb-1.5">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border font-semibold ${badgeColor}`}>
                        {scenario.badge}
                      </span>
                      {isSelected && (
                        <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-100 group-hover:text-white line-clamp-1 font-sans">
                      {scenario.name}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">
                      {scenario.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
