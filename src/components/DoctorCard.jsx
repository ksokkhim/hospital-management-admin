"use client";

import { Briefcase, Hash, UserPlus, CalendarClock } from "lucide-react";
import AvailabilityBadge from "./AvailabilityBadge";
import { cn } from "@/lib/utils";

export default function DoctorCard({ doctor, onAssign, onSchedule }) {
  const {
    name,
    specialty,
    department,
    doctorId,
    status,
    photoUrl,
    initials,
    accentColor = "bg-blue-600",
  } = doctor;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Accent top bar */}
      <div className={cn("h-1.5 w-full", accentColor)} />

      <div className="p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={name}
              className="h-14 w-14 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-blue-100 text-base font-semibold text-blue-700">
              {initials}
            </div>
          )}
          <AvailabilityBadge status={status} />
        </div>

        <p className="text-sm font-semibold text-slate-800">{name}</p>
        <p className="text-xs font-medium text-blue-600">{specialty}</p>

        <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <Briefcase size={12} className="text-slate-400" />
            {department}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <Hash size={12} className="text-slate-400" />
            ID: {doctorId}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAssign?.(doctor)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 py-2 text-xs font-medium text-blue-700 hover:bg-blue-100"
          >
            <UserPlus size={13} />
            Assign
          </button>
          <button
            type="button"
            onClick={() => onSchedule?.(doctor)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <CalendarClock size={13} />
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
