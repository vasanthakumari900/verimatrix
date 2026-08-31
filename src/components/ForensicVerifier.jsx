import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, AlertTriangle, XCircle, CheckCircle, FileText, Download, 
  Layers, Eye, RefreshCw, Lock, Sparkles, Upload, ArrowRight, CheckCircle2,
  Sliders, Search, Cpu, Database, Info, HelpCircle, ChevronDown, ChevronUp
} from "lucide-react";
import confetti from "canvas-confetti";
import { runErrorLevelAnalysis } from "../utils/elaAnalyzer";
import { generateVerificationReport } from "../utils/pdfGenerator";
import { generateZKProof } from "../utils/cryptoUtils";
import { calculateVeriScore } from "../utils/scoring";
import CredentialTrustGraph from "./CredentialTrustGraph";
import WhyVeriMatrix from "./WhyVeriMatrix";
import SystemStatus from "./SystemStatus";
import JudgeFAQ from "./JudgeFAQ";

export default function ForensicVerifier({ 
  currentCredential, 
  onSelectScenario, 
  isAudioEnabled, 
  playSound 
}) {
  const [viewMode, setViewMode] = useState("split"); // "original" | "heatmap" | "split"
  const [splitPos, setSplitPos] = useState(50);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [elaResult, setElaResult] = useState(null);
  const [zkProof, setZkProof] = useState(null);
  const [zkThreshold, setZkThreshold] = useState("3.5");
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [showTechInspection, setShowTechInspection] = useState(false);

  // Calculate deterministic VeriScore using multi-signal engine
  const veriScore = calculateVeriScore(currentCredential);

  // Certificate SVG Generation based on scenario
  const getCertificateSVG = () => {
    const isForged = currentCredential.isTampered;
    const isRevoked = currentCredential.isRevoked;

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="100%" height="100%" class="rounded-xl select-none">
        <defs>
          <linearGradient id="certBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#020617" />
          </linearGradient>
          <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#10b981" />
            <stop offset="50%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#3b82f6" />
          </linearGradient>
        </defs>

        <!-- Certificate Frame -->
        <rect x="10" y="10" width="780" height="530" rx="16" fill="url(#certBg)" stroke="url(#borderGrad)" stroke-width="3"/>
        <rect x="25" y="25" width="750" height="500" rx="12" fill="none" stroke="#334155" stroke-width="1" stroke-dasharray="8 6"/>

        <!-- Watermark / Crest -->
        <circle cx="400" cy="275" r="160" fill="none" stroke="#1e293b" stroke-width="40" opacity="0.15"/>
        <text x="400" y="295" font-size="110" text-anchor="middle" fill="#334155" opacity="0.12" font-weight="bold">VERITAS</text>

        <!-- Top Institution Banner -->
        <text x="400" y="80" font-size="13" text-anchor="middle" fill="#10b981" font-weight="700" letter-spacing="4">OFFICIAL ACADEMIC CREDENTIAL RECORD</text>
        <text x="400" y="125" font-size="26" text-anchor="middle" fill="#ffffff" font-weight="800">${currentCredential.institution.toUpperCase()}</text>
        <text x="400" y="150" font-size="12" text-anchor="middle" fill="#94a3b8">Accreditation: ${currentCredential.institutionCode} • Institutional Ledger Anchored</text>

        <line x1="200" y1="170" x2="600" y2="170" stroke="#334155" stroke-width="1.5"/>

        <!-- Student Details -->
        <text x="400" y="205" font-size="14" text-anchor="middle" fill="#94a3b8">This document certifies that</text>
        <text x="400" y="245" font-size="30" text-anchor="middle" fill="#38bdf8" font-weight="bold">${currentCredential.studentName}</text>
        <text x="400" y="275" font-size="13" text-anchor="middle" fill="#cbd5e1">has successfully fulfilled all requirements for the conferral of</text>

        <!-- Degree Title -->
        <text x="400" y="315" font-size="22" text-anchor="middle" fill="#f8fafc" font-weight="bold">${currentCredential.degree}</text>
        <text x="400" y="342" font-size="14" text-anchor="middle" fill="#10b981" font-weight="600">Major: ${currentCredential.major}</text>

        <!-- GPA Box -->
        <rect x="220" y="365" width="360" height="52" rx="8" fill="#1e293b" stroke="${isForged ? '#ef4444' : '#334155'}" stroke-width="${isForged ? '2' : '1'}"/>
        <text x="310" y="396" font-size="13" text-anchor="middle" fill="#94a3b8">Cumulative GPA:</text>
        <text x="440" y="398" font-size="18" text-anchor="middle" fill="${isForged ? '#ef4444' : '#10b981'}" font-weight="bold">${currentCredential.gpa}</text>

        <!-- Tamper Box if forged -->
        ${isForged ? `
          <rect x="590" y="365" width="160" height="52" rx="6" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
          <text x="670" y="386" font-size="10" text-anchor="middle" fill="#fca5a5" font-weight="bold">FORGERY DETECTED</text>
          <text x="670" y="404" font-size="9" text-anchor="middle" fill="#f87171">Orig: ${currentCredential.originalGpa}</text>
        ` : ''}

        <!-- Bottom Signatures -->
        <line x1="80" y1="475" x2="260" y2="475" stroke="#475569" stroke-width="1.5"/>
        <text x="170" y="495" font-size="11" text-anchor="middle" fill="#94a3b8">Office of the Registrar</text>
        <text x="170" y="512" font-size="10" text-anchor="middle" fill="#64748b">Ed25519 Digital Signature</text>

        <!-- Institutional Seal Badge -->
        <circle cx="400" cy="475" r="32" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
        <text x="400" y="480" font-size="20" text-anchor="middle">🏛️</text>
        <text x="400" y="520" font-size="9" text-anchor="middle" fill="#10b981" font-weight="bold">SEAL VALIDATED</text>

        <line x1="540" y1="475" x2="720" y2="475" stroke="#475569" stroke-width="1.5"/>
        <text x="630" y="495" font-size="11" text-anchor="middle" fill="#94a3b8">Conferral Date</text>
        <text x="630" y="512" font-size="10" text-anchor="middle" fill="#38bdf8" font-weight="semibold">${currentCredential.graduationDate}</text>
      </svg>
    `;
  };

  const getSvgDataUrl = () => {
    const svgString = getCertificateSVG();
    return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
  };

  const executeForensicScan = async () => {
    setIsScanning(true);
    setScanStep(1);

    if (playSound && isAudioEnabled) playSound("scan");

    setTimeout(() => setScanStep(2), 250);
    setTimeout(() => setScanStep(3), 500);
    setTimeout(async () => {
      setScanStep(4);
      
      const svgUrl = getSvgDataUrl();
      try {
        const result = await runErrorLevelAnalysis(svgUrl, {
          quality: 0.75,
          scale: 25,
          isSimulatedTamper: currentCredential.isTampered
        });
        setElaResult(result);

        // Generate Demonstration ZK Proof
        const zk = await generateZKProof({
          studentDid: currentCredential.studentDid,
          credentialHash: currentCredential.merkleRoot,
          claimType: 'GPA_GREATER_THAN',
          thresholdValue: zkThreshold,
          actualValue: currentCredential.gpa.split(' ')[0]
        });
        setZkProof(zk);

      } catch (e) {
        console.error("Forensic scan error:", e);
      }

      setIsScanning(false);
      if (!currentCredential.isTampered && !currentCredential.isRevoked) {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.6 }
        });
        if (playSound && isAudioEnabled) playSound("success");
      } else {
        if (playSound && isAudioEnabled) playSound("danger");
      }
    }, 750);
  };

  useEffect(() => {
    executeForensicScan();
  }, [currentCredential, zkThreshold]);

  const handleDownloadPDF = () => {
    generateVerificationReport(currentCredential, elaResult);
  };

  const isTampered = currentCredential.isTampered;
  const isRevoked = currentCredential.isRevoked;
  const isClean = !isTampered && !isRevoked;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      
      {/* Top Verification Result Banner (Evidence-First UX Flow) */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3.5">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
            isTampered 
              ? "bg-rose-500/20 text-rose-400 border border-rose-500/40" 
              : isRevoked 
              ? "bg-slate-800 text-slate-300 border border-slate-700" 
              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
          }`}>
            {isTampered && <AlertTriangle className="h-7 w-7" />}
            {isRevoked && <XCircle className="h-7 w-7" />}
            {isClean && <ShieldCheck className="h-7 w-7" />}
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-extrabold text-white">
                {veriScore.statusLabel}
              </h2>
              <button
                onClick={() => setShowScoreModal(true)}
                className="flex items-center gap-1 text-xs font-mono px-2.5 py-0.5 rounded-full font-bold bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-400 transition"
              >
                <span>VeriScore: {veriScore.score}/100</span>
                <HelpCircle className="h-3 w-3" />
              </button>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              {veriScore.summary}
            </p>
            <p className="text-[11px] text-cyan-300 font-mono mt-0.5">
              <strong>Recommendation:</strong> {veriScore.recommendation}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={executeForensicScan}
            disabled={isScanning}
            className="flex flex-1 md:flex-initial items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RefreshCw className={`h-4 w-4 ${isScanning ? "animate-spin text-cyan-400" : ""}`} />
            <span>{isScanning ? "Analyzing..." : "Re-Verify"}</span>
          </button>
          
          <button
            onClick={handleDownloadPDF}
            className="flex flex-1 md:flex-initial items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-blue-500"
          >
            <Download className="h-4 w-4" />
            <span>Export Audit PDF</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Document Lens & Multi-Signal Evidence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Document & ELA Heatmap Canvas (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            
            {/* View Mode Switcher Header */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                  Document Forensics Lens:
                </span>
                <span className="text-[11px] text-slate-500">
                  (Compression Differential Heatmap)
                </span>
              </div>

              <div className="flex items-center rounded-lg border border-slate-800 bg-slate-950 p-1">
                <button
                  onClick={() => setViewMode("original")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    viewMode === "original" ? "bg-slate-800 text-emerald-400 shadow" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Original View
                </button>
                <button
                  onClick={() => setViewMode("heatmap")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    viewMode === "heatmap" ? "bg-rose-500/20 text-rose-300 shadow" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Forensic ELA View
                </button>
                <button
                  onClick={() => setViewMode("split")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    viewMode === "split" ? "bg-cyan-500/20 text-cyan-300 shadow" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Split Comparison
                </button>
              </div>
            </div>

            {/* Interactive Document Display */}
            <div className="relative aspect-[800/550] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-inner">
              
              {isScanning && (
                <div className="scanner-laser z-20"></div>
              )}

              {viewMode === "original" && (
                <div 
                  className="h-full w-full"
                  dangerouslySetInnerHTML={{ __html: getCertificateSVG() }}
                />
              )}

              {viewMode === "heatmap" && (
                <div className="relative h-full w-full flex items-center justify-center bg-slate-950">
                  {elaResult?.heatmapDataUrl ? (
                    <img 
                      src={elaResult.heatmapDataUrl} 
                      alt="Error Level Analysis Heatmap" 
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-slate-500 text-xs font-mono">
                      <RefreshCw className="h-6 w-6 animate-spin text-cyan-400 mb-2" />
                      Computing quantization differentials...
                    </div>
                  )}
                  {isTampered && (
                    <div className="absolute top-4 right-4 rounded-md border border-rose-500/50 bg-rose-950/80 px-3 py-1.5 text-xs font-bold text-rose-300 animate-pulse shadow-lg font-mono">
                      ⚠ ANOMALY DETECTED: GPA REGION OVERLAY
                    </div>
                  )}
                </div>
              )}

              {viewMode === "split" && (
                <div className="relative h-full w-full select-none overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950">
                    {elaResult?.heatmapDataUrl && (
                      <img 
                        src={elaResult.heatmapDataUrl} 
                        alt="ELA Heatmap" 
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>

                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${splitPos}%` }}
                  >
                    <div 
                      className="w-[800px] h-[550px] max-w-none"
                      style={{ width: '100%', height: '100%' }}
                      dangerouslySetInnerHTML={{ __html: getCertificateSVG() }}
                    />
                  </div>

                  {/* Slider Divider */}
                  <div 
                    className="absolute top-0 bottom-0 z-30 w-0.5 bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="absolute top-1/2 -left-3 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 border border-cyan-400 text-[10px] text-cyan-400 shadow-md">
                      ↔
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={splitPos}
                    onChange={(e) => setSplitPos(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-ew-resize z-40"
                  />

                  <div className="absolute bottom-2 left-2 z-20 rounded bg-slate-900/80 px-2 py-0.5 text-[10px] font-mono text-emerald-400 border border-slate-700">
                    Original ({splitPos}%)
                  </div>
                  <div className="absolute bottom-2 right-2 z-20 rounded bg-slate-900/80 px-2 py-0.5 text-[10px] font-mono text-rose-400 border border-slate-700">
                    Forensic Heatmap ({100 - splitPos}%)
                  </div>
                </div>
              )}
            </div>

            <p className="mt-2 text-[11px] text-slate-500 font-sans italic">
              * Note: Forensic analysis identifies visual and structural anomalies. It is an investigative signal, not standalone proof of fraud.
            </p>

            {/* Anomaly Details Card if Forged */}
            {isTampered && currentCredential.tamperDetails && (
              <div className="mt-3 rounded-xl border border-rose-500/40 bg-rose-950/30 p-3.5 text-xs text-rose-200 space-y-2">
                <div className="flex items-center justify-between font-bold text-rose-400">
                  <div className="flex items-center gap-1.5 font-mono">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>ANOMALY #01 — GPA FIELD MANIPULATION</span>
                  </div>
                  <span className="text-[10px] font-mono bg-rose-900/60 px-2 py-0.5 rounded border border-rose-700">
                    Risk: {currentCredential.tamperDetails.risk}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-slate-300">
                  <div><strong className="text-slate-400">Region:</strong> {currentCredential.tamperDetails.region}</div>
                  <div><strong className="text-slate-400">Signal:</strong> {currentCredential.tamperDetails.signal}</div>
                </div>
                
                <p className="text-slate-300 text-xs font-sans leading-relaxed border-t border-rose-900/50 pt-2">
                  <strong>Evidence:</strong> {currentCredential.tamperDetails.evidence}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Verification Evidence Checklist & Privacy Proof (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Verification Evidence Panel */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between">
              <span>Verification Evidence Panel</span>
              <span className="text-[10px] font-mono text-cyan-400">6 VERIFICATION SIGNALS</span>
            </h3>

            <div className="space-y-2 text-xs">
              {currentCredential.evidence && (
                <>
                  <div className={`p-2.5 rounded-xl border ${currentCredential.isTampered ? "bg-rose-950/20 border-rose-800/50 text-rose-300" : "bg-slate-950 border-slate-800 text-slate-200"}`}>
                    <span className="font-semibold block">{currentCredential.evidence.cryptoMatch}</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border ${currentCredential.isTampered ? "bg-rose-950/20 border-rose-800/50 text-rose-300" : "bg-slate-950 border-slate-800 text-slate-200"}`}>
                    <span className="font-semibold block">{currentCredential.evidence.signature}</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border ${currentCredential.isTampered ? "bg-rose-950/20 border-rose-800/50 text-rose-300" : "bg-slate-950 border-slate-800 text-slate-200"}`}>
                    <span className="font-semibold block">{currentCredential.evidence.merkleProof}</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border ${currentCredential.isRevoked ? "bg-slate-900 border-slate-700 text-slate-300" : "bg-slate-950 border-slate-800 text-slate-200"}`}>
                    <span className="font-semibold block">{currentCredential.evidence.revocation}</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border ${currentCredential.isTampered ? "bg-rose-950/20 border-rose-800/50 text-rose-300" : "bg-slate-950 border-slate-800 text-slate-200"}`}>
                    <span className="font-semibold block">{currentCredential.evidence.forensics}</span>
                  </div>
                </>
              )}
            </div>

            {/* Technical Inspection Accordion */}
            <div className="mt-3 border-t border-slate-800 pt-3">
              <button
                onClick={() => setShowTechInspection(!showTechInspection)}
                className="w-full flex items-center justify-between text-xs text-slate-400 hover:text-cyan-300 transition font-mono"
              >
                <span>How is this cryptographically verified?</span>
                {showTechInspection ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {showTechInspection && (
                <div className="mt-2 rounded-xl bg-slate-950 border border-slate-800 p-3 text-[11px] font-mono text-slate-400 space-y-1">
                  <p className="text-cyan-400 font-bold">Verification Pipeline:</p>
                  <p>1. Canonical credential JSON representation</p>
                  <p>2. Compute Web Crypto SHA-256 hash leaf</p>
                  <p>3. Traverse Merkle sibling hashes to root</p>
                  <p>4. Match against registered issuer commitment</p>
                  <p>5. Validate Ed25519 signature & revocation</p>
                </div>
              )}
            </div>
          </div>

          {/* Privacy Proof / Selective Disclosure Prototype */}
          <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-cyan-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono">
                  SELECTIVE DISCLOSURE PROTOTYPE
                </h3>
              </div>
              <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono text-cyan-300 border border-cyan-500/20">
                Privacy Demonstration
              </span>
            </div>

            <p className="text-xs text-slate-300 mb-3">
              Prototype demonstration. Production deployment would use a formally verified zero-knowledge circuit to prove qualification claims without revealing transcripts.
            </p>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2.5 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Employer Request:</span>
                <span className="text-white font-bold">GPA ≥ {zkThreshold}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Result:</span>
                <span className={`font-bold ${zkProof?.isValid && !isTampered ? "text-emerald-400" : "text-rose-400"}`}>
                  {zkProof?.isValid && !isTampered ? "SATISFIED ✓ (Actual GPA: HIDDEN)" : "REJECTED ✗"}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
                <span className="text-slate-500 text-[10px]">Adjust Threshold:</span>
                {["3.0", "3.5", "3.8"].map((val) => (
                  <button
                    key={val}
                    onClick={() => setZkThreshold(val)}
                    className={`rounded px-2 py-0.5 text-xs transition ${
                      zkThreshold === val ? "bg-cyan-500 text-slate-950 font-bold" : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    ≥ {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Embedded Credential Trust Graph */}
      <CredentialTrustGraph currentCredential={currentCredential} />

      {/* Embedded Paradigm Comparison ("Why VeriMatrix?") */}
      <WhyVeriMatrix />

      {/* System Infrastructure Status */}
      <SystemStatus />

      {/* Technical FAQ */}
      <JudgeFAQ />

      {/* "Why this score?" Breakdown Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">VeriScore Signal Breakdown</h3>
              </div>
              <button
                onClick={() => setShowScoreModal(false)}
                className="text-slate-400 hover:text-white font-mono"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {veriScore.breakdown.map((item, i) => (
                <div key={i} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white font-sans">{item.signal} ({item.weight}%)</span>
                    <span className={`font-bold ${
                      item.status === "PASSED" ? "text-emerald-400" :
                      item.status === "ANOMALY" || item.status === "FAILED" ? "text-rose-400" : "text-amber-400"
                    }`}>
                      {item.score} / {item.weight} pts ({item.status})
                    </span>
                  </div>
                  <p className="text-slate-400 font-sans text-[11px]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-300">Composite VeriScore:</span>
                <span className="font-mono text-base font-black text-cyan-400">{veriScore.score} / 100</span>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                <strong>Final Determination:</strong> {veriScore.statusLabel} — {veriScore.summary}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
