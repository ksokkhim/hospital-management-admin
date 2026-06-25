"use client";

import { UserPlus, CalendarCheck, Receipt, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    icon: UserPlus,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-500",
    title: "New Patient: John Doe",
    description: "Registered for General Checkup",
    time: "2 mins ago",
  },
  {
    icon: CalendarCheck,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    title: "Appointment: Dr. Smith with Jane Roe",
    description: "Scheduled for Cardiology at 2:00 PM",
    time: "25 mins ago",
  },
  {
    icon: Receipt,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Payment Received",
    description: "Invoice #INV-9281 cleared by Robert Fox",
    time: "45 mins ago",
  },
  {
    icon: AlertTriangle,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    title: "Low Stock Alert",
    description: "Insulin supplies falling below threshold",
    time: "1 hour ago",
  },
];

export default function RecentActivity() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-800">
          Recent Activity
        </h2>
        <button
          type="button"
          className="text-xs font-medium text-blue-600 hover:underline"
        >
          View All
        </button>
      </div>

      <ul className="space-y-4">
        {activities.map((activity) => (
          <li key={activity.title} className="flex items-start gap-3">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                activity.iconBg,
                activity.iconColor
              )}
            >
              <activity.icon size={14} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800">
                {activity.title}
              </p>
              <p className="truncate text-xs text-slate-500">
                {activity.description}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {activity.time}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
