"use client";

import { useState } from "react";
import { MoreVertical } from "lucide-react";
import StatusBadge from "./StatusBadge";
import Pagination from "./Pagination";

const allAppointments = [
  {
    id: 1,
    patient: "Leonard McCoy",
    patientId: "#P-8291",
    initials: "LM",
    doctor: "Dr. Beverly Crusher",
    department: "Neuroscience",
    date: "Oct 24, 2023",
    time: "11:15 AM - 11:45 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Deanna Troi",
    patientId: "#P-1044",
    initials: "DT",
    doctor: "Dr. Julian Bashir",
    department: "Counseling",
    date: "Oct 24, 2023",
    time: "02:00 PM - 03:00 PM",
    status: "Pending",
  },
  {
    id: 3,
    patient: "Geordi La Forge",
    patientId: "#P-3392",
    initials: "GL",
    doctor: "Dr. Katherine Pulaski",
    department: "Ophthalmology",
    date: "Oct 24, 2023",
    time: "04:30 PM - 05:00 PM",
    status: "Completed",
  },
  {
    id: 4,
    patient: "Natasha Yar",
    patientId: "#P-7721",
    initials: "NY",
    doctor: "Dr. Selar",
    department: "General Medicine",
    date: "Oct 25, 2023",
    time: "09:00 AM - 09:30 AM",
    status: "Confirmed",
  },
];

const PAGE_SIZE = 10;
const TOTAL_ITEMS = 156;
const TOTAL_PAGES = 3;

export default function AppointmentsDataTable() {
  const [page, setPage] = useState(1);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100">
              {[
                "Patient Name",
                "Doctor / Department",
                "Date & Time",
                "Status",
                "Actions",
              ].map((head) => (
                <th
                  key={head}
                  className="px-3 py-2.5 text-xs font-medium uppercase tracking-wide text-slate-400"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allAppointments.map((appt) => (
              <tr
                key={appt.id}
                className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"
              >
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                      {appt.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800">
                        {appt.patient}
                      </p>
                      <p className="text-xs text-slate-400">
                        ID: {appt.patientId}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <p className="text-sm font-medium text-blue-600">
                    {appt.doctor}
                  </p>
                  <p className="text-xs text-slate-400">{appt.department}</p>
                </td>
                <td className="px-3 py-3">
                  <p className="text-sm text-slate-700">{appt.date}</p>
                  <p className="text-xs text-slate-400">{appt.time}</p>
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

      <Pagination
        currentPage={page}
        totalPages={TOTAL_PAGES}
        totalItems={TOTAL_ITEMS}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
