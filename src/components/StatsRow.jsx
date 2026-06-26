
"use client";

import { Users, Stethoscope, Briefcase, CalendarCheck, DollarSign, BedDouble } from "lucide-react";
import StatCard from "./StatCard";

export default function StatsRow({ stats = {} }) {
  const items = [
    {
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      label: "Total Patients",
      value: stats.totalPatients ?? "—",
    },
    {
      icon: Stethoscope,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      label: "Total Doctors",
      value: stats.totalDoctors ?? "—",
    },
    {
      icon: Briefcase,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      label: "Total Staff",
      value: stats.totalStaff ?? "—",
    },
    {
      icon: CalendarCheck,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      label: "Today's Apps",
      value: stats.todayAppointments ?? "—",
    },
    {
      icon: DollarSign,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      label: "Monthly Rev.",
      value: "$—",
    },
    {
      icon: BedDouble,
      iconBg: "bg-rose-50",
      iconColor: "text-rose-600",
      label: "Available Beds",
      value: stats.availableBeds ?? "—",
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}