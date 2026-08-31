import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import ForensicVerifier from "./components/ForensicVerifier";
import StudentPassport from "./components/StudentPassport";
import TransferCreditBridge from "./components/TransferCreditBridge";
import UniversityRegistrar from "./components/UniversityRegistrar";
import RecruiterRadar from "./components/RecruiterRadar";
import LedgerExplorer from "./components/LedgerExplorer";
import VeriCopilot from "./components/VeriCopilot";
import HowItWorks from "./components/HowItWorks";
import JudgePitchDeck from "./components/JudgePitchDeck";
import JudgeDemoController from "./components/JudgeDemoController";
import { TEST_SCENARIOS } from "./data/mockData";
import { ShieldCheck, GitBranch, ExternalLink, Sparkles, Terminal } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("verifier");
  const [currentScenario, setCurrentScenario] = useState(TEST_SCENARIOS[0]);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);

  // Web Audio API Synthesizer
  const playSound = (type) => {
    if (!isAudioEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === "scan") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === "success") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "danger") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.setValueAtTime(180, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      // Audio context policy
    }
  };

  const handleSelectScenario = (scenario) => {
    setCurrentScenario(scenario);
    setActiveTab("verifier");
    playSound("scan");
  };

  const handleJumpToDemo = (scenarioId) => {
    const found = TEST_SCENARIOS.find(s => s.id === scenarioId);
    if (found) {
      setCurrentScenario(found);
      setActiveTab("verifier");
      playSound("scan");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950">
      <div>
        {/* Sticky Header Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isAudioEnabled={isAudioEnabled}
          toggleAudio={() => setIsAudioEnabled(!isAudioEnabled)}
        />

        {/* Hero Banner with 1-Click Demonstration Scenarios */}
        {activeTab !== "pitch" && activeTab !== "howItWorks" && (
          <HeroBanner
            selectedScenario={currentScenario}
            onSelectScenario={handleSelectScenario}
          />
        )}

        {/* Main Tab Content */}
        <main className="pb-20">
          {activeTab === "verifier" && (
            <ForensicVerifier
              currentCredential={currentScenario}
              onSelectScenario={handleSelectScenario}
              isAudioEnabled={isAudioEnabled}
              playSound={playSound}
            />
          )}

          {activeTab === "passport" && (
            <StudentPassport />
          )}

          {activeTab === "transfer" && (
            <TransferCreditBridge />
          )}

          {activeTab === "registrar" && (
            <UniversityRegistrar />
          )}

          {activeTab === "recruiter" && (
            <RecruiterRadar
              onSelectCandidateScenario={handleSelectScenario}
            />
          )}

          {activeTab === "ledger" && (
            <LedgerExplorer />
          )}

          {activeTab === "copilot" && (
            <VeriCopilot />
          )}

          {activeTab === "howItWorks" && (
            <HowItWorks />
          )}

          {activeTab === "pitch" && (
            <JudgePitchDeck
              onJumpToDemo={handleJumpToDemo}
            />
          )}
        </main>
      </div>

      {/* Floating 2-Minute Judge Demo Controller */}
      <JudgeDemoController
        onSelectScenario={handleSelectScenario}
        onNavigateTab={setActiveTab}
        activeTab={activeTab}
        currentScenario={currentScenario}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 px-4 text-xs text-slate-500 font-sans">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="font-bold text-slate-300">VeriMatrix AI</span>
            <span>• A Trust Layer for Academic Credentials</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="text-cyan-400 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
              Multi-Signal Protocol: Active
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Privacy-Preserving Verification</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">W3C DID Model</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
