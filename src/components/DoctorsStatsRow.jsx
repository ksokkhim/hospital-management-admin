"use client";

import { Users, CheckCircle2, CalendarOff, Asterisk } from "lucide-react";

const stats = [
  {
    icon: Users,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-500",
    label: "Total Doctors",
    value: "124",
  },
  {
    icon: CheckCircle2,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    label: "On Duty",
    value: "86",
  },
  {
    icon: CalendarOff,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    label: "On Leave",
    value: "12",
  },
  {
    icon: Asterisk,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    label: "Emergency Reserve",
    value: "08",
    valueColor: "text-rose-600",
  },
];

export default function DoctorsStatsRow() {
  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.iconBg} ${stat.iconColor}`}
          >
            <stat.icon size={18} />
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {stat.label}
            </p>
            <p className={`text-xl font-semibold ${stat.valueColor || "text-slate-800"}`}>
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
