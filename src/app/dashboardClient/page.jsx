"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/TopBar";
import ActionButtons from "@/components/ActionButtons";
import StatsRow from "@/components/StatsRow";
import RevenueChart from "@/components/RevenueChart";
import AppointmentStatsChart from "@/components/AppointmentStatsChart";
import RecentActivity from "@/components/RecentActivity";
import AppointmentsTable from "@/components/AppointmentsTable";



export default function DashboardClient() {

  
const router = useRouter();

  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalStaff: 0,
    todayAppointments: 0,
    availableBeds: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [usersRes, appointmentsRes, roomsRes] = await Promise.all([
          fetch("/api/users"),
          fetch("/api/appointments"),
          fetch("/api/rooms"),
        ]);

        const users = await usersRes.json();
        const appointmentsData = await appointmentsRes.json();
        const rooms = await roomsRes.json();

        // Filter by role_id
        const patients = users.filter((u) => u.role_id === 4);
        const doctors = users.filter((u) => u.role_id === 2);
        const staff = users.filter((u) => u.role_id === 3);

        // Today's appointments
        const today = new Date().toISOString().split("T")[0];
        const todayAppts = appointmentsData.filter(
          (a) => a.appointment_date?.startsWith(today)
        );

        // Available beds/rooms
        const availableBeds = rooms.filter(
          (r) => r.status === "Available"
        ).length;

        setStats({
          totalPatients: patients.length,
          totalDoctors: doctors.length,
          totalStaff: staff.length,
          todayAppointments: todayAppts.length,
          availableBeds,
        });

        setAppointments(appointmentsData);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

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
      case "Create Appointment":
        router.push("/appointments/add");
        break;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-400">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <main className="flex-1 overflow-y-auto p-6">
        <TopBar
          title="Hospital Management"
          onToggleSidebar={() => {}}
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