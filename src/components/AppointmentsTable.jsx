"use client";

import { Download, Plus, MoreVertical } from "lucide-react";
import StatusBadge from "./StatusBadge";


const appointments = [
  {
    id: 1,
    patient: "John Doe",
    initials: "JD",
    doctor: "Dr. Smith",
    department: "Cardiology",
    time: "09:30 AM",
    status: "Checked In",
  },
  {
    id: 2,
    patient: "Jane Roe",
    initials: "JR",
    doctor: "Dr. Wilson",
    department: "Orthopedics",
    time: "10:15 AM",
    status: "In Progress",
  },
  {
    id: 3,
    patient: "Bob Brown",
    initials: "BB",
    doctor: "Dr. Garcia",
    department: "General Medicine",
    time: "11:00 AM",
    status: "Pending",
  },
];

export default function AppointmentsTable() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Today&apos;s Appointments
          </h2>
          <p className="text-xs text-slate-500">
            Real-time status of current patient visits
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
          >
            <Download size={14} />
            Export PDF
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
          >
            <Plus size={14} />
            Add New
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100">
              {["Patient Name", "Doctor", "Department", "Time", "Status", "Actions"].map(
                (head) => (
                  <th
                    key={head}
                    className="px-3 py-2.5 text-xs font-medium uppercase tracking-wide text-slate-400"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr
                key={appt.id}
                className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"
              >
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                      {appt.initials}
                    </div>
                    <span className="text-sm font-medium text-blue-600">
                      {appt.patient}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 text-sm text-slate-600">
                  {appt.doctor}
                </td>
                <td className="px-3 py-3 text-sm text-slate-600">
                  {appt.department}
                </td>
                <td className="px-3 py-3 text-sm text-slate-600">
                  {appt.time}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={appt.status} />
                </td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    aria-label="More actions"
                    className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
