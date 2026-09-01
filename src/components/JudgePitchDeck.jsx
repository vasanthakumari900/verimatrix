import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2, Play } from "lucide-react";
import JudgeFAQ from "./JudgeFAQ";

export default function JudgePitchDeck({ onJumpToDemo }) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);

  const slides = [
    {
      id: 1,
      title: "VeriMatrix AI",
      subtitle: "Verify the Credential. Trust the Evidence.",
      badge: "EXECUTIVE BRIEF",
      bullets: [
        "Solving the cross-institution academic qualification and credential verification challenge.",
        "Multi-Signal Verification Protocol: Perceptual Document Forensics + SHA-256 Merkle Proofs + Authenticated Registrars.",
        "Engineered for credentials originating across multiple universities, transfer credits, and physical scans."
      ],
      highlight: "Multi-Signal Evidence • Deterministic Latency • Privacy-Preserving Architecture",
      speakerNotes: "Academic credential verification becomes difficult when employers and institutions must validate qualifications originating from multiple universities. VeriMatrix is an explainable trust layer combining forensics and cryptography."
    },
    {
      id: 2,
      title: "The Problem: Fragmented Trust",
      subtitle: "Why Existing Verification Fails",
      badge: "PROBLEM STATEMENT",
      bullets: [
        "Cross-Institution Friction: Verifying credentials across multiple universities requires weeks of manual emails and calls.",
        "Visual Splicing Vulnerability: Document tampering (e.g. modified GPAs) is difficult to detect with the naked eye.",
        "Public Blockchains Fail Privacy: Storing student transcripts or grades on a public ledger compromises student data privacy.",
        "QR Codes Are Easily Spoofed: Attackers register lookalike clone domains to spoof static QR verification links."
      ],
      highlight: "Employers and universities lack a fast, privacy-preserving way to verify multi-institution credentials.",
      speakerNotes: "Employers receive transcripts from multiple colleges, manual checks take weeks, and basic QR codes are easily spoofed with clone domains."
    },
    {
      id: 3,
      title: "The Solution: Multi-Signal Verification",
      subtitle: "Deterministic Six-Signal Architecture",
      badge: "ARCHITECTURE",
      bullets: [
        "1. Cryptographic Integrity: SHA-256 Merkle proofs confirm inclusion in registered university cohorts.",
        "2. Issuer Verification: Ed25519 digital signatures validate authorized registrar public keys.",
        "3. Document Forensics: Error Level Analysis (ELA) exposes pixel quantization compression anomalies.",
        "4. OCR & Typography: Evaluates font matrices and glyph kerning against registrar templates.",
        "5. Seal Consistency: Vector template matching against official institutional seals.",
        "6. Revocation Registry: Live nullification queries detect post-graduation disciplinary cancellations."
      ],
      highlight: "VeriScore: A transparent, explainable 0–100 trust score computed from weighted verification signals.",
      speakerNotes: "We synthesize 6 verification signals into an explainable VeriScore with deterministic decision rules."
    },
    {
      id: 4,
      title: "Adversarial Demonstration: Forged GPA",
      subtitle: "Error Level Analysis & Merkle Rejection",
      badge: "FORENSIC DEMO",
      bullets: [
        "Demonstration Vector: Alex Miller's Meridian Tech transcript visually displays GPA '3.92'.",
        "Client-Side ELA Engine: Computes quantization differentials across pixel blocks.",
        "Cryptographic Leaf Rejection: Altered claims fail Merkle root verification and Ed25519 signature checks.",
        "Deterministic Output: VeriScore drops to 12.2/100; flagged as SUSPICIOUS."
      ],
      highlight: "VeriScore: 12.2 / 100 • Flags Tampered GPA [420, 398, 180, 45]",
      speakerNotes: "Showcase VM-DEMO-002: GPA overlay is caught simultaneously by cryptographic hash mismatch and Error Level Analysis."
    },
    {
      id: 5,
      title: "Cross-Institutional Passport & Transfer",
      subtitle: "Multi-Campus Trust Mesh",
      badge: "CROSS-INSTITUTION",
      bullets: [
        "Elena Rostova's Academic Record: Reconciles 120 credits across Meridian, Northstar, and Apex.",
        "Transfer Credit Bridge: Automated curriculum mapping with 5-signal equivalency evaluation.",
        "Selective Disclosure Prototype: Prove qualification conditions without exposing full transcripts.",
        "Recruiter Radar: Batch candidate verification with automated classification."
      ],
      highlight: "Unified Academic Journey • Multi-Campus Mesh • Privacy-Preserving Selective Disclosure",
      speakerNotes: "Highlight Elena Rostova's passport: transfer credits across 3 institutions without data fragmentation."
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

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Judge Presentation Deck
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Executive presentation brief and technical evaluation talking points.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            {showSpeakerNotes ? "Hide Notes" : "Show Notes"}
          </button>

          <div className="flex items-center gap-1 bg-white border border-neutral-200 rounded-lg p-1">
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="rounded p-1 text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 font-mono text-xs font-semibold text-neutral-900">
              {currentSlideIndex + 1} / {totalSlides}
            </span>
            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === totalSlides - 1}
              className="rounded p-1 text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Card */}
      <div className="enterprise-card p-8 sm:p-12 space-y-6">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <span className="rounded bg-neutral-100 px-2.5 py-0.5 text-[10px] font-mono font-bold text-neutral-800 border border-neutral-200">
            {slide.badge}
          </span>
          <span className="text-xs font-mono text-neutral-400">
            Slide {slide.id} of {totalSlides}
          </span>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
            {slide.title}
          </h2>
          <p className="text-sm font-medium text-neutral-600 mt-1">
            {slide.subtitle}
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {slide.bullets.map((bullet, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-neutral-800 shrink-0 mt-0.5" />
              <p className="text-sm text-neutral-700 leading-relaxed font-sans">
                {bullet}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-mono text-neutral-700 bg-neutral-50 px-3 py-1.5 rounded-md border border-neutral-200">
            {slide.highlight}
          </div>

          <div className="flex items-center gap-2">
            {slide.id === 4 && (
              <button
                onClick={() => onJumpToDemo("scenario-forged")}
                className="flex items-center gap-1.5 rounded-md bg-black px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 transition"
              >
                <Play className="h-3 w-3" />
                <span>Launch Forgery Demo</span>
              </button>
            )}

            {slide.id === 5 && (
              <button
                onClick={() => onJumpToDemo("scenario-poly-transfer")}
                className="flex items-center gap-1.5 rounded-md bg-black px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 transition"
              >
                <Play className="h-3 w-3" />
                <span>Launch Passport Demo</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Speaker Notes */}
      {showSpeakerNotes && (
        <div className="enterprise-card p-4 space-y-1.5">
          <div className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
            Speaker Teleprompter & Talking Points
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed font-sans">
            {slide.speakerNotes}
          </p>
        </div>
      )}

      {/* FAQ */}
      <JudgeFAQ />
    </div>
  );
}
