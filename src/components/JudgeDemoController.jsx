import React, { useState } from "react";
import { Play, ChevronRight, ChevronLeft, RotateCcw, Sparkles, ShieldCheck, AlertTriangle, XCircle, Award } from "lucide-react";
import { TEST_SCENARIOS } from "../data/mockData";

export default function JudgeDemoController({ 
  onSelectScenario, 
  onNavigateTab, 
  activeTab,
  currentScenario 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const demoSteps = [
    {
      id: "step-1",
      title: "1. Forged GPA Scenario",
      instruction: "Select Meridian Tech transcript with altered GPA (3.92 altered from 2.45).",
      action: () => {
        const scenario = TEST_SCENARIOS.find(s => s.id === "scenario-forged");
        onSelectScenario(scenario);
        onNavigateTab("verifier");
      }
    },
    {
      id: "step-2",
      title: "2. ELA Forensic Lens Reveal",
      instruction: "Inspect the glowing red Error Level Analysis heatmap highlighting altered GPA coordinates [420, 398].",
      action: () => {
        const scenario = TEST_SCENARIOS.find(s => s.id === "scenario-forged");
        onSelectScenario(scenario);
        onNavigateTab("verifier");
      }
    },
    {
      id: "step-3",
      title: "3. Cryptographic Hash Mismatch",
      instruction: "Observe SHA-256 Merkle root rejection and transparent VeriScore (18.2 / 100).",
      action: () => {
        onNavigateTab("verifier");
      }
    },
    {
      id: "step-4",
      title: "4. AI Evidence Reasoning",
      instruction: "VeriCopilot analyzes structured forensic signals and explains the forgery in plain English.",
      action: () => {
        onNavigateTab("copilot");
      }
    },
    {
      id: "step-5",
      title: "5. Genuine Credential Verification",
      instruction: "Switch to authentic Northstar Tech degree: all 6 cryptographic and forensic checks pass (VeriScore: 98.4 / 100).",
      action: () => {
        const scenario = TEST_SCENARIOS.find(s => s.id === "scenario-genuine");
        onSelectScenario(scenario);
        onNavigateTab("verifier");
      }
    },
    {
      id: "step-6",
      title: "6. Multi-Institution Passport",
      instruction: "Demonstrate Elena Rostova's unified passport reconciling credits across 3 institutions.",
      action: () => {
        onNavigateTab("passport");
      }
    },
    {
      id: "step-7",
      title: "7. Transfer Credit Reconciliation Bridge",
      instruction: "Inspect automated curriculum mapping resolving course equivalencies and duplicate credits.",
      action: () => {
        onNavigateTab("transfer");
      }
    },
    {
      id: "step-8",
      title: "8. Bulk Credential Verification",
      instruction: "Demonstrate batch screening across candidate pools with automated risk classification.",
      action: () => {
        onNavigateTab("recruiter");
      }
    }
  ];

  const handleNext = () => {
    if (stepIndex < demoSteps.length - 1) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      demoSteps[nextIdx].action();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      const prevIdx = stepIndex - 1;
      setStepIndex(prevIdx);
      demoSteps[prevIdx].action();
    }
  };

  const handleStartDemo = () => {
    setIsOpen(true);
    setStepIndex(0);
    demoSteps[0].action();
  };

  const handleResetDemo = () => {
    const genuine = TEST_SCENARIOS.find(s => s.id === "scenario-genuine");
    onSelectScenario(genuine);
    onNavigateTab("verifier");
    setStepIndex(0);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={handleStartDemo}
          className="flex items-center gap-2 rounded-2xl border border-cyan-400/50 bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-2xl shadow-cyan-900/50 transition hover:scale-105 hover:from-cyan-500 hover:to-blue-500"
        >
          <Sparkles className="h-4 w-4 animate-spin text-slate-950" />
          <span>Launch 2-Min Judge Demo Controller</span>
        </button>
      </div>
    );
  }

  const currentStep = demoSteps[stepIndex];

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[480px] z-50 rounded-2xl border border-cyan-500/50 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-2xl text-xs font-sans">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span className="font-bold text-white font-mono">
            🎬 JUDGE DEMO: Step {stepIndex + 1} of {demoSteps.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetDemo}
            className="text-slate-400 hover:text-white font-mono text-[11px] flex items-center gap-1"
            title="Reset to Genuine Scenario"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
          <span className="text-slate-700">|</span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-500 hover:text-slate-300 font-mono text-[11px]"
          >
            ✕ Close
          </button>
        </div>
      </div>

      {/* Quick Direct Scenario Switchers */}
      <div className="grid grid-cols-3 gap-1.5 mb-2 font-mono text-[10px]">
        <button
          onClick={() => {
            const sc = TEST_SCENARIOS.find(s => s.id === "scenario-genuine");
            onSelectScenario(sc);
            onNavigateTab("verifier");
          }}
          className="rounded bg-slate-900 border border-slate-800 hover:border-emerald-500 text-emerald-300 px-2 py-1 truncate"
        >
          ✓ 1. Genuine
        </button>
        <button
          onClick={() => {
            const sc = TEST_SCENARIOS.find(s => s.id === "scenario-forged");
            onSelectScenario(sc);
            onNavigateTab("verifier");
          }}
          className="rounded bg-slate-900 border border-slate-800 hover:border-rose-500 text-rose-300 px-2 py-1 truncate"
        >
          ⚠ 2. Forged GPA
        </button>
        <button
          onClick={() => {
            const sc = TEST_SCENARIOS.find(s => s.id === "scenario-revoked");
            onSelectScenario(sc);
            onNavigateTab("verifier");
          }}
          className="rounded bg-slate-900 border border-slate-800 hover:border-amber-500 text-amber-300 px-2 py-1 truncate"
        >
          ⚫ 3. Revoked
        </button>
      </div>

      <div className="space-y-1 my-2">
        <h4 className="font-bold text-cyan-300 text-xs">{currentStep.title}</h4>
        <p className="text-slate-300 text-[11px] leading-relaxed">{currentStep.instruction}</p>
      </div>

      {/* Controller Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800 mt-3">
        <button
          onClick={handlePrev}
          disabled={stepIndex === 0}
          className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-800 disabled:opacity-30"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <span className="font-mono text-[10px] text-slate-500">
          {Math.round(((stepIndex + 1) / demoSteps.length) * 100)}% Complete
        </span>

        <button
          onClick={handleNext}
          disabled={stepIndex === demoSteps.length - 1}
          className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-1.5 text-[11px] font-bold text-slate-950 shadow transition hover:from-cyan-400 hover:to-blue-500 disabled:opacity-30"
        >
          <span>Next Step</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
