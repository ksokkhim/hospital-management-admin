"use client";

import { CalendarCheck2 } from "lucide-react";

export default function BookingsTodayCard({ count = 42, changeLabel = "12% higher than yesterday" }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-blue-600 p-5 text-white">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-100">
          Total Bookings Today
        </p>
        <p className="mt-1 text-3xl font-semibold">{count}</p>
        <p className="mt-1 text-xs text-blue-100">↑ {changeLabel}</p>
      </div>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
        <CalendarCheck2 size={20} />
      </div>
    </div>
  );
}
