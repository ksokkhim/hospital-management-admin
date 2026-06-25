"use client";

import { Users, Stethoscope, Briefcase, CalendarCheck, DollarSign, BedDouble } from "lucide-react";
import StatCard from "./StatCard";

const stats = [
  {
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    label: "Total Patients",
    value: "1,240",
    trend: "+4%",
  },
  {
    icon: Stethoscope,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    label: "Total Doctors",
    value: "84",
  },
  {
    icon: Briefcase,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    label: "Total Staff",
    value: "156",
  },
  {
    icon: CalendarCheck,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    label: "Today's Apps",
    value: "42",
  },
  {
    icon: DollarSign,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    label: "Monthly Rev.",
    value: "$84.2k",
  },
  {
    icon: BedDouble,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    label: "Available Beds",
    value: "12",
  },
];

export default function StatsRow() {
  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
