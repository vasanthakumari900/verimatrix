import React from "react";
import { ShieldCheck, Cpu, Database, Award, Users, Search, Presentation, Sparkles, BookOpen, GitFork } from "lucide-react";

export default function Navbar({ activeTab, setActiveTab, isAudioEnabled, toggleAudio }) {
  const tabs = [
    { id: "verifier", label: "Verify Credential", icon: Search },
    { id: "passport", label: "Credential Passport", icon: Award },
    { id: "transfer", label: "Transfer Bridge", icon: GitFork },
    { id: "registrar", label: "Institution Portal", icon: Database },
    { id: "recruiter", label: "Recruiter Radar", icon: Users },
    { id: "ledger", label: "Trust Ledger", icon: Cpu },
    { id: "copilot", label: "VeriCopilot AI", icon: Sparkles },
    { id: "howItWorks", label: "How It Works", icon: BookOpen },
    { id: "pitch", label: "Judge Pitch Deck", icon: Presentation },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      {/* Top Status Bar */}
      <div className="border-b border-slate-800/60 bg-gradient-to-r from-cyan-950/40 via-slate-950/60 to-emerald-950/40 px-4 py-1.5 text-xs font-mono">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
              </span>
              Multi-Signal Trust Protocol Active
            </span>
            <span className="hidden text-slate-600 md:inline">|</span>
            <span className="hidden text-slate-400 md:inline">
              SHA-256 Merkle Verification • Error Level Analysis • Multi-Institution Mesh
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <button
              onClick={toggleAudio}
              className="rounded border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              {isAudioEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF"}
            </button>
            <span className="rounded bg-slate-900 px-2 py-0.5 text-slate-400 border border-slate-800">
              Prototype Environment
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Brand Logo & Positioning */}
        <div 
          onClick={() => setActiveTab("verifier")} 
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-600 shadow-lg shadow-cyan-500/20">
            <ShieldCheck className="h-6 w-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">
                Veri<span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">Matrix</span>
              </span>
              <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-400">A Trust Layer for Academic Credentials</p>
          </div>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden xl:flex items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-slate-800/90 text-cyan-300 border border-cyan-500/30 shadow-inner"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Pitch Action Button */}
        <button
          onClick={() => setActiveTab("pitch")}
          className="flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-950/40 px-3 py-1.5 text-xs font-semibold text-purple-300 transition hover:bg-purple-900/60"
        >
          <Presentation className="h-4 w-4 text-purple-400" />
          <span className="hidden sm:inline">Judge Pitch Deck</span>
          <span className="sm:hidden">Pitch</span>
        </button>
      </div>

      {/* Mobile/Tablet Tab Navigation */}
      <div className="flex xl:hidden overflow-x-auto border-t border-slate-800 px-2 py-1.5 gap-1 no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                  : "text-slate-400 hover:bg-slate-900"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
