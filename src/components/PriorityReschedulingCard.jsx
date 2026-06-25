"use client";

import { AlertCircle, Sparkles } from "lucide-react";

const priorityPatients = [
  { id: 1, name: "Jean-Luc Picard" },
  { id: 2, name: "Will Riker" },
];

export default function PriorityReschedulingCard({ patients = priorityPatients, onAction }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={16} className="text-blue-600" />
        <h2 className="text-base font-semibold text-slate-800">
          Priority Re-scheduling
        </h2>
      </div>

      <div className="space-y-2">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex items-center justify-between rounded-lg border border-rose-100 bg-rose-50 px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0 text-rose-500" />
              <span className="text-sm font-medium text-slate-700">
                {patient.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onAction?.(patient)}
              className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Action
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
