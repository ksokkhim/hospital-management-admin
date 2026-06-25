"use client";

import { SlidersHorizontal, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = ["Upcoming", "Past Due", "Cancelled"];

export default function AppointmentsToolbar({ active, onChange, onFilter, onExport }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onChange?.(tab)}
            className={cn(
              "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
              active === tab
                ? "bg-blue-600 text-white"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onFilter}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <SlidersHorizontal size={13} />
          Filter
        </button>
        <button
          type="button"
          onClick={onExport}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <Download size={13} />
          Export
        </button>
      </div>
    </div>
  );
}
