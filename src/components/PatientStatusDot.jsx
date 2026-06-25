"use client";

import { cn } from "@/lib/utils";

const statusStyles = {
  Admitted: "text-red-600",
  Discharged: "text-slate-400",
};

export default function PatientStatusDot({ status }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-sm font-medium",
        statusStyles[status] || "text-slate-500"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Admitted" ? "bg-red-500" : "bg-slate-300"
        )}
      />
      {status}
    </span>
  );
}
