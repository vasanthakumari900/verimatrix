import React, { useState } from "react";
import { RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { TEST_SCENARIOS } from "../data/mockData";
import { apiService } from "../services/apiService";

export default function JudgeDemoController({ 
  onSelectScenario, 
  onNavigateTab, 
  activeTab,
  currentScenario 
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const demoItems = [
    { num: "1", label: "Authentic", scenarioId: "scenario-genuine", tab: "verifier" },
    { num: "2", label: "Tampered", scenarioId: "scenario-forged", tab: "verifier" },
    { num: "3", label: "Revoked", scenarioId: "scenario-revoked", tab: "verifier" },
    { num: "4", label: "Passport", scenarioId: "scenario-multicampus", tab: "passport" },
  ];

  const handleSelect = (item) => {
    const scenario = TEST_SCENARIOS.find(s => s.id === item.scenarioId);
    if (scenario) {
      onSelectScenario(scenario);
    }
    if (item.tab) {
      onNavigateTab(item.tab);
    }
  };

  const handleResetDemo = async () => {
    try {
      setIsResetting(true);
      await apiService.resetDemoData();
      const authentic = TEST_SCENARIOS.find(s => s.id === "scenario-genuine");
      if (authentic) {
        onSelectScenario(authentic);
      }
      onNavigateTab("verifier");
    } catch (e) {
      console.warn("Demo reset:", e);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="rounded-xl border border-neutral-300 bg-white p-3 shadow-lg text-xs font-sans text-neutral-900 w-64">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
          <div className="flex items-center gap-1.5 font-bold tracking-wider uppercase text-[11px] text-neutral-900">
            <span>JUDGE DEMO</span>
          </div>
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-neutral-500 hover:text-black"
          >
            {isCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {!isCollapsed && (
          <div className="mt-2.5 space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              {demoItems.map((item) => (
                <button
                  key={item.num}
                  onClick={() => handleSelect(item)}
                  className="flex items-center gap-1.5 rounded border border-neutral-200 bg-neutral-50 px-2 py-1.5 text-[11px] font-medium text-neutral-800 hover:bg-neutral-900 hover:text-white transition"
                >
                  <span className="font-mono text-neutral-500 text-[10px]">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleResetDemo}
              disabled={isResetting}
              className="w-full flex items-center justify-center gap-1.5 rounded border border-neutral-200 bg-white py-1 text-[10px] font-medium text-neutral-600 hover:bg-neutral-100 transition"
            >
              <RotateCcw className={`h-3 w-3 ${isResetting ? "animate-spin" : ""}`} />
              <span>{isResetting ? "Resetting..." : "Reset Demo"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
