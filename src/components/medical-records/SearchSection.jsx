"use client";

import { Search, Filter } from "lucide-react";

export default function SearchSection() {
  return (
    <>
      <div className="bg-white border rounded-xl p-6">
        <p className="text-center text-sm text-slate-500 mb-4">
          Find health records instantly
        </p>

        <div className="relative max-w-3xl mx-auto">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search by Patient Name, ID, or Doctor..."
            className="w-full border rounded-lg pl-10 pr-4 py-3"
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            All Records
          </button>

          <button className="border px-4 py-2 rounded-full text-sm">
            Lab Results
          </button>

          <button className="border px-4 py-2 rounded-full text-sm">
            Radiology
          </button>

          <button className="border px-4 py-2 rounded-full text-sm">
            Prescriptions
          </button>
        </div>

        <button className="flex items-center gap-2 text-sm">
          <Filter size={16} />
          More Filters
        </button>
      </div>
    </>
  );
}