import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { JUDGE_FAQ_ITEMS } from "../data/mockData";

export default function JudgeFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-cyan-400" />
          <h3 className="text-base font-bold text-white">
            Technical Judge FAQ & System Defense
          </h3>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
          7 Core Questions
        </span>
      </div>

      <div className="space-y-3">
        {JUDGE_FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden transition"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-900/50 transition"
              >
                <span className="text-xs font-bold text-slate-200 font-mono pr-4">
                  {item.q}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-cyan-400 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-800/60 text-xs text-slate-300 font-sans leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
