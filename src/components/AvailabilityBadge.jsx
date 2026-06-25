"use client";

import { cn } from "@/lib/utils";

const styles = {
  Available: "bg-emerald-50 text-emerald-700",
  "On-Leave": "bg-amber-50 text-amber-700",
  "In-Surgery": "bg-rose-50 text-rose-700",
};

export default function AvailabilityBadge({ status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium",
        styles[status] || "bg-slate-100 text-slate-500"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Available" && "bg-emerald-500",
          status === "On-Leave" && "bg-amber-500",
          status === "In-Surgery" && "bg-rose-500"
        )}
      />
      {status}
    </span>
  );
}
