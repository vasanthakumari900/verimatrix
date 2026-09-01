import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { JUDGE_FAQ_ITEMS } from "../data/mockData";

export default function JudgeFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="enterprise-card p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div>
          <div className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
            Technical Defense & Architecture FAQ
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Key implementation details and defensibility answers for hackathon judges.
          </p>
        </div>
        <span className="text-[10px] font-mono text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
          7 Defense Topics
        </span>
      </div>

      <div className="space-y-2">
        {JUDGE_FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-lg border border-neutral-200 bg-neutral-50/50 overflow-hidden transition"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between p-3.5 text-left hover:bg-neutral-100/60 transition"
              >
                <span className="text-xs font-semibold text-neutral-900 pr-4">
                  {item.q}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-neutral-600 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-neutral-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-1 border-t border-neutral-200 text-xs text-neutral-600 leading-relaxed font-sans">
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
