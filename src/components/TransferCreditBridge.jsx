import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertTriangle, XCircle, RefreshCw, GitFork, BookOpen, Layers, Sparkles, Sliders } from "lucide-react";
import { TRANSFER_CREDIT_EVALUATIONS } from "../data/mockData";
import confetti from "canvas-confetti";

export default function TransferCreditBridge() {
  const [evaluations, setEvaluations] = useState(TRANSFER_CREDIT_EVALUATIONS);
  const [selectedEval, setSelectedEval] = useState(evaluations[0]);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // New transfer credit test form state
  const [sourceInst, setSourceInst] = useState("Meridian Technical University");
  const [targetInst, setTargetInst] = useState("Northstar Institute of Technology");
  const [courseName, setCourseName] = useState("CS-201: Systems Programming & Architecture");
  const [credits, setCredits] = useState("4");

  const handleRunEvaluation = (e) => {
    e.preventDefault();
    setIsEvaluating(true);

    setTimeout(() => {
      const newEval = {
        id: `eval-${Date.now()}`,
        studentName: "Custom Candidate",
        sourceInstitution: sourceInst,
        targetInstitution: targetInst,
        sourceCourse: courseName,
        sourceCredits: parseInt(credits) || 4,
        targetCourse: `${targetInst === "Northstar Institute of Technology" ? "CS-401: Distributed & System Structures" : "CS-201: Core Systems"}`,
        targetCredits: parseInt(credits) || 4,
        syllabusMatchPercentage: 92,
        status: "ACCEPTED",
        badgeColor: "emerald",
        reason: `Automated curriculum mapping verified against ${targetInst} registrar transfer catalog. Topic match: 92% (Memory hierarchy, Assembly, C programming, parallelism).`
      };

      setEvaluations([newEval, ...evaluations]);
      setSelectedEval(newEval);
      setIsEvaluating(false);

      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
    }, 600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
              CROSS-INSTITUTIONAL SETTLEMENT
            </span>
            <span className="text-xs text-slate-400 font-mono">AUTOMATED CREDIT RECONCILIATION</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Transfer Credit & Curriculum Bridge
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Evaluates course equivalencies across multiple universities to prevent credit duplication, transcript tampering, and prerequisite gaps.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Evaluation Matrix (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between font-mono">
              <span>Transfer Credit Evaluation Scenarios ({evaluations.length})</span>
              <span className="text-[10px] font-mono text-cyan-400">MULTI-INSTITUTION RECONCILIATION</span>
            </h3>

            <div className="space-y-3">
              {evaluations.map((evalItem) => {
                const isSelected = selectedEval.id === evalItem.id;
                const isAccepted = evalItem.status.startsWith("ACCEPTED");
                const isDuplicate = evalItem.status === "DUPLICATE_CREDIT";
                const isRejected = evalItem.status.startsWith("REJECTED");

                return (
                  <div
                    key={evalItem.id}
                    onClick={() => setSelectedEval(evalItem)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition ${
                      isSelected
                        ? "border-cyan-400 bg-slate-800/90 shadow-lg ring-1 ring-cyan-400/50"
                        : "border-slate-800 bg-slate-950/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{evalItem.studentName}</span>
                        <span className="text-slate-500 text-[10px]">|</span>
                        <span className="text-[11px] text-slate-400">{evalItem.sourceInstitution} → {evalItem.targetInstitution}</span>
                      </div>

                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        isAccepted ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" :
                        isDuplicate ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                        "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                      }`}>
                        {evalItem.status.replace(/_/g, " ")}
                      </span>
                    </div>

                    {/* Course Transfer Diagram */}
                    <div className="flex items-center gap-2 text-xs font-mono bg-slate-900/90 rounded-lg p-2 border border-slate-800">
                      <div className="flex-1 truncate">
                        <span className="text-slate-500 block text-[9px]">Origin Course ({evalItem.sourceCredits} cr):</span>
                        <span className="text-cyan-300 truncate">{evalItem.sourceCourse}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
                      <div className="flex-1 truncate">
                        <span className="text-slate-500 block text-[9px]">Target Equivalent ({evalItem.targetCredits} cr):</span>
                        <span className="text-slate-200 truncate">{evalItem.targetCourse}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* New Transfer Evaluation Form */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5 font-mono">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span>Simulate Course Transfer Evaluation</span>
            </h4>

            <form onSubmit={handleRunEvaluation} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Source Institution:</label>
                  <input
                    type="text"
                    value={sourceInst}
                    onChange={(e) => setSourceInst(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Target Institution:</label>
                  <input
                    type="text"
                    value={targetInst}
                    onChange={(e) => setTargetInst(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="text-slate-400 block mb-1">Source Course Name & Code:</label>
                  <input
                    type="text"
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Credits:</label>
                  <input
                    type="text"
                    value={credits}
                    onChange={(e) => setCredits(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isEvaluating}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg transition hover:from-cyan-400 hover:to-blue-500 font-sans"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isEvaluating ? "animate-spin" : ""}`} />
                <span>{isEvaluating ? "Reconciling Syllabi..." : "Run Transfer Credit Evaluation"}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Detailed AI Curriculum Reconciliation Explanation (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between font-mono">
              <span>Curriculum Match Engine</span>
              <span className="text-[10px] font-mono text-emerald-400">SYLLABUS MATCH: {selectedEval.syllabusMatchPercentage}%</span>
            </h3>

            {/* Checklist of Curriculum Factors */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2 text-xs font-mono mb-3">
              <div className="flex items-center justify-between text-slate-300">
                <span>Course Title Match:</span>
                <span className="text-emerald-400 font-bold">✓ PASSED</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Credit Hours Match:</span>
                <span className="text-emerald-400 font-bold">✓ PASSED ({selectedEval.sourceCredits} cr)</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Syllabus Content Overlap:</span>
                <span className="text-cyan-400 font-bold">{selectedEval.syllabusMatchPercentage}%</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Prerequisite Validation:</span>
                <span className={selectedEval.status.includes("PREREQUISITE") ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>
                  {selectedEval.status.includes("PREREQUISITE") ? "✗ FAILED" : "✓ PASSED"}
                </span>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-[10px]">Evaluation Result:</span>
                  <span className={`font-bold ${
                    selectedEval.status.startsWith("ACCEPTED") ? "text-emerald-400" :
                    selectedEval.status === "DUPLICATE_CREDIT" ? "text-amber-400" : "text-rose-400"
                  }`}>
                    {selectedEval.status}
                  </span>
                </div>

                <div className="border-t border-slate-800 pt-2 text-[11px] text-slate-300 font-sans leading-relaxed">
                  <span className="text-slate-500 block font-mono text-[10px] mb-1">Reason & Evidence:</span>
                  {selectedEval.reason}
                </div>
              </div>

              {/* Multi-Institution Problem Statement Callout */}
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3 text-xs font-sans space-y-1">
                <span className="text-cyan-300 font-bold text-[11px] block font-mono">
                  🎯 Solving Multi-Institution Record Verification:
                </span>
                <p className="text-slate-300 text-[11px]">
                  When a student transfers between colleges or presents exchange coursework, VeriMatrix verifies the cryptographic leaf from the origin registrar and automatically checks syllabus equivalency catalogs to eliminate transfer credit fraud.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
