"use client";

import { cn } from "@/lib/utils";

const scheduleItems = [
  {
    time: "09:00 AM",
    title: "Cardiology Checkup",
    subtitle: "John Smith • Dr. Adams",
    state: "done",
  },
  {
    time: "10:30 AM",
    title: "Dermatology Consult",
    subtitle: "Emma Wilson • Dr. Chen",
    state: "done",
  },
  {
    time: "01:00 PM",
    title: "Post-Op Review",
    subtitle: "Robert Brown • Dr. Sarah",
    state: "current",
  },
  {
    time: "03:30 PM",
    title: "No appointments booked",
    subtitle: null,
    state: "empty",
  },
];

export default function TodaysSchedule({ date = "Oct 24, 2023" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-800">
          Today&apos;s Schedule
        </h2>
        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
          {date}
        </span>
      </div>

      <ol className="space-y-0">
        {scheduleItems.map((item, idx) => (
          <li key={item.time} className="relative flex gap-3 pb-5 last:pb-0">
            {/* timeline rail */}
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full",
                  item.state === "current" && "bg-blue-600 ring-4 ring-blue-100",
                  item.state === "done" && "bg-slate-700",
                  item.state === "empty" && "bg-slate-200"
                )}
              />
              {idx < scheduleItems.length - 1 && (
                <span className="w-px flex-1 bg-slate-150 bg-slate-200" />
              )}
            </div>

            {/* content */}
            <div className="flex-1 pb-0.5">
              <p className="text-xs text-slate-400">{item.time}</p>
              <div
                className={cn(
                  "mt-1 rounded-lg px-3 py-2",
                  item.state === "current"
                    ? "border border-blue-100 bg-blue-50"
                    : item.state === "empty"
                    ? "border border-dashed border-slate-200"
                    : "border border-slate-100 bg-slate-50"
                )}
              >
                <p
                  className={cn(
                    "text-sm font-medium",
                    item.state === "empty" ? "text-slate-400" : "text-slate-800"
                  )}
                >
                  {item.title}
                </p>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className="mt-2 w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        View Full Calendar
      </button>
    </div>
  );
}
