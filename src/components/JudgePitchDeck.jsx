import React, { useState, useEffect } from "react";
import { Presentation, ChevronLeft, ChevronRight, Sparkles, ShieldCheck, CheckCircle2, Play, HelpCircle, Terminal, Award } from "lucide-react";
import JudgeFAQ from "./JudgeFAQ";

export default function JudgePitchDeck({ onJumpToDemo }) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);

  const slides = [
    {
      id: 1,
      title: "VeriMatrix AI",
      subtitle: "A Trust Layer for Academic Credentials",
      badge: "Hackathon Pitch Deck",
      bullets: [
        "Solving the cross-institution academic qualification and credential verification challenge.",
        "Multi-Signal Verification Protocol: Perceptual AI Forensics + SHA-256 Merkle Proofs + Issuer Registries.",
        "Engineered for credentials originating across multiple universities, transfer credits, and physical scans."
      ],
      highlight: "Multi-Signal Evidence • Deterministic Latency • Privacy-Preserving Architecture",
      speakerNotes: "Start with high conviction: Academic credential verification becomes difficult when employers and institutions must validate qualifications originating from multiple universities. VeriMatrix is an explainable trust layer combining forensics and cryptography."
    },
    {
      id: 2,
      title: "The Problem: Why Existing Verification Fails",
      subtitle: "The Fragmented Credential Landscape",
      badge: "Problem Statement",
      bullets: [
        "Cross-Institution Friction: Verifying credentials across multiple universities requires weeks of manual emails and calls.",
        "Photoshop Vulnerability: Visual document tampering (e.g. modified GPAs) is difficult to detect with the naked eye.",
        "Public Blockchains Fail Privacy: Storing student transcripts or grades on a public ledger compromises student data privacy.",
        "QR Codes Are Easily Spoofed: Attackers register lookalike clone domains to spoof static QR verification links."
      ],
      highlight: "Employers and universities lack a fast, privacy-preserving way to verify multi-institution credentials.",
      speakerNotes: "Explain the real problem: Employers receive transcripts from multiple colleges, manual checks take weeks, and basic QR codes are easily spoofed with clone domains."
    },
    {
      id: 3,
      title: "The Solution: Multi-Signal Verification",
      subtitle: "Six Verification Signals",
      badge: "Architecture",
      bullets: [
        "1. Cryptographic Integrity: SHA-256 Merkle proofs confirm inclusion in registered university cohorts.",
        "2. Issuer Verification: Ed25519 digital signatures validate authorized registrar public keys.",
        "3. Document Forensics: Error Level Analysis (ELA) exposes pixel quantization compression anomalies.",
        "4. OCR & Typography: Evaluates font matrices and glyph kerning against registrar templates.",
        "5. Seal Consistency: Vector template matching against official institutional seals.",
        "6. Revocation Registry: Live nullification queries detect post-graduation disciplinary cancellations."
      ],
      highlight: "VeriScore: A transparent, explainable 0–100 trust score computed from weighted verification signals.",
      speakerNotes: "Explain that we don't rely on AI alone or cryptography alone. We synthesize 6 verification signals into an explainable VeriScore."
    },
    {
      id: 4,
      title: "Live Demo: Forged GPA Detection",
      subtitle: "Error Level Analysis Heatmap in Action",
      badge: "30-Sec WOW Demo",
      bullets: [
        "Demonstration Vector: Alex Miller's Meridian Tech transcript visually displays GPA '3.92'.",
        "Client-Side ELA Engine: Computes JPEG quantization differentials using client-side canvas analysis.",
        "The altered GPA coordinates [420, 398] glow in crimson, and the SHA-256 Merkle root fails against the registrar's ledger."
      ],
      highlight: "Altered 3.92 GPA detected and flagged against registered 2.45 via ELA and cryptographic hash mismatch.",
      speakerNotes: "Trigger the forgery demo. Drag the split slider across the transcript to show the judge the glowing red tamper hotspot."
    },
    {
      id: 5,
      title: "Multi-Institution Credential Passport",
      subtitle: "Unified Record for Transfers & Dual Degrees",
      badge: "Multi-Uni Mesh",
      bullets: [
        "Aggregates academic records across community colleges, undergraduate, exchange, and graduate programs.",
        "Transfer Credit Bridge: Automatically evaluates curriculum mapping and prevents credit duplication.",
        "Selective Disclosure Prototype: Students prove 'GPA ≥ 3.5' without exposing private course grades or PII."
      ],
      highlight: "One Sovereign Credential Passport for an entire lifetime of multi-institutional learning.",
      speakerNotes: "Emphasize how this directly addresses the problem statement for students with transfer credits from multiple universities."
    },
    {
      id: 6,
      title: "Bulk Credential Verification",
      subtitle: "Screening for High-Volume Academic & HR Audits",
      badge: "Enterprise Scale",
      bullets: [
        "Recruiter Bulk Radar: Audits applicant cohorts across all verification signals simultaneously.",
        "Instant Risk Classification: Verified Authentic, Suspicious / Tampered, Revoked, or Unaccredited.",
        "1-Click PDF Audit Report: Downloadable tamper-evident verification certificates for compliance archives."
      ],
      highlight: "Reduces candidate verification turnaround time from weeks to seconds.",
      speakerNotes: "Show the recruiter radar table. Demonstrate how enterprise HR departments save thousands of hours and eliminate fraud."
    },
    {
      id: 7,
      title: "Business Model & Go-to-Market",
      subtitle: "Sustainable B2B / B2G Enterprise SaaS",
      badge: "Commercialization",
      bullets: [
        "B2B HR Background Screening: Per-verification API pricing (ATS integrations with Greenhouse, Workday).",
        "University Registrar SaaS: Annual institutional subscription for batch Merkle issuance & seal protection.",
        "B2G National Education Ministries: Licensing for sovereign credential trust registries."
      ],
      highlight: "Clear, repeatable go-to-market motion with high gross margins.",
      speakerNotes: "Explain high SaaS margins and the clear, repeatable sales motion to universities and enterprise employers."
    },
    {
      id: 8,
      title: "Technical Transparency & Summary",
      subtitle: "Grounded, Honest & Production-Ready Path",
      badge: "Summary",
      bullets: [
        "Implemented: SHA-256 Merkle trees, Canvas ELA forensics, VeriScore engine, PDF exporter, Transfer credit bridge.",
        "Demonstration Prototypes: Selective disclosure, demonstration trust ledger, curated registry dataset.",
        "Roadmap: Direct SIS integrations (Banner, Workday Student) & production zk-SNARK Groth16 verification."
      ],
      highlight: "VeriMatrix AI — Verify the Credential. Trust the Evidence.",
      speakerNotes: "Wrap up by emphasizing our technical honesty and real-world approach, then open the floor for judge Q&A."
    }
  ];

  const slide = slides[currentSlideIndex];
  const totalSlides = slides.length;

  const nextSlide = () => {
    if (currentSlideIndex < totalSlides - 1) setCurrentSlideIndex(currentSlideIndex + 1);
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) setCurrentSlideIndex(currentSlideIndex - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlideIndex]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-xs font-mono font-bold text-purple-300 border border-purple-500/30">
              HACKATHON PRESENTATION DECK
            </span>
            <span className="text-xs text-slate-400 font-mono">2-MINUTE JUDGE PITCH FLOW</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Judge Presentation Deck
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Use arrow keys or navigation buttons to present. Toggle speaker teleprompter for talking points.
          </p>
        </div>

        {/* Slide Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              showSpeakerNotes
                ? "border-purple-500/50 bg-purple-950/40 text-purple-300"
                : "border-slate-800 bg-slate-900 text-slate-400"
            }`}
          >
            {showSpeakerNotes ? "Hide Notes" : "Show Speaker Notes"}
          </button>

          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 font-mono text-xs font-bold text-purple-300">
              {currentSlideIndex + 1} / {totalSlides}
            </span>
            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === totalSlides - 1}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Card */}
      <div className="relative min-h-[460px] flex flex-col justify-between rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-purple-950/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
        <div>
          {/* Top Slide Meta */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
            <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-bold font-mono text-purple-300 border border-purple-500/30">
              {slide.badge}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Slide {slide.id} of {totalSlides}
            </span>
          </div>

          {/* Slide Heading */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {slide.title}
          </h1>
          <p className="text-base text-cyan-300 font-medium mt-1">
            {slide.subtitle}
          </p>

          {/* Bullet Points */}
          <div className="mt-8 space-y-4">
            {slide.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/40">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
                  {bullet}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
          <div className="rounded-xl bg-slate-900/80 border border-slate-800 px-4 py-2 text-xs font-mono text-emerald-400">
            ✨ {slide.highlight}
          </div>

          <div className="flex items-center gap-2">
            {slide.id === 4 && (
              <button
                onClick={() => onJumpToDemo("scenario-forged")}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-rose-900/30 hover:opacity-90 font-sans"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Launch Forgery Demo</span>
              </button>
            )}

            {slide.id === 5 && (
              <button
                onClick={() => onJumpToDemo("scenario-poly-transfer")}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-900/30 hover:opacity-90 font-sans"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Launch Passport Demo</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Speaker Notes Section */}
      {showSpeakerNotes && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300 mb-2 font-mono">
            <Terminal className="h-4 w-4" />
            <span>Speaker Teleprompter & Pitch Talking Points</span>
          </div>
          <p className="text-xs font-sans text-slate-300 leading-relaxed">
            {slide.speakerNotes}
          </p>
        </div>
      )}

      {/* Embedded Judge FAQ */}
      <JudgeFAQ />
    </div>
  );
}
