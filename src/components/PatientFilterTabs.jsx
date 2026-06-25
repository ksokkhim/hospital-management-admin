"use client";

import { cn } from "@/lib/utils";

const tabs = ["All", "In-Patient", "Out-Patient"];

export default function PatientFilterTabs({ active, onChange }) {
  return (
    <div className="mb-6 inline-flex rounded-lg border border-slate-200 bg-white p-1">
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
  );
}
