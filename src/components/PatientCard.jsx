"use client";

import { MoreVertical } from "lucide-react";
import PatientTypeBadge from "./PatientTypeBadge";
import PatientStatusDot from "./PatientStatusDot";

export default function PatientCard({ patient }) {
  const {
    initials,
    name,
    patientId,
    type,
    age,
    gender,
    status,
    lastVisit,
    lastDepartment,
    showMenu = true,
  } = patient;

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight text-slate-800">
              {name}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">ID: {patientId}</p>
          </div>
        </div>
        <PatientTypeBadge type={type} />
      </div>

      {/* Age/Gender + Status */}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Age / Gender
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {age} / {gender}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Status
          </p>
          <div className="mt-1">
            <PatientStatusDot status={status} />
          </div>
        </div>
      </div>

      {/* Last Visit */}
      {lastVisit && (
        <div className="mb-4 border-t border-slate-100 pt-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Last Visit
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {lastVisit}
            {lastDepartment && (
              <span className="text-slate-500"> — {lastDepartment}</span>
            )}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex items-center gap-2 pt-1">
        <button
          type="button"
          className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          View Records
        </button>
        {showMenu && (
          <button
            type="button"
            aria-label="More actions"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
          >
            <MoreVertical size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
