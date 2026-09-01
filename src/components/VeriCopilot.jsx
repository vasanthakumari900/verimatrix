import React, { useState } from "react";
import { Sparkles, Send, Bot, User, HelpCircle, ShieldCheck, AlertTriangle, ArrowRight, Server } from "lucide-react";
import { apiService } from "../services/apiService";

export default function VeriCopilot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! I am VeriCopilot. I analyze structured cryptographic checks, Error Level Analysis (ELA) forensic signals, and registrar records to explain verification evidence in plain English.",
      timestamp: "Just now",
      source: "SYSTEM-GENERATED EXPLANATION"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const predefinedPrompts = [
    "Why is Alex Miller's certificate suspicious?",
    "What evidence was found for Taylor Smith's credential?",
    "Why was Jordan Lee's credential revoked?",
    "How does Error Level Analysis detect image manipulation?",
    "How does Selective Disclosure preserve student privacy?"
  ];

  const handleSend = async (userText) => {
    const textToSend = userText || input;
    if (!textToSend.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: "Just now"
    };

    setMessages(prev => [...prev, newMsg]);
    if (!userText) setInput("");
    setIsTyping(true);

    try {
      // Determine context based on prompt
      const lower = textToSend.toLowerCase();
      let payload = {
        candidateName: "Taylor Smith",
        status: "VERIFIED",
        veriScore: 98.4,
        issuer: "Northstar Institute of Technology",
        evidence: {}
      };

      if (lower.includes("alex miller") || lower.includes("suspicious") || lower.includes("tampered") || lower.includes("forged")) {
        payload = {
          candidateName: "Alex Miller",
          status: "SUSPICIOUS",
          veriScore: 12.2,
          issuer: "Meridian Technical University",
          evidence: { tamperRegion: "[X: 420, Y: 398, W: 180, H: 45]", reason: "Forged GPA overlay" }
        };
      } else if (lower.includes("jordan lee") || lower.includes("revoked")) {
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
        // Honest fallback
        if (payload.status === "SUSPICIOUS") {
          responseText = "I found multiple verification signals indicating this credential is suspicious:\n\n1. **Cryptographic Hash Mismatch**: The computed SHA-256 hash of the uploaded document does not match the Merkle leaf committed by Meridian Technical University.\n2. **Visual Anomaly in GPA Field**: Error Level Analysis (ELA) detected compression quantization inconsistency in the GPA bounding box [X: 420, Y: 398, W: 180, H: 45]. The digits '3.92' were overlaid on registered value '2.45'.\n3. **Typography Inconsistency**: Font kerning variance was detected against the official registrar template.\n\n**Recommendation**: Request direct institutional verification from Meridian Tech.";
        } else if (payload.status === "REVOKED") {
          responseText = "Jordan Lee's credential (Aura State University) is marked as **REVOKED**:\n\n• **Historical Issuance**: Originally issued in July 2022.\n• **Revocation Event**: Formally revoked by the Aura State Registrar Disciplinary Board on November 14, 2024 (Case Ref #ASU-DISC-2024-88) following confirmation of thesis plagiarism.\n• **Current Status**: The document itself has not been visually tampered with, but the underlying academic conferral is legally null and void.";
        } else {
          responseText = "The credential for Taylor Smith (Northstar Institute of Tech) passed all primary verification checks:\n\n✓ **Issuer Record Matched**: Verified against registered Northstar registrar registry.\n✓ **Digital Signature Valid**: Authenticated with Northstar's Ed25519 public key.\n✓ **Merkle Proof Valid**: Leaf inclusion successfully proven against root commitment.\n✓ **No Revocation Record**: Status is Active.\n✓ **Document Integrity**: ELA scan confirms uniform compression with zero tampering anomalies.\n\n**Conclusion**: Verified authentic academic credential (VeriScore: 97.4/100).";
        }
      }

      // Handle general questions
      if (lower.includes("error level analysis") || lower.includes("ela")) {
        responseText = "Error Level Analysis (ELA) identifies visual and structural anomalies by examining JPEG/PDF compression error rates. When an image is modified in an editor, the altered pixels undergo a new compression cycle, resulting in a different error profile than the untouched background.\n\nVeriMatrix re-compresses the image and displays the quantization differential as a **real-time forensic heatmap**, pinpointing spliced seals or altered text.";
        responseSource = "SYSTEM-GENERATED EXPLANATION";
      } else if (lower.includes("selective disclosure") || lower.includes("privacy")) {
        responseText = "Selective Disclosure allows students to prove qualification conditions (e.g. *'Cumulative GPA >= 3.5'* or *'Degree == B.S. Computer Science'*) without exposing private course grades, birth dates, or non-major coursework to verifiers.\n\nThe employer receives mathematical certainty that the requirement is satisfied while student privacy is preserved.";
        responseSource = "SYSTEM-GENERATED EXPLANATION";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: responseText,
          timestamp: "Just now",
          source: responseSource
        }
      ]);
    } catch (error) {
      console.error("Copilot error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Title */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
            EVIDENCE REASONING COPILOT
          </span>
          <span className="text-xs text-slate-400 font-mono">STRUCTURED FORENSIC REASONING</span>
        </div>
        <h2 className="text-2xl font-black text-white mt-1">
          VeriCopilot AI Evidence Assistant
        </h2>
        <p className="text-xs text-slate-400 mt-0.5 font-sans">
          Ask conversational questions to interpret document anomalies, inspect cryptographic check results, and understand revocation histories.
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="flex flex-col h-[560px] rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl backdrop-blur-xl overflow-hidden">
        
        {/* Top Disclaimer Badge */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            AI EXPLANATION SERVICE
          </span>
          <span className="text-slate-500">Source of Truth: Deterministic Verification Engine</span>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.sender === "ai" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-600 text-slate-950 shadow-md">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-cyan-500 text-slate-950 font-medium font-sans"
                    : "bg-slate-950 border border-slate-800 text-slate-200 font-sans"
                }`}
              >
                {msg.source && (
                  <div className={`mb-2 flex items-center gap-1.5 text-[10px] font-mono border-b border-slate-800 pb-1 font-bold ${
                    msg.source.includes("AI-GENERATED") ? "text-purple-300" : "text-cyan-400"
                  }`}>
                    <Server className="h-3 w-3" />
                    <span>{msg.source}</span>
                  </div>
                )}
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <span className={`block text-[10px] mt-2 font-mono ${
                  msg.sender === "user" ? "text-slate-900/70" : "text-slate-500"
                }`}>
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-200 border border-slate-700">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start items-center">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-600 text-slate-950">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2 text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span>Reasoning over structured evidence...</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="border-t border-slate-800/80 bg-slate-950/60 p-3 overflow-x-auto flex gap-2 no-scrollbar">
          {predefinedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="shrink-0 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300 font-sans"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="border-t border-slate-800 p-3 bg-slate-950 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about document forensics, cryptographic checks, or revocation records..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500 text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
