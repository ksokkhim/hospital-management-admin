"use client";

import { SlidersHorizontal, ArrowUpDown } from "lucide-react";

export default function DoctorsToolbar({ onFilter, onSort }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-slate-800">
          Medical Staff Directory
        </h2>
        <p className="text-xs text-slate-500">
          Managing active physicians and clinical specialists
        </p>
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
          onClick={onSort}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <ArrowUpDown size={13} />
          Sort
        </button>
      </div>
    </div>
  );
}
