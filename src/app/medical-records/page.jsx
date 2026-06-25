"use client";

import { useState } from "react";
import SearchSection from "../../components/medical-records/SearchSection";
import RecordsTable from "../../components/medical-records/RecordsTable";
import SummaryCards from "../../components/medical-records/SummaryCards";
import { Sidebar } from "lucide-react";
// import Sidebar from "@/src/app/components/Sidebar";

export default function MedicalRecordsPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        activeItem="Medical Records"
        collapsed={collapsed}
      />

      <main className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Medical Records</h1>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Toggle Sidebar
          </button>
        </div>

        <SearchSection />

        <div className="mt-6">
          <RecordsTable />
        </div>

        <div className="mt-6">
          <SummaryCards />
        </div>
      </main>
    </div>
  );
}