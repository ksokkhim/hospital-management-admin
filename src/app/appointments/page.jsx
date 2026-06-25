"use client";

import AppointmentsDataTable from "@/components/AppointmentsDataTable";
import AppointmentsToolbar from "@/components/AppointmentsToolbar";
import AppointmentsTopBar from "@/components/AppointmentsTopBar";
import BookingsTodayCard from "@/components/BookingsTodayCard";
import PriorityReschedulingCard from "@/components/PriorityReschedulingCard";
import StaffAvailabilityCard from "@/components/StaffAvailabilityCard";
import TodaysSchedule from "@/components/TodaysSchedule";
import { useState } from "react";





export default function AppointmentsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Upcoming");

  return (
    <div className="flex min-h-screen bg-slate-50">
      

      <main className="flex-1 overflow-y-auto p-6">
        <AppointmentsTopBar
          onToggleSidebar={() => setCollapsed((c) => !c)}
          onCreate={() => console.log("Create Appointment")}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left column: today's schedule + bookings */}
          <div className="space-y-6 lg:col-span-1">
            <TodaysSchedule />
            <BookingsTodayCard />
          </div>

          {/* Right column: table + filters + bottom cards */}
          <div className="space-y-6 lg:col-span-2">
            <AppointmentsToolbar
              active={activeTab}
              onChange={setActiveTab}
              onFilter={() => console.log("Filter")}
              onExport={() => console.log("Export")}
            />
            <AppointmentsDataTable />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <PriorityReschedulingCard
                onAction={(p) => console.log("Action", p)}
              />
              <StaffAvailabilityCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
