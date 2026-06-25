"use client";

import { Eye, MoreVertical } from "lucide-react";

const records = [
  {
    id: "EHR-8821-00",
    patient: "Jane Doe",
    initials: "JD",
    visit: "Oct 24, 2023",
    doctor: "Dr. Sarah Jenkins",
    security: "Confidential",
  },
  {
    id: "EHR-1123-05",
    patient: "Robert Smith",
    initials: "RS",
    visit: "Oct 21, 2023",
    doctor: "Dr. Michael Chen",
    security: "Standard Access",
  },
  {
    id: "EHR-5540-12",
    patient: "Alice Wong",
    initials: "AW",
    visit: "Oct 19, 2023",
    doctor: "Dr. Sarah Jenkins",
    security: "Confidential",
  },
];
export default function RecordsTable() {
  return (
    <div className="bg-white border rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="text-left p-4">Patient Details</th>
            <th className="text-left p-4">Last Visit</th>
            <th className="text-left p-4">Primary Doctor</th>
            <th className="text-left p-4">Security</th>
            <th className="text-center p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => (
            <tr key={record.id} className="border-t">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center font-semibold text-blue-600">
                    {record.initials}
                  </div>

                  <div>
                    <p className="font-medium">{record.patient}</p>
                    <p className="text-sm text-gray-500">{record.id}</p>
                  </div>
                </div>
              </td>

              <td className="p-4">{record.visit}</td>

              <td className="p-4">{record.doctor}</td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    record.security === "Confidential"
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {record.security}
                </span>
              </td>

              <td className="p-4">
                <div className="flex justify-center gap-2">
                  <Eye size={18} />
                  <MoreVertical size={18} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t p-4 flex justify-between">
        <span className="text-sm text-gray-500">
          Showing 1-3 of 128 records
        </span>

        <div className="flex gap-2">
          <button className="w-8 h-8 border rounded">1</button>
          <button className="w-8 h-8 border rounded">2</button>
          <button className="w-8 h-8 border rounded">3</button>
        </div>
      </div>
    </div>
  );
}