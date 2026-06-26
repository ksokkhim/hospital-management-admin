"use client";

import PatientFilterTabs from "@/components/PatientFilterTabs";
import PatientGrid from "@/components/PatientGrid";
import PatientsTopBar from "@/components/PatientsTopBar";
import { useState } from "react";

export default function PatientsPage() {
  const [filter, setFilter] = useState("All");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      

      <main className="flex-1 overflow-y-auto p-6">
        <PatientsTopBar
          onAddPatient={() => console.log("Add Patient")}
          onToggleSidebar={() => setCollapsed((c) => !c)}
        />
        <PatientFilterTabs active={filter} onChange={setFilter} />
        <PatientGrid filter={filter} />
      </main>
    </div>
  );
}
