"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, X, ArrowRight } from "lucide-react";
import { useCompare } from "@/context/CompareContext";

interface CollegeMini {
  id: number;
  name: string;
  location: string;
  state: string;
}

export default function CompareTray() {
  const pathname = usePathname();
  const { selectedIds, removeFromCompare, clearCompare } = useCompare();
  const [colleges, setColleges] = useState<CollegeMini[]>([]);

  // Sync details when selectedIds changes
  useEffect(() => {
    if (selectedIds.length === 0) {
      setColleges([]);
      return;
    }

    const fetchDetails = async () => {
      try {
        const res = await fetch(`/api/colleges/compare?ids=${selectedIds.join(",")}`);
        if (res.ok) {
          const data = await res.json();
          setColleges(data);
        }
      } catch (e) {
        console.error("Error fetching details for compare tray", e);
      }
    };

    fetchDetails();
  }, [selectedIds]);

  // Hide on comparison page itself or if no colleges are selected
  if (pathname === "/compare" || selectedIds.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl p-4 md:p-5 transition-all duration-300 animate-in slide-in-from-bottom-2">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Info & Items */}
        <div className="flex items-center space-x-4 flex-wrap justify-center">
          <div className="flex items-center space-x-2 text-slate-800">
            <div className="p-1.5 bg-accent-50 text-accent-600 rounded-lg">
              <BarChart2 className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold tracking-tight">Compare Colleges</h4>
              <p className="text-[11px] text-slate-500 font-semibold">
                {selectedIds.length} of 3 selected
              </p>
            </div>
          </div>

          {/* Chips */}
          <div className="flex items-center space-x-3 flex-wrap justify-center mt-2 sm:mt-0">
            {colleges.map((col) => (
              <div
                key={col.id}
                className="flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-100"
              >
                <span className="truncate max-w-[150px]">{col.name}</span>
                <button
                  onClick={() => removeFromCompare(col.id)}
                  className="p-0.5 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition"
                  aria-label={`Remove ${col.name}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {Array.from({ length: 3 - selectedIds.length }).map((_, i) => (
              <div
                key={i}
                className="border border-dashed border-slate-300 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 flex items-center justify-center bg-slate-50/20"
              >
                Select college
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <button
            onClick={clearCompare}
            className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-700 transition"
          >
            Clear All
          </button>

          <Link
            href="/compare"
            className="flex items-center justify-center space-x-1.5 px-6 py-2.5 bg-gradient-to-r from-brand-600 to-accent-500 text-white rounded-xl text-xs font-bold hover:from-brand-700 hover:to-accent-600 transition shadow-md w-full md:w-auto text-center"
          >
            <span>Compare Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
