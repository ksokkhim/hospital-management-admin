"use client";

import { useState } from "react";
// import Sidebar from "@/src/app/components/Sidebar";
import DoctorsTopBar from "../../components/DoctorsTopBar";
import DoctorsStatsRow from "../../components/DoctorsStatsRow";
import DoctorsToolbar from "../../components/DoctorsToolbar";
import DoctorsGrid from "../../components/DoctorsGrid";
import { Sidebar } from "lucide-react";

export default function DoctorsPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeItem="Doctors" collapsed={collapsed} />

      <main className="flex-1 overflow-y-auto p-6">
        <DoctorsTopBar
          onToggleSidebar={() => setCollapsed((c) => !c)}
          onAddDoctor={() => console.log("Add New Doctor")}
        />
        <DoctorsStatsRow />
        <DoctorsToolbar
          onFilter={() => console.log("Filter")}
          onSort={() => console.log("Sort")}
        />
        <DoctorsGrid />
      </main>
    </div>
  );
}
