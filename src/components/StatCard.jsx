"use client";

import { cn } from "@/lib/utils";

export default function StatCard({
  icon: Icon,
  iconBg = "bg-blue-50",
  iconColor = "text-blue-600",
  label,
  value,
  trend,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg",
            iconBg,
            iconColor
          )}
        >
          <Icon size={16} />
        </div>
        {trend && (
          <span className="text-xs font-medium text-emerald-600">
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-xl font-semibold text-slate-800">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}
