import React, { useState } from "react";
import { 
  ShieldCheck, Award, GitFork, Users, Database, Cpu, 
  Sparkles, BookOpen, Presentation, LayoutDashboard, 
  RotateCcw, Menu, X, Activity
} from "lucide-react";
import DashboardOverview from "./components/DashboardOverview";
import ForensicVerifier from "./components/ForensicVerifier";
import StudentPassport from "./components/StudentPassport";
import TransferCreditBridge from "./components/TransferCreditBridge";
import UniversityRegistrar from "./components/UniversityRegistrar";
import RecruiterRadar from "./components/RecruiterRadar";
import LedgerExplorer from "./components/LedgerExplorer";
import VeriCopilot from "./components/VeriCopilot";
import SystemStatus from "./components/SystemStatus";
import HowItWorks from "./components/HowItWorks";
import JudgePitchDeck from "./components/JudgePitchDeck";
import JudgeDemoController from "./components/JudgeDemoController";
import { TEST_SCENARIOS } from "./data/mockData";
import { apiService } from "./services/apiService";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentScenario, setCurrentScenario] = useState(TEST_SCENARIOS[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleSelectScenario = (scenario) => {
    setCurrentScenario(scenario);
    setActiveTab("verifier");
  };

  const handleResetDemo = async () => {
    try {
      setIsResetting(true);
      await apiService.resetDemoData();
      const authentic = TEST_SCENARIOS.find(s => s.id === "scenario-genuine") || TEST_SCENARIOS[0];
      setCurrentScenario(authentic);
      setActiveTab("dashboard");
    } catch (e) {
      console.warn("Reset demo:", e);
    } finally {
      setIsResetting(false);
    }
  };

  const pageHeaders = {
    dashboard: { title: "Dashboard", desc: "Credential verification telemetry and institutional trust overview." },
    verifier: { title: "Forensic Verification", desc: "AI-powered credential verification with cryptographic evidence." },
    passport: { title: "Credential Passport", desc: "Unified multi-institution verifiable academic identity and credit ledger." },
    transfer: { title: "Transfer Bridge", desc: "Deterministic course equivalency evaluation and curriculum mapping." },
    recruiter: { title: "Recruiter Radar", desc: "Institutional candidate pipeline screening and risk evaluation." },
    registrar: { title: "Institution Registry", desc: "Accredited universities, public keys, and administrative revocation registry." },
    ledger: { title: "Audit Logs", desc: "Append-only system verification events and integrity audit trail." },
    copilot: { title: "VeriCopilot", desc: "Evidence-grounded assistant explaining deterministic cryptographic findings." },
    status: { title: "System Status", desc: "Operational telemetry for cryptographic and forensic verification engines." },
    howItWorks: { title: "How It Works", desc: "Six-step deterministic verification pipeline and cryptographic protocol." },
    pitch: { title: "Judge Pitch Deck", desc: "Executive presentation and hackathon evaluation brief." },
  };

  const navGroups = [
    {
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard }
      ]
    },
    {
      title: "VERIFY",
      items: [
        { id: "verifier", label: "Verify Credential", icon: ShieldCheck },
        { id: "passport", label: "Credential Passport", icon: Award }
      ]
    },
    {
      title: "ANALYZE",
      items: [
        { id: "transfer", label: "Transfer Bridge", icon: GitFork },
        { id: "recruiter", label: "Recruiter Radar", icon: Users }
      ]
    },
    {
      title: "SYSTEM",
      items: [
        { id: "registrar", label: "Institution Registry", icon: Database },
        { id: "ledger", label: "Audit Logs", icon: Cpu },
        { id: "copilot", label: "VeriCopilot", icon: Sparkles },
        { id: "status", label: "System Status", icon: Activity }
      ]
    },
    {
      title: "DOCUMENTATION",
      items: [
        { id: "howItWorks", label: "How It Works", icon: BookOpen },
        { id: "pitch", label: "Judge Pitch Deck", icon: Presentation }
      ]
    }
  ];

  const currentHeader = pageHeaders[activeTab] || pageHeaders.dashboard;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 flex font-sans antialiased">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Desktop & Mobile Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-neutral-200 bg-white flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div>
          {/* Brand Header */}
          <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
            <div 
              onClick={() => { setActiveTab("dashboard"); setIsSidebarOpen(false); }}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black text-white font-mono text-sm font-bold">
                  ◇
                </span>
                <span className="text-base font-bold tracking-tight text-neutral-950">
                  VeriMatrix AI
                </span>
              </div>
              <p className="mt-1 text-[11px] text-neutral-500 font-medium leading-tight">
                Verify the Credential. Trust the Evidence.
              </p>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-neutral-500 hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-5 overflow-y-auto max-h-[calc(100vh-140px)]">
            {navGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1">
                {group.title && (
                  <div className="px-3 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                    {group.title}
                  </div>
                )}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                        isActive
                          ? "bg-black text-white shadow-xs"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-neutral-500"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-neutral-100 bg-neutral-50/50 text-[11px] text-neutral-500 flex items-center justify-between">
          <span>VeriMatrix v1.0</span>
          <span className="font-mono text-neutral-400">Mainnet Seeded</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur-xs px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden rounded p-1 text-neutral-600 hover:bg-neutral-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-bold tracking-tight text-neutral-950">
                {currentHeader.title}
              </h1>
              <p className="text-xs text-neutral-500 hidden sm:block">
                {currentHeader.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
              <span>All Systems Operational</span>
            </div>

            <button
              onClick={handleResetDemo}
              disabled={isResetting}
              className="flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition"
              title="Reset Demo Data"
            >
              <RotateCcw className={`h-3 w-3 ${isResetting ? "animate-spin" : ""}`} />
              <span className="hidden md:inline">{isResetting ? "Resetting..." : "Reset Demo"}</span>
            </button>

            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
              VK
            </div>
          </div>
        </header>

        {/* Page Content Canvas */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto pb-24">
          {activeTab === "dashboard" && (
            <DashboardOverview 
              onNavigateTab={setActiveTab}
              onSelectScenario={handleSelectScenario}
            />
          )}

          {activeTab === "verifier" && (
            <ForensicVerifier
              currentCredential={currentScenario}
              onSelectScenario={handleSelectScenario}
              isAudioEnabled={false}
              onNavigateTab={setActiveTab}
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

          {activeTab === "status" && (
            <SystemStatus />
          )}

          {activeTab === "howItWorks" && (
            <HowItWorks />
          )}

          {activeTab === "pitch" && (
            <JudgePitchDeck
              onJumpToDemo={(id) => {
                const found = TEST_SCENARIOS.find(s => s.id === id);
                if (found) setCurrentScenario(found);
                setActiveTab("verifier");
              }}
            />
          )}
        </main>
      </div>

      {/* Floating Monochrome Judge Demo Controller */}
      <JudgeDemoController
        onSelectScenario={handleSelectScenario}
        onNavigateTab={setActiveTab}
        activeTab={activeTab}
        currentScenario={currentScenario}
      />
    </div>
  );
}
