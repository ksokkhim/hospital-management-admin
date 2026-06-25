"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


import TopBar from "@/components/TopBar";
import ActionButtons from "@/components/ActionButtons";
import StatsRow from "@/components/StatsRow";
import RevenueChart from "@/components/RevenueChart";
import AppointmentStatsChart from "@/components/AppointmentStatsChart";
import RecentActivity from "@/components/RecentActivity";
import AppointmentsTable from "@/components/AppointmentsTable";




export default function DashboardClient({ stats, appointments }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  const handleClick = (label) => {
    switch (label) {
      case "Add Patient":
        router.push("/patients/add");
        break;

      case "Add Doctor":
        router.push("/doctors/add");
        break;

      case "Add Staff":
        router.push("/staff/add");
        break;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      

      <main className="flex-1 overflow-y-auto p-6">
        <TopBar
          title="Hospital Management"
          onToggleSidebar={() => setCollapsed((c) => !c)}
        />
        <ActionButtons onAction={handleClick} />
        <StatsRow stats={stats} />

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <RevenueChart />
            <AppointmentStatsChart appointments={appointments} />
          </div>
          <RecentActivity />
        </div>

        <AppointmentsTable appointments={appointments} />
      </main>
    </div>
  );
}