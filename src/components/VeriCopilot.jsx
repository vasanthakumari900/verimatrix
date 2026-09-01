import React, { useState } from "react";
import { Sparkles, Send } from "lucide-react";
import { apiService } from "../services/apiService";

export default function VeriCopilot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Ask about the verification evidence, cryptographic checks, or forensic anomalies.",
      source: "SYSTEM-GENERATED EXPLANATION"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const suggestedQuestions = [
    "Why is Alex Miller's credential suspicious?",
    "What evidence was found for Taylor Smith's credential?",
    "Why was Jordan Lee's credential revoked?",
    "How does Error Level Analysis detect image manipulation?"
  ];

  const handleAsk = async (queryText) => {
    const query = (queryText || input).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const lower = query.toLowerCase();
    let payload = {
      candidateName: "Taylor Smith",
      status: "VERIFIED",
      veriScore: 97.4,
      issuer: "Northstar Institute of Technology",
      evidence: {}
    };

    if (lower.includes("alex") || lower.includes("suspicious") || lower.includes("tampered") || lower.includes("forged")) {
      payload = {
        candidateName: "Alex Miller",
        status: "SUSPICIOUS",
        veriScore: 12.2,
        issuer: "Meridian Technical University",
        evidence: { tamperRegion: "[X: 420, Y: 398, W: 180, H: 45]", reason: "Forged GPA overlay" }
      };
    } else if (lower.includes("jordan") || lower.includes("revoked")) {
      payload = {
        candidateName: "Jordan Lee",
        status: "REVOKED",
        veriScore: 0.0,
        issuer: "Aura State University",
        evidence: { revocationDate: "November 14, 2024", reason: "Thesis plagiarism" }
      };
    }

    let responseText = "";
    let responseSource = "SYSTEM-GENERATED EXPLANATION";

    try {
      const res = await apiService.explainEvidenceWithAI(payload);
      if (res?.data?.explanation) {
        responseText = res.data.explanation;
        responseSource = res.data.source || "SYSTEM-GENERATED EXPLANATION";
      }
    } catch (err) {
      // Fallback
    }

    if (!responseText) {
      if (payload.status === "SUSPICIOUS") {
        responseText = "Verification failed because of two independent signals:\n\n1. SHA-256 Hash Mismatch: The computed hash of the uploaded document differs from the registered commitment.\n2. Visual Anomaly: Error Level Analysis detected compression variance in the GPA bounding box [420, 398, 180, 45]. Registered GPA is 2.45; document shows 3.92.";
      } else if (payload.status === "REVOKED") {
        responseText = "Credential VM-DEMO-003 was revoked by the Aura State University Registrar Disciplinary Board on November 14, 2024. The document is unedited, but the underlying academic conferral is legally nullified.";
      } else if (lower.includes("error level analysis") || lower.includes("ela")) {
        responseText = "Error Level Analysis (ELA) identifies visual manipulation by re-saving the image at a known error level and analyzing the difference in compression artifacts across pixel blocks. Spliced or overwritten text reveals distinct quantization error rates.";
      } else {
        responseText = "The credential passed all 6 signals: Document Fingerprint matches registered commitment, Canonical Claims commitment is included in Northstar's Merkle root, Ed25519 signature is valid, and revocation status is Active.";
      }
    }

    setMessages(prev => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: "ai",
        text: responseText,
        source: responseSource
      }
    ]);
    setIsTyping(false);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      {/* 1. Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          VeriCopilot
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Ask about verification evidence, cryptographic integrity, and forensic analysis.
        </p>
      </div>

      {/* 2. Ask Input Card */}
      <div className="enterprise-card p-5 space-y-3">
        <label className="text-xs font-semibold text-neutral-900 uppercase tracking-wider block">
          Ask About Credential Evidence
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Why is this credential suspicious?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
            className="flex-1 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none"
          />
          <button
            onClick={() => handleAsk()}
            disabled={isTyping}
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 transition"
          >
            {isTyping ? "Thinking..." : "Ask VeriCopilot"}
          </button>
        </div>

        {/* Suggested Queries */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleAsk(q)}
              className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] text-neutral-700 hover:bg-neutral-100 transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Messages / Answers */}
      <div className="space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`enterprise-card p-5 space-y-2 ${
              msg.sender === "user" ? "bg-neutral-50 border-neutral-300" : "bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-900">
                {msg.sender === "user" ? "Your Question" : "Evidence Explanation"}
              </span>
              {msg.source && (
                <span className="rounded bg-neutral-100 px-2 py-0.5 text-[10px] font-mono text-neutral-600 border border-neutral-200">
                  {msg.source}
                </span>
              )}
            </div>
            <div className="text-sm text-neutral-800 whitespace-pre-line leading-relaxed">
              {msg.text}
            </div>
            {msg.sender === "ai" && (
              <div className="pt-2 border-t border-neutral-100 text-[11px] text-neutral-400">
                Evidence source: Verification Engine (AI explains evidence; it does not make the authenticity decision).
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
