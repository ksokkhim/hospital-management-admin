"use client";

import { cn } from "@/lib/utils";

export default function PatientTypeBadge({ type }) {
  const isInPatient = type === "In-Patient";
  return (
    <span
      className={cn(
        "shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wide",
        isInPatient
          ? "bg-blue-50 text-blue-600"
          : "bg-slate-100 text-slate-500"
      )}
    >
      {type}
    </span>
  );
}
